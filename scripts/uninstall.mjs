// 移除已安装的反重力技能面板插件；默认保留偏好数据。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PLUGIN_ID = 'agy-skill-deck';
const home = process.env.AGY_SKILL_DECK_HOME || os.homedir();
const args = process.argv.slice(2);
const targetArg = args.indexOf('--target');
const target = targetArg >= 0 && args[targetArg + 1]
  ? path.resolve(args[targetArg + 1])
  : path.join(home, '.gemini', 'config', 'plugins', PLUGIN_ID);
const configFile = targetArg >= 0 && args[targetArg + 1]
  ? path.join(path.dirname(target), '..', 'config.json')
  : path.join(home, '.gemini', 'config', 'config.json');

function fail(message) { console.error('卸载失败：' + message); process.exit(1); }

if (fs.existsSync(target)) {
  let manifest = null;
  try { manifest = JSON.parse(fs.readFileSync(path.join(target, 'plugin.json'), 'utf8')); } catch {}
  if (!manifest || manifest.name !== PLUGIN_ID) fail(`拒绝删除非 ${PLUGIN_ID} 的目录：${target}`);
  fs.rmSync(target, { recursive: true, force: true });
  console.log('已移除插件目录：' + target);
} else {
  console.log('插件目录不存在，继续清理配置。');
}

if (fs.existsSync(configFile)) {
  try {
    const config = JSON.parse(fs.readFileSync(configFile, 'utf8'));
    if (config.plugins && Object.prototype.hasOwnProperty.call(config.plugins, PLUGIN_ID)) {
      delete config.plugins[PLUGIN_ID];
      const temp = `${configFile}.${process.pid}.tmp`;
      fs.writeFileSync(temp, JSON.stringify(config, null, 2) + '\n', 'utf8');
      fs.renameSync(temp, configFile);
      console.log('已从 config.json 移除 plugins.' + PLUGIN_ID);
    }
  } catch (error) { fail('无法更新 config.json：' + error.message); }
}

const dataDir = path.join(home, '.gemini', 'antigravity', 'plugin_data', PLUGIN_ID);
if (args.includes('--purge-data')) {
  if (path.basename(dataDir) !== PLUGIN_ID) fail('偏好目录校验失败');
  fs.rmSync(dataDir, { recursive: true, force: true });
  console.log('已清除偏好与诊断数据：' + dataDir);
} else {
  console.log('用户偏好保留在：' + dataDir);
}
console.log('请刷新或重启 Antigravity；注入层已停止后原生竖排 / 菜单完全恢复。');
