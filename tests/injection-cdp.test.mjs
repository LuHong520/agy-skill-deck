import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { buildInjectionSource, toEmbeddedJson } from '../sidecars/skill_deck/lib/injection.mjs';
import { isCandidateRendererTarget, readDevToolsPort } from '../sidecars/skill_deck/lib/cdp.mjs';

test('注入源码：配置安全嵌入且 bundle 正常安装', () => {
  const payload = '</script><script>alert(1)</script>\u2028\u2029"\\';
  const embedded = toEmbeddedJson({ text: payload });
  assert.equal(embedded.includes('</script>'), false);
  assert.equal(embedded.includes('\u2028'), false);
  assert.equal(JSON.parse(embedded).text, payload);

  const bundle = 'var __agySkillDeckBundle = { install(boot) { globalThis.__installedBoot = boot; return { debug: () => boot.preferences }; } };';
  const source = buildInjectionSource({ bundle, boot: { token: 't-123', preferences: { quickSlots: ['compact'] } } });
  const context = { console };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(source, context);
  assert.equal(context.__installedBoot.token, 't-123');
  assert.equal(context.__agySkillDeck.debug().quickSlots[0], 'compact');
});

test('注入源码：旧实例先 dispose，bundle 抛错时不残留新实例', () => {
  const context = { console: { error() {}, warn() {} }, calls: [] };
  context.globalThis = context;
  vm.createContext(context);
  context.__agySkillDeck = { dispose(reason) { context.calls.push(reason); } };
  const source = buildInjectionSource({ bundle: 'throw new Error("boom");', boot: {} });
  vm.runInContext(source, context);
  assert.deepEqual([...context.calls], ['reinject', 'install-error']);
});

test('DevToolsActivePort 只读解析：无效文件返回 null', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-skill-deck-port-'));
  try {
    const file = path.join(dir, 'DevToolsActivePort');
    fs.writeFileSync(file, '50073\n/devtools/browser/abc\n');
    assert.deepEqual(readDevToolsPort(file), { port: 50073, browserPath: '/devtools/browser/abc', portFile: file });
    fs.writeFileSync(file, 'not-a-port\n');
    assert.equal(readDevToolsPort(file), null);
    assert.equal(readDevToolsPort(path.join(dir, 'missing')), null);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('渲染目标筛选：只接受本机 http(s) 页面，拒绝 data:/devtools/远程 ws', () => {
  const base = { type: 'page', id: 'x', title: 't', webSocketDebuggerUrl: 'ws://127.0.0.1:1234/devtools/page/x' };
  assert.equal(isCandidateRendererTarget({ ...base, url: 'http://127.0.0.1:50078/' }), true);
  assert.equal(isCandidateRendererTarget({ ...base, url: 'http://localhost:50078/c/1' }), true);
  assert.equal(isCandidateRendererTarget({ ...base, url: 'data:text/html,hi' }), false);
  assert.equal(isCandidateRendererTarget({ ...base, url: 'https://example.com/' }), false);
  assert.equal(isCandidateRendererTarget({ ...base, url: 'http://127.0.0.1:50078/', type: 'iframe' }), false);
  assert.equal(isCandidateRendererTarget({ ...base, url: 'http://127.0.0.1:50078/', webSocketDebuggerUrl: 'ws://evil.example/x' }), false);
});
