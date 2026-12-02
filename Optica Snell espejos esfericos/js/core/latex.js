/* js/core/latex.js — Renderizado KaTeX seguro en línea ($...$) y en bloque ($$...$$) */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});

  function renderTex(tex, displayMode) {
    if (g.katex && typeof g.katex.renderToString === 'function') {
      try {
        return g.katex.renderToString(tex, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (e) { /* fallback */ }
    }
    return `<code>${tex}</code>`;
  }

  function renderHtmlWithMath(str) {
    if (!str || typeof str !== 'string') return str || '';
    // Primero bloques $$...$$
    let out = str.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => `<div class="katex-display-wrap">${renderTex(tex.trim(), true)}</div>`);
    // Luego en línea $...$
    out = out.replace(/(^|[^\\])\$([^$\n]+?)\$/g, (_, pre, tex) => pre + renderTex(tex.trim(), false));
    return out;
  }

  function renderElement(root) {
    if (!root || !g.katex) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      const p = n.parentElement;
      if (!p) continue;
      if (['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA'].includes(p.tagName)) continue;
      if (p.closest('.katex')) continue;
      if (n.nodeValue && n.nodeValue.includes('$')) nodes.push(n);
    }
    nodes.forEach((tn) => {
      const txt = tn.nodeValue;
      if (!/\$(?:[^$]+)\$/.test(txt)) return;
      const span = document.createElement('span');
      span.innerHTML = renderHtmlWithMath(txt);
      tn.replaceWith(...span.childNodes);
    });
  }

  Opt.Tex = {
    inline: (tex) => renderTex(tex, false),
    block: (tex) => renderTex(tex, true),
    html: renderHtmlWithMath,
    renderElement
  };
})(window);
