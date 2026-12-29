// 反重力技能面板 · 后台 sidecar
// 职责：偏好持久化服务 + 连接宿主回环 DevTools 端口 + 注入/心跳/可逆清理。
// 不修改 Antigravity 安装目录；不写任何对话内容；不监听非回环地址。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadAssets } from './lib/assets.mjs';
import { loadPreferences, savePreferences } from './lib/settings.mjs';
import { scanPluginSources } from './lib/plugin-sources.mjs';
import { readDevToolsPort, listPageTargets, isCandidateRendererTarget, connectTarget } from './lib/cdp.mjs';
import { buildInjectionSource } from './lib/injection.mjs';
import { createLogger } from './lib/runtime-log.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(HERE, '..', '..');
const VERSION = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(PLUGIN_ROOT, 'plugin.json'), 'utf8')).version || '0.0.0'; }
  catch { return '0.0.0'; }
})();

const DATA_DIR = process.env.AGY_SKILL_DECK_DATA_DIR
  || path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'agy-skill-deck');
const PREFERENCES_FILE = path.join(DATA_DIR, 'preferences.json');
const RUNTIME_FILE = path.join(DATA_DIR, 'runtime.json');
const logger = createLogger(DATA_DIR);

const SCAN_INTERVAL_MS = 1000;
const HEARTBEAT_INTERVAL_MS = 1000;
const PLUGIN_SCAN_INTERVAL_MS = 3000;
const MAX_BODY_BYTES = 256 * 1024;

function portFileCandidates() {
  if (process.env.AGY_SKILL_DECK_PORT_FILE) return [process.env.AGY_SKILL_DECK_PORT_FILE];
  const list = [];
  if (process.platform === 'win32') {
    list.push(path.join(process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'), 'Antigravity', 'DevToolsActivePort'));
  } else if (process.platform === 'darwin') {
    list.push(path.join(os.homedir(), 'Library', 'Application Support', 'Antigravity', 'DevToolsActivePort'));
  } else {
    list.push(path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config'), 'Antigravity', 'DevToolsActivePort'));
  }
  return list;
}

let assets;
let preferences;
let pluginSources = { version: '', builtinIds: [], plugins: {}, skillToPlugin: {} };
let lastPluginScanAt = 0;
let rendererBundle;
let rendererHash = '';
let configPort = 0;
const token = crypto.randomBytes(24).toString('hex');
const startedAt = Date.now();
/** @type {Map<string, any>} targetId -> 连接上下文 */
const clients = new Map();
let cdpPort = null;
let scanBusy = false;
let stopping = false;
let heartbeatSeq = 0;
let httpServer = null;

function safeError(error) {
  return error?.message || String(error);
}

async function writeRuntime(extra = {}) {
  const payload = {
    pid: process.pid,
    port: configPort,
    token,
    version: VERSION,
    startedAt: new Date(startedAt).toISOString(),
    hostPort: cdpPort,
    targets: [...clients.entries()].map(([id, ctx]) => ({ id, status: ctx.status || 'attached' })),
    ...extra,
  };
  const tmp = `${RUNTIME_FILE}.${process.pid}.tmp`;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(tmp, JSON.stringify(payload), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmp, RUNTIME_FILE);
  } catch (error) {
    try { fs.rmSync(tmp, { force: true }); } catch {}
    logger.warn(`写入运行状态失败: ${safeError(error)}`, { dedupeMs: 10000 });
  }
}

function removeOwnRuntimeFile() {
  try {
    const current = JSON.parse(fs.readFileSync(RUNTIME_FILE, 'utf8'));
    if (current.pid === process.pid) fs.rmSync(RUNTIME_FILE, { force: true });
  } catch {}
}

// ---------------------------------------------------------------------------
// 回环偏好服务：渲染层只通过随机端口 + 随机令牌保存偏好。
// ---------------------------------------------------------------------------

function corsHeaders(req) {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
  const allowed = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(origin) ? origin : '';
  return {
    'access-control-allow-origin': allowed || 'null',
    'access-control-allow-headers': 'content-type, x-agy-skill-deck-token',
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-max-age': '120',
    'vary': 'Origin',
    'cache-control': 'no-store',
  };
}

function sendJson(req, res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    ...corsHeaders(req),
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
  });
  res.end(body);
}

function requestAuthorized(req, url) {
  const header = req.headers['x-agy-skill-deck-token'];
  const supplied = typeof header === 'string' ? header : url.searchParams.get('token') || '';
  const a = Buffer.from(String(supplied));
  const b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('请求体过大'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function broadcastPreferences(next) {
  const expression = `globalThis.__agySkillDeck?.applyPreferences?.(${JSON.stringify(next)});`;
  await Promise.all([...clients.values()].map(async (ctx) => {
    if (!ctx.client || ctx.status !== 'attached') return;
    try { await ctx.client.send('Runtime.evaluate', { expression, returnByValue: true }, 3000); } catch {}
  }));
}

async function broadcastPluginSources(next) {
  const expression = `globalThis.__agySkillDeck?.applyPluginSources?.(${JSON.stringify(next)});`;
  await Promise.all([...clients.values()].map(async (ctx) => {
    if (!ctx.client || ctx.status !== 'attached') return;
    try { await ctx.client.send('Runtime.evaluate', { expression, returnByValue: true }, 3000); } catch {}
  }));
}

function checkPluginSourcesRefresh() {
  const now = Date.now();
  if (now - lastPluginScanAt < PLUGIN_SCAN_INTERVAL_MS) return;
  lastPluginScanAt = now;
  try {
    const next = scanPluginSources();
    if (next.version !== pluginSources.version) {
      pluginSources = next;
      logger.info(`检测到插件来源变化（${next.version}）：已识别 ${Object.keys(next.plugins).length} 个插件、${Object.keys(next.skillToPlugin).length} 个技能、${next.builtinIds.length} 个自带项`);
      void broadcastPluginSources(next);
    }
  } catch (error) {
    logger.warn(`刷新插件来源失败: ${safeError(error)}`, { dedupeMs: 15000 });
  }
}

async function handleHttp(req, res) {
  const url = new URL(req.url || '/', 'http://127.0.0.1');
  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders(req));
    res.end();
    return;
  }
  if (req.method === 'GET' && url.pathname === '/health') {
    sendJson(req, res, 200, {
      ok: true,
      name: 'agy-skill-deck',
      version: VERSION,
      pid: process.pid,
      uptimeMs: Date.now() - startedAt,
      targets: [...clients.entries()].map(([id, ctx]) => ({ id, status: ctx.status || 'attached', mode: ctx.lastStatus?.mode || null })),
    });
    return;
  }
  if (!requestAuthorized(req, url)) {
    sendJson(req, res, 403, { ok: false, error: 'FORBIDDEN' });
    return;
  }
  if (req.method === 'GET' && url.pathname === '/state') {
    sendJson(req, res, 200, { ok: true, preferences, pluginSources, targets: [...clients.keys()] });
    return;
  }
  if (req.method === 'POST' && url.pathname === '/preferences') {
    try {
      const raw = await readBody(req);
      const body = JSON.parse(raw || '{}');
      const saved = savePreferences(PREFERENCES_FILE, body?.preferences ?? body, {
        preset: assets.preset,
        validIconNames: assets.validIconNames,
      });
      preferences = saved;
      logger.info(`偏好已保存: 槽位 ${saved.quickSlots.filter(Boolean).length} 个，图标覆盖 ${Object.keys(saved.iconOverrides).length} 个，说明覆盖 ${Object.keys(saved.descriptionOverrides).length} 个，自定义分组 ${saved.customGroups.length} 个`);
      void broadcastPreferences(saved);
      sendJson(req, res, 200, { ok: true, preferences: saved });
    } catch (error) {
      logger.warn(`保存偏好失败: ${safeError(error)}`);
      sendJson(req, res, 400, { ok: false, error: safeError(error) });
    }
    return;
  }
  sendJson(req, res, 404, { ok: false, error: 'NOT_FOUND' });
}

// ---------------------------------------------------------------------------
// 渲染页注入生命周期
// ---------------------------------------------------------------------------

function buildBoot() {
  return {
    pluginVersion: VERSION,
    port: configPort,
    token,
    preferences,
    pluginSources,
    tooltipDelayMs: Number(assets.preset.tooltipDelayMs) || 180,
  };
}

async function dropClient(targetId, reason, { dispose = true } = {}) {
  const ctx = clients.get(targetId);
  if (!ctx) return;
  clients.delete(targetId);
  ctx.dropping = true;
  if (!ctx.client) return;
  if (dispose && !ctx.client.closed) {
    try {
      await ctx.client.send('Runtime.evaluate', {
        expression: 'globalThis.__agySkillDeck?.dispose?.("sidecar-detach");',
        returnByValue: true,
      }, 800);
    } catch {}
    try {
      if (ctx.scriptId) await ctx.client.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: ctx.scriptId }, 800);
    } catch {}
  }
  await ctx.client.close();
  logger.info(`已断开渲染页 ${targetId.slice(0, 8)}：${reason}`);
  void writeRuntime();
}

async function attachTarget(target) {
  const targetId = target.id;
  if (clients.has(targetId)) return;
  const ctx = { targetId, status: 'connecting', client: null, scriptId: null, attachedAt: 0, misses: 0, lastStatus: null, nativePing: null };
  clients.set(targetId, ctx);
  try {
    const client = await connectTarget(target, {
      timeoutMs: 5000,
      onEvent: () => {},
      onClose: () => {
        const current = clients.get(targetId);
        if (current === ctx) {
          clients.delete(targetId);
          if (!ctx.dropping && !stopping) logger.info(`渲染页 ${targetId.slice(0, 8)} 连接关闭，等待其恢复或重新打开`);
          void writeRuntime();
        }
      },
    });
    if (ctx.dropping || stopping) { await client.close(); return; }
    ctx.client = client;

    const source = buildInjectionSource({ bundle: rendererBundle, boot: buildBoot() });
    ctx.source = source;
    try {
      const registered = await client.send('Page.addScriptToEvaluateOnNewDocument', { source }, 8000);
      ctx.scriptId = registered.identifier || null;
    } catch (error) {
      // 注册新文档脚本失败不致命：仍尝试当前文档注入一次。
      logger.warn(`注册页面重载注入失败: ${safeError(error)}`);
    }
    const evaluation = await client.send('Runtime.evaluate', {
      expression: source,
      returnByValue: true,
      awaitPromise: false,
    }, 15000);
    if (evaluation.exceptionDetails) throw new Error(`页面注入异常: ${evaluation.exceptionDetails.text || 'unknown'}`);
    ctx.status = 'attached';
    ctx.attachedAt = Date.now();
    ctx.misses = 0;
    logger.info(`已注入 Antigravity 渲染页 ${targetId.slice(0, 8)}（${safeHttpUrl(target.url)}）`);
    void writeRuntime();
  } catch (error) {
    logger.error(`注入渲染页失败: ${safeError(error)}`);
    ctx.status = 'failed';
    try { await ctx.client?.close(); } catch {}
    if (clients.get(targetId) === ctx) clients.delete(targetId);
  }
}

function safeHttpUrl(value) {
  try { const u = new URL(value); return u.origin + u.pathname; } catch { return '?'; }
}

function computeHash(text) {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 12);
}

async function checkRendererHotReload() {
  if (stopping) return;
  const bundlePath = path.join(PLUGIN_ROOT, 'dist', 'renderer.js');
  let nextBundle;
  try {
    nextBundle = fs.readFileSync(bundlePath, 'utf8');
  } catch {
    return;
  }
  if (!nextBundle.trim()) return;
  const nextHash = computeHash(nextBundle);
  if (!rendererHash || nextHash === rendererHash) return;
  rendererBundle = nextBundle;
  rendererHash = nextHash;
  logger.info(`检测到 dist/renderer.js 更新（${nextHash}），正在热重载渲染页`);
  await Promise.all([...clients.values()].map(async (ctx) => {
    if (!ctx.client || ctx.status !== 'attached' || ctx.client.closed || ctx.dropping) return;
    try {
      const source = buildInjectionSource({ bundle: rendererBundle, boot: buildBoot() });
      ctx.source = source;
      if (ctx.scriptId) {
        try { await ctx.client.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: ctx.scriptId }, 1500); } catch {}
      }
      try {
        const registered = await ctx.client.send('Page.addScriptToEvaluateOnNewDocument', { source }, 8000);
        ctx.scriptId = registered.identifier || null;
      } catch {}
      const evaluation = await ctx.client.send('Runtime.evaluate', {
        expression: source,
        returnByValue: true,
        awaitPromise: false,
      }, 15000);
      if (evaluation.exceptionDetails) {
        logger.warn(`热重载页面异常 ${ctx.targetId.slice(0, 8)}: ${evaluation.exceptionDetails.text || 'unknown'}`);
      } else {
        logger.info(`已热重载渲染页 ${ctx.targetId.slice(0, 8)}（${nextHash}）`);
      }
    } catch (error) {
      logger.warn(`热重载失败 ${ctx.targetId.slice(0, 8)}: ${safeError(error)}`);
    }
  }));
}

async function scanTargets() {
  if (scanBusy || stopping) return;
  scanBusy = true;
  try {
    await checkRendererHotReload();
    checkPluginSourcesRefresh();
    let info = null;
    for (const file of portFileCandidates()) {
      info = readDevToolsPort(file);
      if (info) break;
    }
    if (!info) {
      logger.info('尚未发现 Antigravity 的 DevToolsActivePort，等待宿主启动（原生菜单不受影响）', { dedupeMs: 30000 });
      return;
    }
    if (info.port !== cdpPort) {
      if (cdpPort !== null) {
        logger.info('检测到宿主调试端口变化，重新连接渲染页');
        for (const id of [...clients.keys()]) await dropClient(id, '宿主端口变化');
      }
      cdpPort = info.port;
      logger.info(`发现宿主回环调试端口: ${cdpPort}`);
    }

    let targets;
    try {
      targets = await listPageTargets(cdpPort);
    } catch (error) {
      logger.warn(`宿主调试端口暂不可用: ${safeError(error)}`, { dedupeMs: 15000 });
      return;
    }
    const wanted = new Map(targets.filter(isCandidateRendererTarget).map((t) => [t.id, t]));
    for (const [id, ctx] of [...clients.entries()]) {
      if (!wanted.has(id) && ctx.status === 'attached') {
        await dropClient(id, '目标页面已关闭');
      } else if (wanted.has(id) && ctx.status === 'attached' && ctx.targetUrl !== wanted.get(id).url) {
        ctx.targetUrl = wanted.get(id).url; // URL 可能在会话间改变，同一 target 继续复用。
      }
    }
    for (const target of wanted.values()) {
      if (!clients.has(target.id)) await attachTarget(target);
      else { const c = clients.get(target.id); if (!c.targetUrl) c.targetUrl = target.url; }
    }
  } catch (error) {
    logger.warn(`扫描渲染目标异常: ${safeError(error)}`, { dedupeMs: 15000 });
  } finally {
    scanBusy = false;
  }
}

async function heartbeatAll() {
  if (stopping) return;
  heartbeatSeq += 1;
  await Promise.all([...clients.values()].map(async (ctx) => {
    if (!ctx.client || ctx.status !== 'attached' || ctx.client.closed) return;
    try {
      const result = await ctx.client.send('Runtime.evaluate', {
        expression: `globalThis.__agySkillDeck?.ping?.(${heartbeatSeq})`,
        returnByValue: true,
      }, 2500);
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || '页面脚本异常');
      const value = result.result?.value;
      if (value && typeof value === 'object') {
        ctx.lastStatus = value;
        ctx.misses = 0;
      } else {
        ctx.misses = (ctx.misses || 0) + 1;
        // 页面可能刚完成导航/LocalStorage 清空；重放一次安装源码以恢复。
        if (ctx.misses >= 2 && ctx.source && !ctx.dropping) {
          ctx.misses = 0;
          await ctx.client.send('Runtime.evaluate', { expression: ctx.source, returnByValue: true }, 8000).catch(() => {});
        }
      }
    } catch (error) {
      ctx.misses = (ctx.misses || 0) + 1;
      if (ctx.misses >= 3) {
        logger.warn(`渲染页心跳连续失败，重新探测: ${safeError(error)}`, { dedupeMs: 10000 });
        const id = ctx.targetId;
        ctx.client?.close();
        if (clients.get(id) === ctx) clients.delete(id);
      }
    }
  }));
}

// ---------------------------------------------------------------------------
// 启停
// ---------------------------------------------------------------------------

async function shutdown(signal) {
  if (stopping) return;
  stopping = true;
  logger.info(`收到停止信号 ${signal}，恢复原生菜单并退出`);
  clearInterval(scanTimer);
  clearInterval(heartbeatTimer);
  await Promise.all([...clients.keys()].map((id) => dropClient(id, 'sidecar 停止', { dispose: true })));
  try { httpServer?.close(); } catch {}
  removeOwnRuntimeFile();
  // 给 stdout/文件写入一点排空时间。
  await new Promise((resolve) => setTimeout(resolve, 60));
  process.exit(0);
}

let scanTimer;
let heartbeatTimer;

async function main() {
  assets = loadAssets(PLUGIN_ROOT);
  const loaded = loadPreferences(PREFERENCES_FILE, {
    preset: assets.preset,
    validIconNames: assets.validIconNames,
    logger,
  });
  preferences = loaded.preferences;
  pluginSources = scanPluginSources();
  lastPluginScanAt = Date.now();
  rendererBundle = fs.readFileSync(path.join(PLUGIN_ROOT, 'dist', 'renderer.js'), 'utf8');
  if (!rendererBundle.trim()) throw new Error('dist/renderer.js 为空，请先运行构建');
  rendererHash = computeHash(rendererBundle);

  httpServer = http.createServer((req, res) => {
    handleHttp(req, res).catch((error) => {
      try { sendJson(req, res, 500, { ok: false, error: 'INTERNAL' }); } catch {}
      logger.warn(`偏好服务异常: ${safeError(error)}`);
    });
  });
  httpServer.on('clientError', (_error, socket) => { try { socket.destroy(); } catch {} });
  await new Promise((resolve, reject) => {
    httpServer.once('error', reject);
    httpServer.listen(0, '127.0.0.1', () => { configPort = httpServer.address().port; resolve(); });
  });
  logger.info(`反重力技能面板 sidecar v${VERSION} 启动，偏好服务 127.0.0.1:${configPort}，数据目录 ${DATA_DIR}`);
  await writeRuntime();
  process.on('SIGINT', () => { void shutdown('SIGINT'); });
  process.on('SIGTERM', () => { void shutdown('SIGTERM'); });
  process.on('SIGHUP', () => { void shutdown('SIGHUP'); });
  process.on('SIGBREAK', () => { void shutdown('SIGBREAK'); });
  process.on('uncaughtException', (error) => { logger.error(`未捕获异常（保持运行）: ${safeError(error)}`); });
  process.on('unhandledRejection', (error) => { logger.warn(`未处理 Promise 拒绝: ${safeError(error)}`); });

  scanTimer = setInterval(() => { void scanTargets(); }, SCAN_INTERVAL_MS);
  heartbeatTimer = setInterval(() => { void heartbeatAll(); }, HEARTBEAT_INTERVAL_MS);
  await scanTargets();
}

main().catch((error) => {
  try { logger.error(`sidecar 启动失败: ${safeError(error)}`); } catch {}
  process.exitCode = 1;
});
