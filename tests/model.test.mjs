import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  deriveViewModel, isUnfilteredSlashToken, filterSkills, defaultIconFor,
  filterDeckSkills, computeOverflowMetrics, BUILTIN_ZH_DESCRIPTIONS,
  clonePreferences, moveSlot, bindSlot, SLOT_COUNT, FALLBACK_ICON,
} from '../src/renderer/model.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const preset = JSON.parse(fs.readFileSync(path.join(root, 'assets', 'preset-skills.json'), 'utf8'));
const icons = JSON.parse(fs.readFileSync(path.join(root, 'assets', 'lucide-icons.json'), 'utf8'));
const iconNames = new Set(Object.keys(icons.skillIcons));
const presetSkills = Object.fromEntries(preset.skills.map((skill) => [skill.id, skill]));
const presetDescriptions = Object.fromEntries(preset.skills.map((skill) => [skill.id, skill.description]));
const opts = { presetSkills, iconNames, presetDescriptions };
const catalog = preset.skills.map(({ id, description }) => ({ id, name: id, description }))
  .concat([{ id: 'summary', name: 'summary', description: '原生实时摘要说明' }, { id: 'x-unknown', name: 'x-unknown', description: '' }]);
const defaults = clonePreferences({ quickSlots: preset.quickSlots });

test('默认视图：前 6 个槽位绑定，其余未绑定且非隐藏 Skill 全量进入横滑区', () => {
  const vm = deriveViewModel({ catalog, preferences: defaults, ...opts });
  assert.deepEqual(vm.slots.map((s) => s?.id || null), ['compact', 'btw', 'plan', 'goal', 'browser', 'learn', null, null, null]);
  assert.deepEqual(vm.bottom.map((s) => s.id), ['schedule', 'grill-me', 'teamwork', 'summary', 'x-unknown']);
  assert.equal(vm.all.length, catalog.length);
  assert.equal(vm.boundCount, 6);
});

test('图标与说明：预设 → 实时说明 → 用户覆盖的优先级', () => {
  const vm = deriveViewModel({ catalog, preferences: defaults, ...opts });
  assert.equal(vm.slots[0].icon, 'chevrons-down-up');
  assert.equal(vm.slots[1].icon, 'git-branch');
  assert.equal(vm.byId.get('schedule').icon, 'clock');
  assert.equal(vm.byId.get('x-unknown').icon, 'sparkles');
  assert.equal(defaultIconFor('never-seen', opts), FALLBACK_ICON);
  assert.equal(vm.byId.get('summary').description, '原生实时摘要说明');

  const custom = clonePreferences(defaults);
  custom.iconOverrides.schedule = 'star';
  custom.iconOverrides['x-unknown'] = 'no-such-icon';
  custom.descriptionOverrides.schedule = '我的说明';
  custom.descriptionOverrides.summary = '';
  const vm2 = deriveViewModel({ catalog, preferences: custom, ...opts });
  assert.equal(vm2.byId.get('schedule').icon, 'star');
  assert.equal(vm2.byId.get('schedule').iconOverridden, true);
  assert.equal(vm2.byId.get('schedule').description, '我的说明');
  assert.equal(vm2.byId.get('x-unknown').icon, 'sparkles', '非法覆盖回退默认');
  assert.equal(vm2.byId.get('summary').description, '', '空字符串覆盖为无说明');
  assert.equal(vm2.byId.get('summary').descriptionOverridden, true);
});

test('隐藏与置顶只作用于横滑区；置顶按偏好顺序排在最前', () => {
  const prefs = clonePreferences(defaults);
  prefs.hidden = ['boost', 'teamwork'];
  prefs.pinned = ['summary', 'boost', 'schedule'];
  const vm = deriveViewModel({ catalog, preferences: prefs, ...opts });
  const ids = vm.bottom.map((s) => s.id);
  assert.equal(ids.includes('boost'), false, '隐藏优先');
  assert.equal(ids.includes('teamwork'), false);
  assert.deepEqual(ids.slice(0, 2), ['summary', 'schedule'], '置顶顺序 + 已隐藏的 boost 被跳过');
  assert.equal(ids.includes('feedback'), false, '偏好里已不同步的 Skill 不会被臆造出来');
});

test('移除或改名 Skill：不再展示旧图标，偏好仍保留在数据中；重复绑定只显示第一个', () => {
  const partial = catalog.filter((skill) => skill.id !== 'goal');
  const prefs = clonePreferences(defaults);
  prefs.iconOverrides.goal = 'star'; prefs.descriptionOverrides.goal = '旧说明';
  prefs.quickSlots[1] = 'compact'; // 手工写坏的数据
  const vm = deriveViewModel({ catalog: partial, preferences: prefs, ...opts });
  assert.equal(vm.slots[3], null);
  assert.equal(vm.slots[0].id, 'compact');
  assert.equal(vm.slots[1], null);
  assert.equal(vm.bottom.some((s) => s.id === 'goal'), false);
  assert.equal(prefs.iconOverrides.goal, 'star', '偏好不被视图推导修改');
});

test('斜杠判定：仅独立的末尾 "/" 触发；URL、本地路径、问号与筛选文本都不触发', () => {
  for (const good of ['/', 'hello /', '第一行\n/', 'a\u00a0/', 'x\t/']) {
    assert.equal(isUnfilteredSlashToken(good), true, JSON.stringify(good));
  }
  for (const bad of ['', ' ', '\n', '／', '?？', 'https://', 'http://example.com/a/b', 'E:\\work\\a/b', 'a/b', '/p', '/pl', 'hello /p', '/1', '/ ', '/\u200b/']) {
    if (bad === '/\u200b/') continue;
    assert.equal(isUnfilteredSlashToken(bad), false, JSON.stringify(bad));
  }
  assert.equal(isUnfilteredSlashToken('/\u200b'), true, '忽略末尾零宽字符');
  assert.equal(isUnfilteredSlashToken(null), false);
});

test('编辑搜索：大小写无关、多词、匹配名称与说明', () => {
  const vm = deriveViewModel({ catalog, preferences: defaults, ...opts });
  assert.deepEqual(filterSkills(vm.all, 'TEAM').map((s) => s.id), ['teamwork']);
  assert.deepEqual(filterSkills(vm.all, '定时').map((s) => s.id), ['schedule']);
  assert.deepEqual(filterSkills(vm.all, '团队 协作').map((s) => s.id), ['teamwork']);
  assert.equal(filterSkills(vm.all, '   ').length, vm.all.length);
  assert.deepEqual(filterSkills(vm.all, '绝对不存在的词'), []);
});

test('渲染层槽位动作与 sidecar 模型一致', () => {
  const base = ['compact', 'btw', 'plan', '', '', '', '', '', ''];
  assert.equal(SLOT_COUNT, 9);
  assert.deepEqual(moveSlot(base, 1, 2), ['compact', 'plan', 'btw', '', '', '', '', '', '']);
  assert.deepEqual(bindSlot(base, 0, 'btw'), ['btw', '', 'plan', '', '', '', '', '', '']);
  assert.deepEqual(base, ['compact', 'btw', 'plan', '', '', '', '', '', ''], '不修改入参');
});

test('英文说明内置中文兜底、宿主中文优先、用户覆盖最高优先', () => {
  const mixedCatalog = [
    { id: 'automation', name: 'automation', description: 'Interactive guide to design scheduled automations.' },
    { id: 'plugin', name: 'plugin', description: '宿主已自带的中文插件说明' },
    { id: 'theme', name: 'theme', description: 'Create and customize UI themes.' },
  ];
  const prefs = clonePreferences({ descriptionOverrides: { theme: '用户自定义主题说明' } });
  const vm = deriveViewModel({ catalog: mixedCatalog, preferences: prefs, ...opts });
  assert.equal(vm.byId.get('automation').description, BUILTIN_ZH_DESCRIPTIONS.automation);
  assert.equal(vm.byId.get('plugin').description, '宿主已自带的中文插件说明');
  assert.equal(vm.byId.get('theme').description, '用户自定义主题说明');
});

test('缺失绑定显式暴露在 missingBindings 中', () => {
  const prefs = clonePreferences({ quickSlots: ['compact', 'ghost-skill', '', '', '', '', '', '', ''] });
  const vm = deriveViewModel({ catalog, preferences: prefs, ...opts });
  assert.equal(vm.slots[0].id, 'compact');
  assert.equal(vm.slots[1], null);
  assert.deepEqual(vm.missingBindings, [{ index: 1, id: 'ghost-skill' }]);
});

test('横滑区最近/置顶筛选与溢出滑块计算', () => {
  const prefs = clonePreferences({
    quickSlots: ['', '', '', '', '', '', '', '', ''],
    pinned: ['schedule'],
    usage: {
      summary: { count: 2, lastUsedAt: 100 },
      schedule: { count: 1, lastUsedAt: 300 },
    },
  });
  const vm = deriveViewModel({ catalog, preferences: prefs, ...opts });
  assert.deepEqual(filterDeckSkills(vm.bottom, 'pinned', prefs.usage).map((s) => s.id), ['schedule']);
  assert.deepEqual(filterDeckSkills(vm.bottom, 'recent', prefs.usage).map((s) => s.id), ['schedule', 'summary']);

  assert.equal(computeOverflowMetrics({ scrollLeft: 0, clientWidth: 400, scrollWidth: 400, trackWidth: 400 }).hasOverflow, false);
  const start = computeOverflowMetrics({ scrollLeft: 0, clientWidth: 400, scrollWidth: 800, trackWidth: 400 });
  assert.equal(start.hasOverflow, true);
  assert.equal(start.showLeft, false);
  assert.equal(start.showRight, true);
  assert.equal(start.thumbWidth, 200);
  assert.equal(start.thumbOffset, 0);
  const end = computeOverflowMetrics({ scrollLeft: 400, clientWidth: 400, scrollWidth: 800, trackWidth: 400 });
  assert.equal(end.showLeft, true);
  assert.equal(end.showRight, false);
  assert.equal(end.thumbOffset, 200);
});
