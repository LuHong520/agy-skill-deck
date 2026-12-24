// sidecar 本地诊断日志：轮转、同步追加、绝不记录令牌或对话内容。
import fs from 'node:fs';
import path from 'node:path';

const MAX_LOG_BYTES = 256 * 1024;

export function createLogger(dataDir) {
  const file = path.join(dataDir, 'skill-deck.log');
  let lastKey = '';
  let lastAt = 0;
  return {
    file,
    write(level, message, { dedupeMs = 0 } = {}) {
      const now = Date.now();
      const key = `${level}:${message}`;
      if (dedupeMs > 0 && key === lastKey && now - lastAt < dedupeMs) return;
      lastKey = key;
      lastAt = now;
      const line = `[${new Date(now).toISOString()}] [${level}] ${message}\n`;
      try {
        fs.mkdirSync(dataDir, { recursive: true });
        try {
          if (fs.statSync(file).size > MAX_LOG_BYTES) fs.renameSync(file, `${file}.old`);
        } catch {}
        fs.appendFileSync(file, line, 'utf8');
      } catch {}
      if (level === 'error' || level === 'warn') console.error(`[agy-skill-deck] ${message}`);
    },
    info(message, options) { this.write('info', message, options); },
    warn(message, options) { this.write('warn', message, options); },
    error(message, options) { this.write('error', message, options); },
  };
}
