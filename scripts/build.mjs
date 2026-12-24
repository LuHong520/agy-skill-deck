// 使用 esbuild 把 src/renderer 打成单文件 IIFE（含 CSS 文本与图标/预设 JSON）。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outfile = path.join(root, 'dist', 'renderer.js');
const plugin = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
fs.mkdirSync(path.dirname(outfile), { recursive: true });

await build({
  absWorkingDir: root,
  entryPoints: ['src/renderer/main.js'],
  bundle: true,
  format: 'iife',
  globalName: '__agySkillDeckBundle',
  platform: 'browser',
  target: ['chrome120'],
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'info',
  sourcemap: false,
  outfile,
  loader: { '.css': 'text' },
});

const code = fs.readFileSync(outfile);
const info = {
  name: plugin.name,
  version: plugin.version,
  builtAt: new Date().toISOString(),
  bytes: code.length,
  sha256: crypto.createHash('sha256').update(code).digest('hex'),
};
fs.writeFileSync(path.join(root, 'dist', 'build-info.json'), JSON.stringify(info, null, 2) + '\n', 'utf8');
console.log(`built dist/renderer.js ${info.bytes} bytes sha256=${info.sha256.slice(0, 12)}`);
