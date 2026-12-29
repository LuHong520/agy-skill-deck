// 纯数据模型：不接触 DOM，可在 Node 中直接做单元测试。
export const SLOT_COUNT = 9;
export const FALLBACK_ICON = 'sparkles';
export const VALID_THEMES = Object.freeze(['auto', 'light', 'dark']);

// 常见英文 Skill 的默认中文说明兜底。
// 优先级：用户覆盖 > 宿主原生中文说明 > 内置中文兜底 > 宿主原生英文说明 > 预设说明。
export const BUILTIN_ZH_DESCRIPTIONS = Object.freeze({
  'agy-customizations': 'Antigravity 自定义系统完整指南，说明规则、技能、插件、钩子与 MCP 服务器的加载优先级与创建方式。',
  'antigravity-guide': 'Google Antigravity 使用与实时文档指南，覆盖功能、模型、登录、套餐、配额与计费说明。',
  automation: '交互式设计与排查定时后台自动化任务（如每日摘要、周期提醒或未触发诊断）。',
  'branch-session': '从完整本地对话记录的指定轮次分叉创建新会话。',
  'deep-research': '启动多个并行子智能体，从多角度检索、分析并综合复杂课题的深度研究报告。',
  'gemini-frontend-design': '设计和构建精致的网站与 Web 应用界面，涵盖布局、配色、排版、视觉素材与动效。',
  generative_ui: '在对话中或独立文档里渲染丰富的交互式 HTML 图表、可视化组件与教学演示。',
  grilling: '通过连续追问对方案、决策或想法进行压力测试，帮助梳理盲点与关键取舍。',
  'mcp-app-development': '构建、打包与调试 Antigravity MCP 应用，为 MCP 工具提供内联或侧栏交互界面。',
  'migrate-agent-settings': '将其他编程智能体（Claude Code、Codex、Cursor、Gemini CLI）的 MCP、技能、规则与命令迁移为 Antigravity 插件。',
  'migrate-workflows': '自动扫描并将旧版工作流迁移为新版技能（SKILL.md），同时安全归档旧文件。',
  plugin: '管理与创建插件（打包技能、智能体、规则、MCP 与钩子），支持统一安装与启停。',
  'run-workflow': '编写并运行动态 Python 工作流脚本，编排多个智能体的并行、流水线与汇总任务。',
  swarm: '使用多智能体协作群体（Swarm）共同处理需要分工协同的大型任务。',
  swarm_monitor: '仅供原生 Swarm 协作中的监控成员使用，定时检查整体进度并唤醒停滞成员。',
  swarm_pane: '仅供 /swarm 协调者使用，用于维护 Swarm 面板中的目标、分组与进度视图。',
  theme: '创建、定制与打包 UI 主题插件（配色、语法高亮与首页/聊天壁纸）。',
  'ui-plugin-navigation': '发现与当前任务相关的 UI 插件面板，并在对话中提供一键打开侧栏的快捷入口。',
});

function hasCjk(text) {
  return /[\u3400-\u9fff]/.test(String(text || ''));
}

function cleanTheme(value) {
  return VALID_THEMES.includes(value) ? value : 'auto';
}

function cloneUsage(usage) {
  if (!isRecord(usage)) return {};
  const result = {};
  for (const [id, entry] of Object.entries(usage)) {
    if (!id || !isRecord(entry)) continue;
    const count = Math.max(0, Math.floor(Number(entry.count) || 0));
    const lastUsedAt = Math.max(0, Math.floor(Number(entry.lastUsedAt) || 0));
    if (count > 0) result[id] = { count, lastUsedAt };
  }
  return result;
}

// 仅作为未知/新增 Skill 的初始图标提示；用户覆盖始终优先。
// 预设 JSON 里的 9 个内置技能映射优先于这里。
export const DEFAULT_ICON_HINTS = Object.freeze({
  boost: 'zap',
  'agy-customizations': 'layers',
  'antigravity-guide': 'compass',
  automation: 'clock',
  'branch-session': 'git-branch',
  'deep-research': 'search',
  'gemini-frontend-design': 'code',
  'gemini-neko-cockpit': 'star',
  generative_ui: 'layers',
  grilling: 'message-square-text',
  'mcp-app-development': 'wrench',
  'migrate-agent-settings': 'wrench',
  'migrate-workflows': 'git-branch',
  plugin: 'wrench',
  'run-workflow': 'send',
  swarm: 'network',
  theme: 'sparkles',
  feedback: 'send',
  summary: 'file-text',
  review: 'file-text',
  'agy-skill-deck': 'layers',
});

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function cloneCustomGroups(groups) {
  if (!Array.isArray(groups)) return [];
  return groups
    .filter((g) => isRecord(g) && typeof g.id === 'string' && g.id.startsWith('custom:') && typeof g.name === 'string')
    .map((g) => ({
      id: g.id,
      name: g.name,
      icon: typeof g.icon === 'string' ? g.icon : 'layers',
      skills: Array.isArray(g.skills) ? [...new Set(g.skills.filter((id) => typeof id === 'string' && id))] : [],
    }));
}

function clonePluginGroupOverrides(overrides) {
  if (!isRecord(overrides)) return {};
  const out = {};
  for (const [key, value] of Object.entries(overrides)) {
    if (!key.startsWith('plugin:') || !isRecord(value)) continue;
    const entry = {};
    if (typeof value.name === 'string' && value.name.trim()) entry.name = value.name.trim();
    if (typeof value.icon === 'string' && value.icon.trim()) entry.icon = value.icon.trim();
    if (Object.keys(entry).length > 0) out[key] = entry;
  }
  return out;
}

export function clonePreferences(preferences) {
  return {
    version: 1,
    quickSlots: Array.from({ length: SLOT_COUNT }, (_, i) => preferences?.quickSlots?.[i] ?? ''),
    iconOverrides: { ...(preferences?.iconOverrides || {}) },
    descriptionOverrides: { ...(preferences?.descriptionOverrides || {}) },
    hidden: [...(preferences?.hidden || [])],
    pinned: [...(preferences?.pinned || [])],
    theme: cleanTheme(preferences?.theme),
    usage: cloneUsage(preferences?.usage),
    customGroups: cloneCustomGroups(preferences?.customGroups),
    pluginGroupOverrides: clonePluginGroupOverrides(preferences?.pluginGroupOverrides),
    deckOrder: Array.isArray(preferences?.deckOrder)
      ? [...new Set(preferences.deckOrder.filter((k) => typeof k === 'string' && /^(skill|group):.+/.test(k)))]
      : [],
  };
}

export function defaultIconFor(id, { presetSkills, iconNames }) {
  const candidate = presetSkills?.[id]?.icon || DEFAULT_ICON_HINTS[id] || FALLBACK_ICON;
  return iconNames?.has(candidate) ? candidate : FALLBACK_ICON;
}

function hasOwn(object, key) {
  return Object.prototype.hasOwnProperty.call(object || {}, key);
}

/**
 * 把宿主实时清单与用户偏好合并成视图模型。
 * 宿主清单是“当前有哪些 Skill”的唯一真相；偏好只决定图标/说明/槽位/隐藏置顶。
 */
export function deriveViewModel({ catalog, preferences, presetSkills, iconNames, presetDescriptions, pluginSources }) {
  const prefs = preferences || {};
  const overrides = isRecord(prefs.iconOverrides) ? prefs.iconOverrides : {};
  const descriptions = isRecord(prefs.descriptionOverrides) ? prefs.descriptionOverrides : {};
  const hidden = new Set(Array.isArray(prefs.hidden) ? prefs.hidden : []);
  const pinned = Array.isArray(prefs.pinned) ? prefs.pinned : [];
  const byId = new Map();
  const effectiveAll = [];

  for (const raw of Array.isArray(catalog) ? catalog : []) {
    const id = String(raw?.id ?? raw?.name ?? '').trim();
    if (!id || byId.has(id)) continue;
    const icon = typeof overrides[id] === 'string' && iconNames?.has(overrides[id])
      ? overrides[id]
      : defaultIconFor(id, { presetSkills, iconNames });
    const rawDesc = typeof raw.description === 'string' ? raw.description.trim() : '';
    const zhFallback = BUILTIN_ZH_DESCRIPTIONS[id] || '';
    const nativeDescription = rawDesc
      ? (hasCjk(rawDesc) ? rawDesc : (zhFallback || rawDesc))
      : (zhFallback || presetDescriptions?.[id] || '');
    const description = hasOwn(descriptions, id) && typeof descriptions[id] === 'string'
      ? descriptions[id]
      : nativeDescription;
    const skill = {
      id,
      name: raw.name ?? id,
      description,
      nativeDescription,
      icon,
      iconOverridden: Boolean(overrides[id] && iconNames?.has(overrides[id])),
      descriptionOverridden: hasOwn(descriptions, id) && typeof descriptions[id] === 'string',
      hidden: hidden.has(id),
      pinned: pinned.includes(id),
    };
    byId.set(id, skill);
    effectiveAll.push(skill);
  }

  const slots = [];
  const missingBindings = [];
  const boundIds = new Set();
  for (let i = 0; i < SLOT_COUNT; i++) {
    const id = typeof prefs.quickSlots?.[i] === 'string' ? prefs.quickSlots[i] : '';
    // 防御脏数据：同一个 Skill 只允许占据最靠前的那个槽位。
    if (id && byId.has(id) && !boundIds.has(id)) {
      boundIds.add(id);
      slots.push(byId.get(id));
    } else {
      if (id && !byId.has(id) && !boundIds.has(id)) {
        missingBindings.push({ index: i, id });
      }
      slots.push(null);
    }
  }

  const remaining = effectiveAll.filter((s) => !boundIds.has(s.id) && !s.hidden);
  const remainingById = new Map(remaining.map((s) => [s.id, s]));
  const pinnedSkills = [];
  const unpinnedMap = new Map(remainingById);
  for (const id of pinned) {
    if (unpinnedMap.has(id)) {
      pinnedSkills.push(unpinnedMap.get(id));
      unpinnedMap.delete(id);
    }
  }
  const bottom = [...pinnedSkills, ...remaining.filter((s) => unpinnedMap.has(s.id))];

  const groupsById = new Map();
  const assigned = new Set();
  const rawItems = [];
  const customGroups = Array.isArray(prefs.customGroups) ? prefs.customGroups : [];
  for (const cg of customGroups) {
    if (!cg || !cg.id || !cg.name) continue;
    const skills = [];
    for (const sid of Array.isArray(cg.skills) ? cg.skills : []) {
      if (!remainingById.has(sid) || assigned.has(sid)) continue;
      assigned.add(sid);
      skills.push(remainingById.get(sid));
    }
    if (skills.length > 0) {
      const group = {
        id: cg.id,
        kind: 'custom',
        name: cg.name,
        defaultName: cg.name,
        icon: iconNames?.has(cg.icon) ? cg.icon : 'layers',
        iconOverridden: false,
        nameOverridden: false,
        skills,
      };
      groupsById.set(group.id, group);
      rawItems.push({ key: `group:${group.id}`, type: 'group', group });
    }
  }

  const builtinSet = new Set(Array.isArray(pluginSources?.builtinIds) ? pluginSources.builtinIds : []);
  const skillToPlugin = isRecord(pluginSources?.skillToPlugin) ? pluginSources.skillToPlugin : {};
  const pluginsMap = isRecord(pluginSources?.plugins) ? pluginSources.plugins : {};
  const pluginOverrides = isRecord(prefs.pluginGroupOverrides) ? prefs.pluginGroupOverrides : {};
  const pluginBuckets = new Map();
  for (const s of remaining) {
    if (assigned.has(s.id) || builtinSet.has(s.id)) continue;
    const pid = skillToPlugin[s.id];
    if (!pid) continue;
    if (!pluginBuckets.has(pid)) pluginBuckets.set(pid, []);
    pluginBuckets.get(pid).push(s);
  }
  const emittedPlugins = new Set();
  for (const s of remaining) {
    if (assigned.has(s.id)) continue;
    const pid = !builtinSet.has(s.id) ? skillToPlugin[s.id] : null;
    const bucket = pid ? pluginBuckets.get(pid) : null;
    if (bucket && bucket.length >= 2) {
      if (emittedPlugins.has(pid)) continue;
      emittedPlugins.add(pid);
      const groupId = `plugin:${pid}`;
      const defaultName = pluginsMap[pid]?.name || pid;
      const ov = isRecord(pluginOverrides[groupId]) ? pluginOverrides[groupId] : {};
      const name = typeof ov.name === 'string' && ov.name.trim() ? ov.name.trim() : defaultName;
      const icon = typeof ov.icon === 'string' && iconNames?.has(ov.icon) ? ov.icon : 'layers';
      const group = {
        id: groupId,
        pluginId: pid,
        kind: 'plugin',
        name,
        defaultName,
        icon,
        iconOverridden: Boolean(ov.icon && iconNames?.has(ov.icon)),
        nameOverridden: Boolean(ov.name && ov.name.trim()),
        skills: bucket,
      };
      groupsById.set(groupId, group);
      rawItems.push({ key: `group:${groupId}`, type: 'group', group });
    } else {
      rawItems.push({ key: `skill:${s.id}`, type: 'skill', skill: s });
    }
  }

  const rawByKey = new Map(rawItems.map((item) => [item.key, item]));
  const deckItems = [];
  for (const key of Array.isArray(prefs.deckOrder) ? prefs.deckOrder : []) {
    if (rawByKey.has(key)) {
      deckItems.push(rawByKey.get(key));
      rawByKey.delete(key);
    }
  }
  for (const id of pinned) {
    const k = `skill:${id}`;
    if (rawByKey.has(k)) {
      deckItems.push(rawByKey.get(k));
      rawByKey.delete(k);
    }
  }
  for (const item of rawItems) {
    if (rawByKey.has(item.key)) {
      deckItems.push(item);
      rawByKey.delete(item.key);
    }
  }

  return {
    slots,
    missingBindings,
    bottom,
    deckItems,
    groupsById,
    all: effectiveAll,
    byId,
    boundIds,
    boundCount: slots.filter(Boolean).length,
    hiddenCount: effectiveAll.filter((s) => s.hidden).length,
  };
}

/** 按本地使用记录筛选并排序横滑区列表。 */
export function filterDeckSkills(skills, mode, usage) {
  const list = Array.isArray(skills) ? skills : [];
  if (mode === 'pinned') return list.filter((s) => s.pinned);
  if (mode === 'recent') {
    const map = isRecord(usage) ? usage : {};
    return list
      .filter((s) => (Number(map[s.id]?.count) || 0) > 0)
      .slice()
      .sort((a, b) => {
        const ua = map[a.id] || {};
        const ub = map[b.id] || {};
        return (Number(ub.lastUsedAt) || 0) - (Number(ua.lastUsedAt) || 0)
          || (Number(ub.count) || 0) - (Number(ua.count) || 0);
      });
  }
  return list.slice();
}

/** 纯函数计算横滑区左右遮罩与滚动条滑块参数，便于单元测试。 */
export function computeOverflowMetrics({ scrollLeft = 0, clientWidth = 0, scrollWidth = 0, trackWidth = 0 } = {}) {
  const max = Math.max(0, scrollWidth - clientWidth);
  const hasOverflow = max > 1;
  const showLeft = hasOverflow && scrollLeft > 1;
  const showRight = hasOverflow && scrollLeft < max - 1;
  let thumbWidth = 0;
  let thumbOffset = 0;
  if (hasOverflow && trackWidth > 0 && scrollWidth > 0) {
    thumbWidth = Math.max(24, Math.round(trackWidth * clientWidth / scrollWidth));
    const travel = Math.max(0, trackWidth - thumbWidth);
    thumbOffset = Math.round(Math.max(0, Math.min(travel, scrollLeft / max * travel)));
  }
  return { max, hasOverflow, showLeft, showRight, thumbWidth, thumbOffset };
}

/**
 * 判定输入框内的文本是否处于“无筛选的 / 命令触发态”。
 * 仅当末尾是一个独立的 "/"：位于行首、空白或换行之后。
 * 网址/路径中的斜杠前面是字母、数字、冒号、反斜杠或另一个斜杠，因此不会命中。
 */
export function isUnfilteredSlashToken(text) {
  if (typeof text !== 'string') return false;
  const value = text.replace(/[\u200b\ufeff]+$/g, '');
  if (!value.endsWith('/')) return false;
  if (value.length === 1) return true;
  return /\s/.test(value[value.length - 2]);
}

export function filterSkills(skills, query) {
  const keyword = String(query ?? '').trim().toLowerCase();
  if (!keyword) return skills.slice();
  const words = keyword.split(/\s+/).filter(Boolean);
  return skills.filter((skill) => {
    const haystack = `${skill.id} ${skill.name} ${skill.nativeDescription || ''} ${skill.description || ''}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

/** 把某个槽位与相邻槽位交换（编辑视图的“左移/右移”）。 */
export function moveSlot(quickSlots, from, to) {
  const next = Array.from({ length: SLOT_COUNT }, (_, i) => quickSlots?.[i] ?? '');
  if (from < 0 || to < 0 || from >= SLOT_COUNT || to >= SLOT_COUNT || from === to) return next;
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}

/** 绑定 Skill 到槽位；同一个 Skill 只保留一个槽位。 */
export function bindSlot(quickSlots, index, skillId) {
  const next = Array.from({ length: SLOT_COUNT }, (_, i) => quickSlots?.[i] ?? '');
  if (index < 0 || index >= SLOT_COUNT) return next;
  for (let i = 0; i < SLOT_COUNT; i++) if (next[i] === skillId) next[i] = '';
  next[index] = skillId || '';
  return next;
}
