/* js/notebook/pages.js — Configuración global del cuaderno, tabla de contenido y constructores de bloques */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h, svg } = Opt.util;
  const P = (Opt.Pages = Opt.Pages || {});

  P.CONFIG = {
    titulo: 'ÓPTICA GEOMÉTRICA',
    subtitulo: 'Ley de Snell y Espejos Esféricos',
    curso: 'Física 3',
    universidad: 'Universidad Tecnológica de Pereira',
    facultad: 'Ingeniería de Sistemas',
    autores: ['Santiago Morales', 'Bryan Patiño'],
    rol: 'Autores e integrantes del grupo',
    fecha: 'Noviembre de 2026'
  };

  P.autoresTexto = () => {
    const a = P.CONFIG.autores;
    return a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : (a[0] || '');
  };

  P.META = [
    { n: 1, route: 'identificacion', title: 'Identificación y guía de uso', icon: 'cap', color: '#1d4ed8', desc: 'Objetivos, convenciones de signos y código de color del cuaderno' },
    { n: 2, route: 'mapa', title: 'Mapa mental conceptual', icon: 'route', color: '#7c3aed', desc: 'Arquitectura visual interactiva de leyes ópticas, espejos y simuladores' },
    { n: 3, route: 'historia', title: 'Línea de tiempo histórica', icon: 'clock', color: '#b45309', desc: 'De Euclides e Ibn Sahl a Snell, Fermat, Newton y la fibra óptica' },
    { n: 4, route: 'reflexion', title: 'Naturaleza de la luz y reflexión', icon: 'ray', color: '#0e7490', desc: 'Rayos, frentes de onda, índice de refracción n = c/v y reflexión' },
    { n: 5, route: 'snell', title: 'Refracción y Ley de Snell', icon: 'prism', color: '#2563eb', desc: 'Ley de Snell-Descartes, Principio de Fermat y profundidad aparente' },
    { n: 6, route: 'reflexion-total', title: 'Reflexión interna total y dispersión', icon: 'sparkles', color: '#db2777', desc: 'Ángulo crítico θc, fibras ópticas, prismas y espectro visible' },
    { n: 7, route: 'sim-snell', title: 'Simulador: Snell, Prisma y Fibra', icon: 'sliders', color: '#c2410c', desc: 'Laboratorio interactivo 2D con arrastre del rayo y cálculo en vivo' },
    { n: 8, route: 'espejos-elementos', title: 'Geometría de espejos esféricos', icon: 'mirror', color: '#0f766e', desc: 'Cóncavos y convexos: vértice V, centro C, foco F y demostración f = R/2' },
    { n: 9, route: 'trazado-rayos', title: 'Trazado de rayos e imágenes', icon: 'ray', color: '#4f46e5', desc: 'Los 4 rayos principales y los 5 casos del espejo cóncavo vs. convexo' },
    { n: 10, route: 'ecuacion-espejos', title: 'Ecuación de espejos y aumento', icon: 'formula', color: '#9333ea', desc: '1/s + 1/s\' = 1/f, aumento lateral m = -s\'/s y aberración esférica' },
    { n: 11, route: 'sim-espejos', title: 'Simulador: Espejos Esféricos', icon: 'sliders', color: '#0369a1', desc: 'Arrastra el objeto (s, y), observa los 4 rayos e imagen real/virtual' },
    { n: 12, route: 'ejercicios', title: 'Ejercicios resueltos paso a paso', icon: 'pen', color: '#15803d', desc: 'Problemas tipo parcial con protocolo de color (datos, solución, verificación)' },
    { n: 13, route: 'quiz', title: 'Autoevaluación interactiva', icon: 'quiz', color: '#be185d', desc: '8 preguntas conceptuales y numéricas con retroalimentación inmediata' },
    { n: 14, route: 'glosario', title: 'Glosario y referencias (APA 7)', icon: 'book', color: '#475569', desc: 'Buscador de términos ópticos y bibliografía verificable en normas APA 7' }
  ];

  P.TOTAL = P.META.length;
  P.PARTES = [
    { t: 'I. Orientación, mapa mental e historia', rutas: ['identificacion', 'mapa', 'historia'] },
    { t: 'II. Reflexión, Ley de Snell y Fibra Óptica', rutas: ['reflexion', 'snell', 'reflexion-total', 'sim-snell'] },
    { t: 'III. Espejos esféricos y formación de imágenes', rutas: ['espejos-elementos', 'trazado-rayos', 'ecuacion-espejos', 'sim-espejos'] },
    { t: 'IV. Práctica, autoevaluación y cierre', rutas: ['ejercicios', 'quiz', 'glosario'] }
  ];

  P.by = (route) => P.META.find((m) => m.route === route);
  P.iconBox = (m, size) => h('span', { class: 'ic', style: `background:${m.color}`, html: Opt.icon(m.icon, { size: size || 16 }) });

  P.box = (kind, title, html) =>
    h('div', { class: `box box-${kind}` },
      h('div', { class: 'box-title' }, title),
      h('div', { html })
    );

  P.eqCard = (label, tex, note) =>
    h('div', { class: 'eq-card' },
      label ? h('div', { class: 'eq-card-label' }, label) : null,
      h('div', { class: 'eq-math', html: `$$${tex}$$` }),
      note ? h('div', { class: 'eq-card-note', html: note }) : null
    );

  P.figImg = (src, alt, caption) =>
    h('figure', { class: 'fig-card' },
      h('img', { src, alt, loading: 'lazy' }),
      h('figcaption', { html: caption })
    );

  P.figSvg = (svgEl, caption) =>
    h('figure', { class: 'fig-card' },
      svgEl,
      h('figcaption', { html: caption })
    );

  P.svg = svg;
  P.builders = {};
})(window);
