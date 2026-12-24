// 反重力技能面板 · 本地诊断（只读，不修改偏好/宿主）
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const dataDir = process.env.AGY_SKILL_DECK_DATA_DIR
  || path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'agy-skill-deck');
const runtimeFile = path.join(dataDir, 'runtime.json');
const logFile = path.join(dataDir, 'skill-deck.log');
const jsonOnly = process.argv.includes('--json');

function readTail(file, lines = 8) {
  try { return fs.readFileSync(file, 'utf8').trim().split(/\r?\n/).slice(-lines); } catch { return []; }
}

async function getJson(url, token) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const response = await fetch(url, { signal: controller.signal, headers: token ? { 'x-agy-skill-deck-token': token } : {} });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return await response.json();
  } finally { clearTimeout(timer); }
}

let runtime = null;
try { runtime = JSON.parse(fs.readFileSync(runtimeFile, 'utf8')); } catch {}
const report = {
  checkedAt: new Date().toISOString(),
  dataDir,
  runtimeFileExists: Boolean(runtime),
  reachable: false,
  health: null,
  preferences: null,
  error: null,
  logTail: readTail(logFile),
};
if (runtime?.port && runtime?.token) {
  try {
    report.health = await getJson(`http://127.0.0.1:${runtime.port}/health`);
    report.reachable = Boolean(report.health?.ok);
    const state = await getJson(`http://127.0.0.1:${runtime.port}/state`, runtime.token);
    report.preferences = state?.preferences || null;
  } catch (error) { report.error = error?.message || String(error); }
} else {
  report.error = '找不到运行状态文件；sidecar 可能未启动，或宿主尚未加载本插件';
}

if (jsonOnly) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log('反重力技能面板诊断');
  console.log('  数据目录：' + dataDir);
  console.log('  sidecar 可达：' + (report.reachable ? '是' : '否') + (report.error ? `（${report.error}）` : ''));
  if (report.health) {
    console.log(`  版本：${report.health.version}  PID：${report.health.pid}`);
    console.log('  已连接渲染页：' + report.health.targets.map((t) => `${t.id.slice(0, 8)} (${t.mode || '未知'})`).join(', ') || '无');
  }
  if (report.preferences) {
    console.log('  快捷槽位：' + report.preferences.quickSlots.map((id, i) => `${i + 1}:${id || '空'}`).join('  '));
    console.log(`  图标覆盖 ${Object.keys(report.preferences.iconOverrides).length} 条，说明覆盖 ${Object.keys(report.preferences.descriptionOverrides).length} 条，隐藏 ${report.preferences.hidden.length} 条，置顶 ${report.preferences.pinned.length} 条`);
  }
  if (report.logTail.length) {
    console.log('  最近日志：');
    for (const line of report.logTail) console.log('    ' + line);
  }
}
process.exitCode = report.reachable ? 0 : 1;
