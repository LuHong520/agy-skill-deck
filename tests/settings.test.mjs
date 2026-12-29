import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SCHEMA_VERSION, createDefaultPreferences, sanitizePreferences,
  loadPreferences, savePreferences, moveSlot, bindSlot,
} from '../sidecars/skill_deck/lib/settings.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const preset = JSON.parse(fs.readFileSync(path.join(root, 'assets', 'preset-skills.json'), 'utf8'));
const icons = JSON.parse(fs.readFileSync(path.join(root, 'assets', 'lucide-icons.json'), 'utf8'));
const validIconNames = new Set(Object.keys(icons.skillIcons));
const opts = { preset, validIconNames };

test('默认偏好与预置配置的 9 个槽位完全一致', () => {
  const prefs = createDefaultPreferences(preset);
  assert.equal(prefs.version, SCHEMA_VERSION);
  assert.deepEqual(prefs.quickSlots, ['compact', 'btw', 'plan', 'goal', 'browser', 'learn', '', '', '']);
  assert.deepEqual(prefs.iconOverrides, {});
  assert.deepEqual(prefs.descriptionOverrides, {});
  assert.deepEqual(prefs.hidden, []);
  assert.deepEqual(prefs.pinned, []);
  assert.equal(prefs.theme, 'auto');
  assert.deepEqual(prefs.usage, {});
});

test('sanitize 丢弃旧版悬浮窗字段并保留干净 v1 偏好', () => {
  const legacy = {
    version: 1, triggerMode: 'overlay', inputMethod: 'unicode', hotkeyModifiers: 'Alt', matchRules: {}, anchor: {},
    quickSlots: ['plan', 'plan', 'not-in-host', '', '', '', '', '', '', 'extra'],
    iconOverrides: { plan: 'clipboard-list', bad: 'not-an-icon', '': 'star' },
    descriptionOverrides: { plan: '  自定义说明  ', empty: '', bad: 42 },
    hidden: ['boo', 'boo'], pinned: ['boost', 'boom', 'boost'],
  };
  const prefs = sanitizePreferences(legacy, opts);
  assert.deepEqual(Object.keys(prefs).sort(), ['customGroups', 'deckOrder', 'descriptionOverrides', 'hidden', 'iconOverrides', 'pinned', 'pluginGroupOverrides', 'quickSlots', 'theme', 'usage', 'version']);
  assert.deepEqual(prefs.quickSlots, ['plan', '', 'not-in-host', '', '', '', '', '', '']);
  assert.deepEqual(prefs.iconOverrides, { plan: 'clipboard-list' });
  assert.equal(prefs.descriptionOverrides.plan, '自定义说明');
  assert.equal(prefs.descriptionOverrides.empty, '', '显式空白说明应保留');
  assert.equal('bad' in prefs.descriptionOverrides, false);
  assert.deepEqual(prefs.hidden, ['boo']);
  assert.deepEqual(prefs.pinned, ['boost', 'boom']);
});

test('sanitize 对缺失/损坏输入回到默认值且不修改原对象', () => {
  const before = JSON.stringify(preset);
  const prefs = sanitizePreferences(null, opts);
  assert.deepEqual(prefs, createDefaultPreferences(preset));
  const weird = sanitizePreferences({ quickSlots: 'abc', iconOverrides: [], hidden: {}, pinned: 'x' }, opts);
  assert.deepEqual(weird.quickSlots, createDefaultPreferences(preset).quickSlots);
  assert.deepEqual(weird.hidden, []);
  assert.equal(JSON.stringify(preset), before);
});

test('说明超长截断、图标映射只接受内置 24 个名称', () => {
  const long = '说'.repeat(400);
  const prefs = sanitizePreferences({ iconOverrides: { compact: 'star', btw: 'nope' }, descriptionOverrides: { compact: long } }, opts);
  assert.equal(prefs.iconOverrides.compact, 'star');
  assert.equal('btw' in prefs.iconOverrides, false);
  assert.equal(prefs.descriptionOverrides.compact.length, 240);
});

test('theme 与 usage 校验与收敛', () => {
  const prefs = sanitizePreferences({
    theme: 'dark',
    usage: {
      compact: { count: 3.9, lastUsedAt: 1700000000000 },
      zero: { count: 0, lastUsedAt: 123 },
      bad: 'nope',
    },
  }, opts);
  assert.equal(prefs.theme, 'dark');
  assert.deepEqual(prefs.usage, { compact: { count: 3, lastUsedAt: 1700000000000 } });
  assert.equal(sanitizePreferences({ theme: 'invalid' }, opts).theme, 'auto');
});

test('偏好文件：缺失返回默认、保存原子写入、损坏备份后回退', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-skill-deck-test-'));
  try {
    const file = path.join(dir, 'nested', 'preferences.json');
    const missing = loadPreferences(file, opts);
    assert.equal(missing.fresh, true);
    assert.deepEqual(missing.preferences, createDefaultPreferences(preset));

    const saved = savePreferences(file, {
      quickSlots: ['learn', 'learn', 'plan'], iconOverrides: { plan: 'compass' },
      descriptionOverrides: { plan: '新说明' }, hidden: ['theme'], pinned: ['boost'],
    }, opts);
    assert.deepEqual(saved.quickSlots, ['learn', '', 'plan', '', '', '', '', '', '']);
    assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')), saved);
    assert.deepEqual(loadPreferences(file, opts).preferences, saved);

    fs.writeFileSync(file, '{bad json', 'utf8');
    const recovered = loadPreferences(file, opts);
    assert.equal(recovered.recovered, true);
    assert.deepEqual(recovered.preferences, createDefaultPreferences(preset));
    const backups = fs.readdirSync(path.dirname(file)).filter((name) => name.startsWith('preferences.json.corrupt-'));
    assert.equal(backups.length, 1);
    assert.equal(fs.readFileSync(path.join(path.dirname(file), backups[0]), 'utf8'), '{bad json');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('槽位相邻交换与唯一绑定', () => {
  const base = ['a', 'b', 'c', '', '', '', '', '', ''];
  assert.deepEqual(moveSlot(base, 0, 1), ['b', 'a', 'c', '', '', '', '', '', '']);
  assert.deepEqual(moveSlot(base, 0, -1), base);
  assert.deepEqual(moveSlot(base, 8, 9), base);
  assert.deepEqual(base, ['a', 'b', 'c', '', '', '', '', '', ''], '纯函数不修改入参');
  assert.deepEqual(bindSlot(base, 4, 'c'), ['a', 'b', '', '', 'c', '', '', '', '']);
  assert.deepEqual(bindSlot(base, 0, 'z'), ['z', 'b', 'c', '', '', '', '', '', '']);
  assert.deepEqual(bindSlot(base, 0, ''), ['', 'b', 'c', '', '', '', '', '', '']);
});
