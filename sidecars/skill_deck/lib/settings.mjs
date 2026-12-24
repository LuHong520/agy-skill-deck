// 偏好设置的纯函数模型：默认值、校验、迁移与原子持久化。
// 只保存用户偏好，不保存从原生菜单同步来的 Skill 清单或任何对话内容。
import fs from 'node:fs';
import path from 'node:path';

export const SCHEMA_VERSION = 1;
export const SLOT_COUNT = 9;
export const VALID_THEMES = Object.freeze(['auto', 'light', 'dark']);
const MAX_ID_LENGTH = 96;
const MAX_DESCRIPTION_LENGTH = 240;
const MAX_OVERRIDES = 500;

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function cleanId(value) {
  if (typeof value !== 'string') return '';
  const id = value.trim();
  if (!id || id.length > MAX_ID_LENGTH) return '';
  if (/[\u0000-\u001f\u007f]/.test(id)) return '';
  return id;
}

export function createDefaultPreferences(preset) {
  const slots = Array.isArray(preset?.quickSlots) ? preset.quickSlots.slice(0, SLOT_COUNT) : [];
  while (slots.length < SLOT_COUNT) slots.push('');
  return {
    version: SCHEMA_VERSION,
    quickSlots: slots.map((value) => cleanId(value)),
    iconOverrides: {},
    descriptionOverrides: {},
    hidden: [],
    pinned: [],
    theme: 'auto',
    usage: {},
  };
}

/**
 * 将任意来源（磁盘、页面回传）的偏好收敛为可信、无重复、字段完整的 v1 结构。
 * 未知字段（包括旧版外部悬浮窗的 triggerMode / inputMethod / anchor 等）一律丢弃。
 */
export function sanitizePreferences(input, { preset, validIconNames } = {}) {
  const defaults = createDefaultPreferences(preset);
  const source = isRecord(input) ? input : {};
  const result = clone(defaults);

  if (Array.isArray(source.quickSlots)) {
    const seen = new Set();
    const slots = Array(SLOT_COUNT).fill('');
    for (let i = 0; i < SLOT_COUNT; i++) {
      const id = cleanId(source.quickSlots[i]);
      if (!id || seen.has(id)) continue;
      seen.add(id);
      slots[i] = id;
    }
    result.quickSlots = slots;
  }

  if (isRecord(source.iconOverrides)) {
    let count = 0;
    for (const [key, value] of Object.entries(source.iconOverrides)) {
      if (count >= MAX_OVERRIDES) break;
      const id = cleanId(key);
      if (!id || typeof value !== 'string' || !validIconNames?.has(value)) continue;
      result.iconOverrides[id] = value;
      count++;
    }
  }

  if (isRecord(source.descriptionOverrides)) {
    let count = 0;
    for (const [key, value] of Object.entries(source.descriptionOverrides)) {
      if (count >= MAX_OVERRIDES) break;
      const id = cleanId(key);
      if (!id || typeof value !== 'string') continue;
      // 空字符串是合法的“覆盖为无说明”；恢复默认应通过删除该键完成。
      const text = value.replace(/\r\n?/g, '\n').trim();
      result.descriptionOverrides[id] = text.slice(0, MAX_DESCRIPTION_LENGTH);
      count++;
    }
  }

  const hidden = new Set();
  if (Array.isArray(source.hidden)) {
    for (const value of source.hidden) {
      const id = cleanId(value);
      if (id) hidden.add(id);
    }
  }
  const pinnedSet = new Set();
  const pinned = [];
  if (Array.isArray(source.pinned)) {
    for (const value of source.pinned) {
      const id = cleanId(value);
      if (!id || hidden.has(id) || pinnedSet.has(id)) continue;
      pinnedSet.add(id);
      pinned.push(id);
    }
  }
  result.hidden = [...hidden].filter((id) => !pinnedSet.has(id)).slice(0, MAX_OVERRIDES);
  result.pinned = pinned.slice(0, MAX_OVERRIDES);
  result.theme = VALID_THEMES.includes(source.theme) ? source.theme : 'auto';
  if (isRecord(source.usage)) {
    let count = 0;
    for (const [key, value] of Object.entries(source.usage)) {
      if (count >= MAX_OVERRIDES) break;
      const id = cleanId(key);
      if (!id || !isRecord(value)) continue;
      const uses = Math.max(0, Math.floor(Number(value.count) || 0));
      const lastUsedAt = Math.max(0, Math.floor(Number(value.lastUsedAt) || 0));
      if (uses > 0) {
        result.usage[id] = { count: uses, lastUsedAt };
        count++;
      }
    }
  }
  return result;
}

/**
 * 读取偏好。文件缺失使用默认值；损坏时重命名为 .corrupt-<时间戳> 备份后回退默认值。
 */
export function loadPreferences(file, { preset, validIconNames, logger } = {}) {
  const defaults = createDefaultPreferences(preset);
  let raw;
  try {
    raw = fs.readFileSync(file, 'utf8');
  } catch (error) {
    if (error?.code !== 'ENOENT') logger?.warn?.(`读取偏好失败，使用默认值: ${error.message}`);
    return { preferences: defaults, recovered: false, fresh: error?.code === 'ENOENT' };
  }
  try {
    const parsed = JSON.parse(raw);
    return { preferences: sanitizePreferences(parsed, { preset, validIconNames }), recovered: false, fresh: false };
  } catch (error) {
    logger?.warn?.(`偏好文件损坏，已回退默认值: ${error.message}`);
    try {
      const backup = `${file}.corrupt-${Date.now()}`;
      fs.renameSync(file, backup);
    } catch {
      // 备份失败不影响回到安全的默认值。
    }
    return { preferences: defaults, recovered: true, fresh: false };
  }
}

/** 仅写入通过校验的偏好；先写同目录临时文件，再原子重命名覆盖。 */
export function savePreferences(file, input, { preset, validIconNames } = {}) {
  const preferences = sanitizePreferences(input, { preset, validIconNames });
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  try {
    fs.writeFileSync(tmp, JSON.stringify(preferences, null, 2) + '\n', 'utf8');
    fs.renameSync(tmp, file);
  } catch (error) {
    try { fs.rmSync(tmp, { force: true }); } catch {}
    throw error;
  }
  return preferences;
}

/** 编辑视图的纯逻辑动作：相邻交换；返回新数组，不修改入参。 */
export function moveSlot(quickSlots, from, to) {
  if (!Array.isArray(quickSlots) || from < 0 || to < 0 || from >= SLOT_COUNT || to >= SLOT_COUNT || from === to) {
    return quickSlots.slice();
  }
  const next = quickSlots.slice(0, SLOT_COUNT);
  while (next.length < SLOT_COUNT) next.push('');
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}

/** 绑定到某槽位：同一个 Skill 只允许占据一个槽位，其他槽位中的旧绑定会被移除。 */
export function bindSlot(quickSlots, index, skillId) {
  const next = quickSlots.slice(0, SLOT_COUNT);
  while (next.length < SLOT_COUNT) next.push('');
  const id = cleanId(skillId);
  for (let i = 0; i < SLOT_COUNT; i++) {
    if (next[i] === id) next[i] = '';
  }
  next[index] = id;
  return next;
}
