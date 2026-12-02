/* js/notebook/app.js — Orquestador SPA del cuaderno: portada, tabla de contenido, encabezado, pie de página y enrutamiento por hash */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h } = Opt.util;
  const P = Opt.Pages, C = P.CONFIG;

  const ROUTES = ['inicio'].concat(P.META.map((m) => m.route));
  const META = {}; P.META.forEach((m) => { META[m.route] = m; });
  const views = {};
  let current = null;
  let imprimiendo = false;

  const book = h('div', { class: 'book' });
  const spiral = (n) => h('div', { class: 'spiral', 'aria-hidden': 'true' }, Array.from({ length: n || 20 }, () => h('i')));
  const TITULO_DOC = 'Óptica Geométrica: Ley de Snell y Espejos Esféricos';

  function go(route) {
    if (g.location.hash !== '#' + route) g.location.hash = '#' + route;
    else render(route);
  }

  function imprimir() {
    if (imprimiendo) return;
    imprimiendo = true;
    ROUTES.forEach((r) => ensureBuilt(r));
    document.body.classList.add('is-printing');
    setTimeout(() => {
      g.print();
      setTimeout(() => {
        document.body.classList.remove('is-printing');
        imprimiendo = false;
        render(current || 'inicio');
      }, 200);
    }, 150);
  }

  function buildHome() {
    const cover = h('section', { class: 'cover', 'aria-labelledby': 'tit' },
      h('div', { class: 'cover-top' },
        h('span', { class: 'utp', title: 'Trabajo académico estudiantil' }, 'UTP'),
        h('span', { class: 'u-name' }, `${C.universidad} · ${C.facultad}`),
        Opt.Tema.boton()
      ),
      h('div', { class: 'cover-art' },
        h('img', {
          src: 'imagenes/portada_optica.jpg',
          alt: 'Ilustración de prisma refractando luz según la ley de Snell y espejo esférico cóncavo enfocando rayos paralelos'
        })
      ),
      h('p', { class: 'kicker' }, `CUADERNO INTERACTIVO VIRTUAL · ${C.curso.toUpperCase()}`),
      h('h1', { id: 'tit', tabindex: -1 }, C.titulo, h('b', {}, C.subtitulo)),
      h('p', { class: 'cover-sub' }, 'Refracción, reflexión interna total, trazado de rayos en espejos cóncavos y convexos, y laboratorios HTML5 interactivos.'),
      h('div', { class: 'chips-cover' }, ['LEY DE SNELL', 'REFLEXIÓN TOTAL', 'ESPEJOS ESFÉRICOS', 'SIMULADORES 2D'].map((t) => h('span', {}, t))),
      h('div', { class: 'cover-cta' },
        h('button', {
          type: 'button', class: 'open-btn',
          onclick: () => go('identificacion'),
          html: Opt.icon('book', { size: 19 }) + '<span>ABRIR CUADERNO VIRTUAL</span>'
        }),
        h('button', {
          type: 'button', class: 'pdf-btn no-print',
          onclick: imprimir,
          title: 'Prepara todas las hojas para imprimir o guardar como PDF',
          html: Opt.icon('print', { size: 18 }) + '<span>Guardar como PDF</span>'
        })
      ),
      h('div', { class: 'cover-foot' },
        h('strong', {}, C.autores.join(' · ')),
        h('span', {}, C.rol),
        h('span', {}, `${C.curso} · ${C.fecha}`)
      )
    );

    const parte = (p) => h('section', { class: 'toc-parte' },
      h('h3', {}, p.t),
      h('ol', { class: 'toc-list' }, p.rutas.map((r) => {
        const m = META[r];
        return h('li', {},
          h('a', { class: 'toc-item', href: '#' + r, 'aria-label': `Hoja ${m.n}: ${m.title}` },
            P.iconBox(m, 16),
            h('span', { class: 'nm' },
              h('span', { class: 'tt' }, `${m.n}. ${m.title}`),
              h('span', { class: 'ds' }, m.desc)
            ),
            h('span', { class: 'dots', 'aria-hidden': 'true' }),
            h('span', { class: 'pg' }, String(m.n))
          )
        );
      }))
    );

    const index = h('nav', { class: 'index-page', 'aria-labelledby': 'idx-h' },
      h('div', { class: 'index-flag', 'aria-hidden': 'true' }),
      h('h2', { class: 'index-h', id: 'idx-h' },
        h('span', { class: 'badge-i', html: Opt.icon('list', { size: 19 }) }),
        'Tabla de contenido'
      ),
      h('div', { class: 'toc' }, P.PARTES.map(parte))
    );

    return {
      el: h('div', { class: 'view', id: 'v-inicio' }, h('div', { class: 'spread' }, cover, index, spiral(22))),
      built: true,
      closeMenu() {}
    };
  }

  function buildPage(route) {
    const m = META[route];
    const idx = ROUTES.indexOf(route);
    const prevR = ROUTES[idx - 1];
    const nextR = ROUTES[idx + 1];

    const title = h('h2', { tabindex: -1, id: 'h-' + route }, `${m.n}. ${m.title}`);
    const menu = h('div', { class: 'menu', hidden: true, role: 'menu', 'aria-label': 'Ir a una hoja' },
      [h('a', { href: '#inicio', role: 'menuitem', 'data-route': 'inicio' },
        h('span', { class: 'ic', style: 'background:#0f172a', html: Opt.icon('home', { size: 14 }) }),
        'Portada y tabla de contenido'
      )].concat(P.META.map((x) =>
        h('a', { href: '#' + x.route, role: 'menuitem', 'data-route': x.route }, P.iconBox(x, 14), `${x.n}. ${x.title}`)
      ))
    );

    const mbtn = h('button', {
      type: 'button', class: 'pbtn',
      'aria-haspopup': 'true', 'aria-expanded': 'false',
      html: Opt.icon('list', { size: 17 }) + '<span>Hojas</span>'
    });
    const closeMenu = () => { menu.hidden = true; mbtn.setAttribute('aria-expanded', 'false'); };
    mbtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menu.hidden;
      menu.hidden = !open;
      mbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', closeMenu);
    document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target) && !mbtn.contains(e.target)) closeMenu(); });
    menu.querySelectorAll('a').forEach((a) => { if (a.dataset.route === route) a.setAttribute('aria-current', 'page'); });

    const head = h('header', { class: 'page-head' },
      P.iconBox(m, 20),
      h('div', { class: 'head-titles' },
        h('div', { class: 'head-kicker' }, `${C.curso} · ${C.universidad} · Cuaderno de Óptica Geométrica`),
        title
      ),
      h('span', { class: 'page-no' }, `Hoja ${m.n} / ${P.TOTAL}`),
      h('a', { class: 'pbtn no-print', href: '#inicio', title: 'Ir a portada e índice', html: Opt.icon('home', { size: 17 }) }),
      Opt.Tema.boton(),
      h('div', { class: 'menu-wrap no-print' }, mbtn, menu)
    );

    const navBtn = (r, dir) => {
      const t = META[r];
      return h('a', {
        class: 'pbtn' + (dir > 0 ? ' primary' : ''),
        href: '#' + r,
        html: dir > 0
          ? `<span>Siguiente</span>${Opt.icon('chevRight', { size: 17 })}`
          : `${Opt.icon('chevLeft', { size: 17 })}<span>${r === 'inicio' ? 'Portada' : 'Anterior'}</span>`
      });
    };

    const foot = h('footer', { class: 'page-foot' },
      prevR ? navBtn(prevR, -1) : h('span'),
      h('div', { class: 'foot-mid' },
        h('b', {}, TITULO_DOC),
        h('span', {}, `${C.curso} · ${P.autoresTexto()} · Hoja ${m.n} de ${P.TOTAL}`)
      ),
      nextR
        ? navBtn(nextR, 1)
        : h('a', { class: 'pbtn primary', href: '#inicio', html: Opt.icon('home', { size: 16 }) + '<span>Portada e índice</span>' })
    );

    const bodyHost = h('main', { class: 'page-body', id: 'main-' + route });
    const el = h('div', { class: 'view', id: 'v-' + route },
      h('section', { class: 'page', 'aria-labelledby': 'h-' + route }, spiral(18), head, bodyHost, foot)
    );
    return { el, bodyHost, title, closeMenu, built: false };
  }

  function ensureBuilt(route) {
    if (!views[route]) {
      views[route] = route === 'inicio' ? buildHome() : buildPage(route);
      book.appendChild(views[route].el);
    }
    const v = views[route];
    if (!v.built && route !== 'inicio') {
      v.built = true;
      const builder = P.builders[route];
      if (builder) {
        const res = builder({ go });
        if (res && res.body) {
          v.bodyHost.appendChild(res.body);
          Opt.Tex.renderElement(v.bodyHost);
        }
      }
    }
    return v;
  }

  function routeFromHash() {
    const raw = (g.location.hash || '').replace(/^#\/?/, '').trim();
    return ROUTES.includes(raw) ? raw : 'inicio';
  }

  function render(route) {
    if (!ROUTES.includes(route)) route = 'inicio';
    if (current && views[current]) {
      views[current].el.classList.remove('is-on');
      views[current].closeMenu();
    }
    const v = ensureBuilt(route);
    v.el.classList.add('is-on');
    current = route;
    if (v.bodyHost) v.bodyHost.scrollTop = 0;
  }

  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const idx = ROUTES.indexOf(current || 'inicio');
    if (e.key === 'ArrowRight' && idx < ROUTES.length - 1) go(ROUTES[idx + 1]);
    if (e.key === 'ArrowLeft' && idx > 0) go(ROUTES[idx - 1]);
  });

  Opt.App = {
    init() {
      const app = document.getElementById('app');
      app.appendChild(book);
      g.addEventListener('hashchange', () => render(routeFromHash()));
      render(routeFromHash());
    },
    go
  };
})(window);
