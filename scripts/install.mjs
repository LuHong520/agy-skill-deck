// 把本项目的运行文件安装到 Antigravity 的用户插件目录。
// 宿主会自动发现该目录并启动 sidecar（本机 2.43.0 实测无需也不应手工写入 config.json.plugins）。
// 只写用户插件目录；不修改 Antigravity 安装目录、不改 config.json、不删除用户偏好。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PLUGIN_ID = 'agy-skill-deck';
const home = process.env.AGY_SKILL_DECK_HOME || os.homedir();
const args = process.argv.slice(2);
const targetArg = args.indexOf('--target');
const target = targetArg >= 0 && args[targetArg + 1]
  ? path.resolve(args[targetArg + 1])
  : path.join(home, '.gemini', 'config', 'plugins', PLUGIN_ID);
function fail(message) { console.error('安装失败：' + message); process.exit(1); }
function copyEntry(relative) {
  const src = path.join(root, relative);
  const dst = path.join(staging, relative);
  if (!fs.existsSync(src)) fail(`缺少 ${relative}，请先执行 npm run build`);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.cpSync(src, dst, { recursive: true });
}

const plugin = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
if (plugin.name !== PLUGIN_ID) fail('plugin.json name 不匹配');
if (!fs.existsSync(path.join(root, 'dist', 'renderer.js'))) fail('dist/renderer.js 不存在，请先运行 npm run build');

fs.mkdirSync(path.dirname(target), { recursive: true });
const staging = path.join(path.dirname(target), `.${PLUGIN_ID}.staging-${process.pid}`);
fs.rmSync(staging, { recursive: true, force: true });
fs.mkdirSync(staging, { recursive: true });
try {
  for (const entry of ['plugin.json', 'package.json', 'README.md', 'assets', 'dist', 'skills', 'docs']) copyEntry(entry);
  fs.cpSync(path.join(root, 'sidecars', 'skill_deck'), path.join(staging, 'sidecars', 'skill_deck'), {
    recursive: true,
    filter: (source) => !/[\\/]renderer$/.test(source) && !/node_modules/.test(source),
  });
  fs.mkdirSync(path.join(staging, 'scripts'), { recursive: true });
  fs.copyFileSync(path.join(root, 'scripts', 'diagnose.mjs'), path.join(staging, 'scripts', 'diagnose.mjs'));
  fs.copyFileSync(path.join(root, 'scripts', 'uninstall.mjs'), path.join(staging, 'scripts', 'uninstall.mjs'));
  const installed = JSON.parse(fs.readFileSync(path.join(staging, 'plugin.json'), 'utf8'));
  if (installed.name !== PLUGIN_ID || installed.version !== plugin.version) fail('暂存包校验失败');

  let previous = null;
  let inPlace = false;
  if (fs.existsSync(target)) {
    previous = path.join(path.dirname(target), `.${PLUGIN_ID}.previous-${Date.now()}`);
    try {
      fs.renameSync(target, previous);
    } catch (renameError) {
      if (renameError?.code === 'EPERM' || renameError?.code === 'EBUSY') {
        // sidecar 运行时 Windows 可能锁住目录句柄；改为原地覆盖，配合热重载立即生效。
        inPlace = true;
        previous = null;
        fs.cpSync(staging, target, { recursive: true, force: true });
        fs.rmSync(staging, { recursive: true, force: true });
      } else {
        throw renameError;
      }
    }
  }
  if (!inPlace) {
    try {
      fs.renameSync(staging, target);
    } catch (error) {
      if (previous) { try { fs.renameSync(previous, target); } catch {} }
      throw error;
    }
    if (previous) fs.rmSync(previous, { recursive: true, force: true });
  }

  console.log(`已安装 ${plugin.displayName || plugin.name} v${plugin.version}${inPlace ? '（原地覆盖模式）' : ''}`);
  console.log(`插件目录：${target}`);
  console.log('宿主会自动发现该插件目录并启动内置 sidecar；本安装器不修改 config.json。');
  if (inPlace) {
    console.log('已覆盖更新运行中的插件文件；若 sidecar 支持热重载，渲染页会自动更新，若修改了 sidecar 请重启 Antigravity。');
  } else {
    console.log('请刷新或重启 Antigravity；若已打开 / 菜单，重新输入 / 即可看到图块面板。');
  }
  console.log('卸载：node scripts/uninstall.mjs（可在已安装插件的 scripts 目录运行）；偏好默认保留。');
} catch (error) {
  try { fs.rmSync(staging, { recursive: true, force: true }); } catch {}
  fail(error.message);
}
