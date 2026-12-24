// 组装注入源码。只做字符串拼接与转义，不在此处执行任何宿主代码。

/** 把配置安全地嵌入 JavaScript 表达式，避免 </script>、行分隔符等破坏源码。 */
export function toEmbeddedJson(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * @param {object} options
 * @param {string} options.bundle  esbuild 产出的渲染层 IIFE 源码（暴露 __agySkillDeckBundle）
 * @param {object} options.boot    启动配置（端口、令牌、偏好等）
 * @returns {string} 可直接交给 Page.addScriptToEvaluateOnNewDocument / Runtime.evaluate 的源码
 */
export function buildInjectionSource({ bundle, boot }) {
  if (!bundle || typeof bundle !== 'string') throw new Error('缺少渲染层 bundle');
  return [
    '(() => {',
    '  "use strict";',
    `  const __boot = ${toEmbeddedJson(boot)};`,
    '  try {',
    '    const previous = globalThis.__agySkillDeck;',
    '    if (previous && typeof previous.dispose === "function") {',
    '      try { previous.dispose("reinject"); } catch (error) { console.error("[agy-skill-deck] 旧实例清理失败", error); }',
    '    }',
    bundle,
    '    const api = __agySkillDeckBundle.install(__boot);',
    '    if (api) globalThis.__agySkillDeck = api;',
    '  } catch (error) {',
    '    console.error("[agy-skill-deck] 渲染层安装失败，保持原生菜单", error);',
    '    try { globalThis.__agySkillDeck?.dispose?.("install-error"); } catch {}',
    '  }',
    '})();',
  ].join('\n');
}
