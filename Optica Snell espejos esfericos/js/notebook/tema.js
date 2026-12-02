/* js/notebook/tema.js — Alternador de tema Claro / Oscuro persistente en localStorage */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h } = Opt.util;
  const KEY = 'optica_cuaderno_tema';

  function getInitial() {
    try {
      const saved = g.localStorage.getItem(KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return g.matchMedia && g.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  let current = getInitial();
  document.documentElement.setAttribute('data-theme', current);

  function syncButtons() {
    document.querySelectorAll('.tema-btn').forEach((b) => {
      const isDark = current === 'dark';
      b.innerHTML = Opt.icon(isDark ? 'sun' : 'moon', { size: 17 });
      b.setAttribute('aria-label', isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      b.setAttribute('title', isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    });
  }

  function toggle() {
    current = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', current);
    try { g.localStorage.setItem(KEY, current); } catch (e) {}
    syncButtons();
  }

  Opt.Tema = {
    boton: () => {
      const isDark = current === 'dark';
      return h('button', {
        type: 'button',
        class: 'pbtn tema-btn',
        onclick: toggle,
        'aria-label': isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro',
        title: isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro',
        html: Opt.icon(isDark ? 'sun' : 'moon', { size: 17 })
      });
    },
    current: () => current
  };
})(window);
