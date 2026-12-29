// 只读扫描已安装插件与内置技能目录，建立 skillId -> 来源插件映射。
// 用于前端自动按插件分组，同时排除反重力自带技能。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

function defaultPluginsDir() {
  return path.join(os.homedir(), '.gemini', 'config', 'plugins');
}

function defaultBuiltinSkillsDir() {
  return path.join(os.homedir(), '.gemini', 'antigravity', 'builtin', 'skills');
}

function safeReadDir(dir) {
  try {
    return fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
}

function safeReadJson(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8').replace(/^\ufeff/, '');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * 从 SKILL.md 的 YAML frontmatter 解析 name 字段。
 * 若缺失或读取失败，则回退为目录名。
 */
export function parseSkillNameFromMd(filePath, fallbackName = '') {
  try {
    const raw = fs.readFileSync(filePath, 'utf8').replace(/^\ufeff/, '');
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (match) {
      const lines = match[1].split(/\r?\n/);
      for (const line of lines) {
        const nameMatch = line.match(/^name:\s*(.+?)\s*$/);
        if (!nameMatch) continue;
        let value = nameMatch[1].trim();
        if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
          value = value.slice(1, -1).trim();
        }
        if (value) return value;
      }
    }
  } catch {
    // 忽略单个 SKILL.md 读取错误，回退到目录名。
  }
  return String(fallbackName || '').trim();
}

/**
 * 扫描插件与内置技能，返回轻量的来源元数据快照。
 */
export function scanPluginSources({ pluginsDir, builtinSkillsDir } = {}) {
  const resolvedPluginsDir = pluginsDir || defaultPluginsDir();
  const resolvedBuiltinDir = builtinSkillsDir || defaultBuiltinSkillsDir();

  const builtinSet = new Set();
  for (const entry of safeReadDir(resolvedBuiltinDir)) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    builtinSet.add(entry.name);
    const mdPath = path.join(resolvedBuiltinDir, entry.name, 'SKILL.md');
    const parsedName = parseSkillNameFromMd(mdPath, '');
    if (parsedName) builtinSet.add(parsedName);
  }

  const plugins = {};
  const skillToPlugin = {};

  for (const entry of safeReadDir(resolvedPluginsDir)) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    const dirName = entry.name;
    const pluginPath = path.join(resolvedPluginsDir, dirName);
    const meta = safeReadJson(path.join(pluginPath, 'plugin.json')) || {};
    const pluginId = String(meta.name || dirName).trim();
    if (!pluginId) continue;
    const pluginName = String(meta.displayName || meta.name || dirName).trim() || pluginId;

    const skillsDir = path.join(pluginPath, 'skills');
    const skillIds = [];
    const seen = new Set();
    for (const skillEntry of safeReadDir(skillsDir)) {
      if (!skillEntry.isDirectory() || skillEntry.name.startsWith('.')) continue;
      const mdPath = path.join(skillsDir, skillEntry.name, 'SKILL.md');
      const skillId = parseSkillNameFromMd(mdPath, skillEntry.name);
      if (!skillId || seen.has(skillId) || builtinSet.has(skillId)) continue;
      seen.add(skillId);
      skillIds.push(skillId);
      if (!skillToPlugin[skillId]) skillToPlugin[skillId] = pluginId;
    }

    if (skillIds.length > 0) {
      skillIds.sort((a, b) => a.localeCompare(b));
      plugins[pluginId] = {
        id: pluginId,
        name: pluginName,
        skills: skillIds,
      };
    }
  }

  const builtinIds = [...builtinSet].sort((a, b) => a.localeCompare(b));
  const sortedPlugins = {};
  for (const key of Object.keys(plugins).sort((a, b) => a.localeCompare(b))) {
    sortedPlugins[key] = plugins[key];
  }
  const sortedSkillToPlugin = {};
  for (const key of Object.keys(skillToPlugin).sort((a, b) => a.localeCompare(b))) {
    sortedSkillToPlugin[key] = skillToPlugin[key];
  }

  const payload = { builtinIds, plugins: sortedPlugins, skillToPlugin: sortedSkillToPlugin };
  const version = crypto.createHash('sha256').update(JSON.stringify(payload), 'utf8').digest('hex').slice(0, 12);

  return {
    version,
    ...payload,
  };
}
