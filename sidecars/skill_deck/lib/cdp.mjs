// 极简、零依赖的 Chrome DevTools Protocol 客户端（Node 24 原生 WebSocket）。
// 只连接 127.0.0.1 上的宿主渲染页，不开启新的监听端口，不接触安装目录文件。
import fs from 'node:fs';

export class CdpError extends Error {
  constructor(message, code = 'CDP_ERROR') {
    super(message);
    this.name = 'CdpError';
    this.code = code;
  }
}

export class CdpClient {
  constructor(socket, { onEvent, onClose } = {}) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();
    this.closed = false;
    this.onEvent = onEvent;
    this.onClose = onClose;
    socket.addEventListener('message', (event) => this.#onMessage(event));
    socket.addEventListener('close', () => {
      this.closed = true;
      for (const entry of this.pending.values()) {
        clearTimeout(entry.timer);
        entry.reject(new CdpError('CDP 连接已断开'));
      }
      this.pending.clear();
      try { this.onClose?.(); } catch {}
    });
    socket.addEventListener('error', () => {
      // close 事件会随后到达并完成清理；这里不重复处理。
    });
  }

  #onMessage(event) {
    let message;
    try {
      const raw = typeof event.data === 'string' ? event.data : Buffer.from(event.data).toString('utf8');
      message = JSON.parse(raw);
    } catch {
      return;
    }
    if (message.id) {
      const pending = this.pending.get(message.id);
      if (!pending) return;
      this.pending.delete(message.id);
      clearTimeout(pending.timer);
      if (message.error) {
        pending.reject(new CdpError(`${message.error.message || 'CDP error'}${message.error.data ? ': ' + message.error.data : ''}`, 'CDP_REMOTE'));
      } else {
        pending.resolve(message.result || {});
      }
      return;
    }
    if (message.method) {
      try { this.onEvent?.(message.method, message.params || {}); } catch {}
    }
  }

  send(method, params = {}, timeoutMs = 15000) {
    if (this.closed) return Promise.reject(new CdpError('CDP 连接已关闭'));
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new CdpError(`CDP 调用超时: ${method}`, 'CDP_TIMEOUT'));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      try {
        this.socket.send(JSON.stringify({ id, method, params }));
      } catch (error) {
        clearTimeout(timer);
        this.pending.delete(id);
        reject(new CdpError(`CDP 发送失败: ${error.message}`));
      }
    });
  }

  async close() {
    if (this.closed) return;
    this.closed = true;
    try { this.socket.close(); } catch {}
  }
}

/** 从 Electron 写入的 DevToolsActivePort 读取随机端口与浏览器级 WebSocket 路径。 */
export function readDevToolsPort(portFile) {
  try {
    const lines = fs.readFileSync(portFile, 'utf8').trim().split(/\r?\n/);
    const port = Number(lines[0]);
    if (!Number.isInteger(port) || port < 1 || port > 65535) return null;
    return { port, browserPath: lines[1] || null, portFile };
  } catch {
    return null;
  }
}

/** 列出渲染页目标；仅走回环 HTTP。 */
export async function listPageTargets(port, { timeoutMs = 2500, fetchImpl = fetch } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(`http://127.0.0.1:${port}/json/list`, {
      redirect: 'error',
      signal: controller.signal,
      headers: { accept: 'application/json' },
    });
    if (!response.ok) throw new CdpError(`目标列表返回 HTTP ${response.status}`);
    const list = await response.json();
    return Array.isArray(list) ? list : [];
  } finally {
    clearTimeout(timer);
  }
}

/** 只选择 Antigravity 自己的本地渲染页（http 页面）；忽略 data: 启动页与 DevTools 自身页面。 */
export function isCandidateRendererTarget(target) {
  return Boolean(
    target &&
    target.type === 'page' &&
    typeof target.url === 'string' &&
    /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(target.url) &&
    typeof target.webSocketDebuggerUrl === 'string' &&
    target.webSocketDebuggerUrl.startsWith('ws://127.0.0.1:')
  );
}

export async function connectTarget(target, { timeoutMs = 5000, onEvent, onClose } = {}) {
  if (typeof globalThis.WebSocket !== 'function') throw new CdpError('当前 Node 不支持 WebSocket，需要 Node 22+');
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      try { socket.close(); } catch {}
      reject(new CdpError('连接渲染页超时', 'CDP_TIMEOUT'));
    }, timeoutMs);
    socket.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
    socket.addEventListener('error', () => { clearTimeout(timer); reject(new CdpError('无法连接渲染页 WebSocket')); }, { once: true });
  });
  return new CdpClient(socket, { onEvent, onClose });
}
