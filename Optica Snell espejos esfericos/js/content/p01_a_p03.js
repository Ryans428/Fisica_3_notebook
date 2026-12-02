/* js/content/p01_a_p03.js — Hojas 1 a 3: Identificación, Mapa Mental SVG y Línea de Tiempo */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h } = Opt.util;
  const P = Opt.Pages, B = P.builders, C = P.CONFIG;

  /* ── Hoja 1: Identificación y guía de uso ─────────────────────────────────── */
  B.identificacion = () => {
    const body = h('div', { class: 'prose' });
    body.append(
      h('dl', { class: 'idcard' },
        h('span', { class: 'utp' }, 'UTP'),
        h('div', {}, h('dt', {}, 'Asignatura e Institución'), h('dd', {}, `${C.curso} · ${C.universidad}`)),
        h('div', {}, h('dt', {}, 'Unidad Temática'), h('dd', {}, 'Óptica Geométrica: Ley de Snell y Espejos Esféricos')),
        h('div', {}, h('dt', {}, C.rol), h('dd', {}, P.autoresTexto()))
      ),
      h('h3', {}, 'Propósito del Cuaderno Virtual'),
      h('p', { html: 'Este cuaderno interactivo reúne el estudio riguroso de la <strong>refracción de la luz (Ley de Snell-Descartes)</strong>, la <strong>reflexión interna total</strong> y la <strong>formación de imágenes en espejos esféricos cóncavos y convexos</strong>. Cada sección combina teoría formal, deducciones paso a paso, ilustraciones y laboratorios HTML5 en tiempo real.' }),
      P.box('idea', 'Objetivos de aprendizaje', `
        <ol>
          <li>Aplicar la relación $n = c/v$ y la Ley de Snell $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ en interfaces planas, prismas y fibras ópticas.</li>
          <li>Determinar el ángulo crítico $\\theta_c = \\arcsin(n_2/n_1)$ y explicar las condiciones de la reflexión interna total.</li>
          <li>Trazar los cuatro rayos principales en espejos cóncavos y convexos bajo la aproximación paraxial ($f = R/2$).</li>
          <li>Resolver cuantitativamente la ecuación de los espejos $\\frac{1}{s} + \\frac{1}{s'} = \\frac{1}{f}$ y el aumento lateral $m = -s'/s$ respetando la convención de signos.</li>
        </ol>`),
      h('h3', {}, 'Código de color pedagógico'),
      h('div', { class: 'grid-2' },
        P.box('def', 'Azul — Definiciones y Datos', '<p>Conceptos fundamentales en teoría y <strong>datos conocidos</strong> en los ejercicios resueltos.</p>'),
        P.box('formula', 'Violeta — Ecuaciones y Leyes', '<p>Expresiones matemáticas clave renderizadas con tipografía vectorial KaTeX.</p>'),
        P.box('ojo', 'Naranja — Precaución y Solución', '<p>Errores frecuentes de signos/ángulos y <strong>procedimiento numérico</strong> en ejercicios.</p>'),
        P.box('idea', 'Verde — Ideas Clave y Verificación', '<p>Conclusiones físicas, límites asintóticos y <strong>comprobación</strong> de resultados.</p>')
      ),
      h('h3', {}, 'Convención de uso y navegación'),
      h('p', { html: 'Puedes navegar con los botones <b>Anterior</b> y <b>Siguiente</b> del pie de página, con las flechas del teclado (<kbd>←</kbd> <kbd>→</kbd>), o saltando directamente desde el botón <b>Hojas</b> en el encabezado. El botón de sol/luna alterna entre modo claro y oscuro.' })
    );
    return { body };
  };

  /* ── Hoja 2: Mapa mental conceptual ───────────────────────────────────────── */
  function buildMindMap() {
    const S = P.svg, W = 960, H = 560, cx = 480, cy = 280;
    const svg = S('svg', {
      class: 'mm', viewBox: `0 0 ${W} ${H}`,
      role: 'group', 'aria-label': 'Mapa mental interactivo de Óptica Geométrica'
    });

    const nodes = [
      { r: 'reflexion', x: 24, y: 36, t: 'Reflexión y n', l: ['n = c / v · Ley θᵢ = θᵣ', 'Rayos y frentes de onda'] },
      { r: 'snell', x: 24, y: 170, t: 'Ley de Snell', l: ['n₁ sen θ₁ = n₂ sen θ₂', 'Principio de Fermat'] },
      { r: 'reflexion-total', x: 24, y: 304, t: 'Reflexión Total', l: ['θc = arcsen(n₂/n₁)', 'Fibras ópticas y prismas'] },
      { r: 'sim-snell', x: 24, y: 438, t: 'Lab. de Snell', l: ['Simulador interfaz, prisma', 'y fibra óptica 2D'] },

      { r: 'espejos-elementos', x: 696, y: 36, t: 'Espejos: Geometría', l: ['Cóncavo / Convexo', 'V, C, F y f = R / 2'] },
      { r: 'trazado-rayos', x: 696, y: 170, t: 'Trazado de Rayos', l: ['4 rayos principales', 'Imagen real vs. virtual'] },
      { r: 'ecuacion-espejos', x: 696, y: 304, t: 'Ecuación de Espejos', l: ['1/s + 1/s\' = 1/f', 'm = -s\'/s y aberración'] },
      { r: 'sim-espejos', x: 696, y: 438, t: 'Lab. de Espejos', l: ['Arrastra el objeto (s, y)', 'y evalúa los 5 casos'] },

      { r: 'historia', x: 360, y: 16, t: 'Historia (984–2021)', l: ['Ibn Sahl, Alhacén, Snell,', 'Descartes, Fermat, Newton'], w: 240, h: 74 },
      { r: 'ejercicios', x: 360, y: 468, t: 'Práctica y Quiz', l: ['Ejercicios paso a paso,', 'autoevaluación y glosario'], w: 240, h: 74 }
    ];

    const RX = 132, RY = 56;
    nodes.forEach((n) => {
      const m = P.by(n.r);
      const w = n.w || 240, hh = n.h || 82;
      const nx = n.x + w / 2, ny = n.y + hh / 2;
      const dx = (nx - cx) / RX, dy = (ny - cy) / RY;
      const nr = Math.hypot(dx, dy) || 1;
      const px = cx + (RX * dx) / nr, py = cy + (RY * dy) / nr;

      const vx = cx - nx, vy = cy - ny;
      const vl = Math.hypot(vx, vy) || 1;
      const ux = vx / vl, uy = vy / vl;
      const tt = Math.min(Math.abs(ux) > 1e-6 ? (w / 2) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-6 ? (hh / 2) / Math.abs(uy) : 1e9);
      const ex = nx + ux * tt, ey = ny + uy * tt;
      const vert = Math.abs(nx - cx) < 90, k = 0.5;
      const d = vert
        ? `M${px} ${py} C${px} ${py + (ey - py) * k} ${ex} ${ey - (ey - py) * k} ${ex} ${ey}`
        : `M${px} ${py} C${px + (ex - px) * k} ${py} ${ex - (ex - px) * k} ${ey} ${ex} ${ey}`;
      svg.appendChild(S('path', { class: 'lk', d, stroke: m.color }));
    });

    svg.appendChild(S('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': 4 }));
    svg.appendChild(S('text', { x: cx, y: cy - 6, 'text-anchor': 'middle', fill: '#fff', 'font-size': 23, 'font-weight': 800 }, 'Óptica'));
    svg.appendChild(S('text', { x: cx, y: cy + 22, 'text-anchor': 'middle', fill: '#fbbf24', 'font-size': 20, 'font-weight': 800 }, 'Snell y Espejos'));

    nodes.forEach((n) => {
      const m = P.by(n.r);
      const w = n.w || 240, hh = n.h || 82;
      const a = S('a', { href: `#${n.r}`, class: 'nd', 'aria-label': `${m.n}. ${n.t}` },
        S('rect', { x: n.x, y: n.y, width: w, height: hh, rx: 15, fill: m.color, stroke: 'rgba(255,255,255,.55)' }),
        S('text', { x: n.x + w / 2, y: n.y + 27, 'text-anchor': 'middle', 'font-size': 16 }, `${m.n}. ${n.t}`),
        n.l.map((line, i) => S('text', { x: n.x + w / 2, y: n.y + 49 + i * 16, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 500, opacity: 0.94 }, line))
      );
      svg.appendChild(a);
    });

    return h('div', { class: 'mm-wrap' }, svg);
  }

  B.mapa = () => {
    const body = h('div', { class: 'prose' });
    body.append(
      h('p', { html: 'El siguiente <strong>mapa mental interactivo</strong> conecta los dos grandes bloques de la unidad: a la izquierda, la propagación y refracción de rayos (<b>Ley de Snell</b>); a la derecha, la reflexión en superficies curvas (<b>Espejos Esféricos</b>). Haz clic en cualquier nodo para saltar directamente a su hoja.' }),
      buildMindMap(),
      P.box('nota', 'Ruta recomendada de estudio', '<p>Comienza por las hojas <b>4 a 6</b> para dominar la refracción y luego experimenta en el <b>Simulador de Snell (hoja 7)</b>. Continúa con las hojas <b>8 a 10</b> sobre espejos esféricos y valida cada caso en el <b>Simulador de Espejos (hoja 11)</b> antes de pasar a los ejercicios y la autoevaluación.</p>')
    );
    return { body };
  };

  /* ── Hoja 3: Línea de tiempo histórica ────────────────────────────────────── */
  const HITOS = [
    { era: 'antigua', anio: '~300 a. C.', titulo: 'Euclides — Catóptrica', color: '#0e7490',
      desc: 'En su tratado geométrico sobre espejos, formula la igualdad entre el ángulo de incidencia y el de reflexión ($\\theta_i = \\theta_r$) y estudia la convergencia aproximada en espejos cóncavos.' },
    { era: 'antigua', anio: '~150 d. C.', titulo: 'Claudio Ptolomeo — Tablas de refracción', color: '#1d4ed8',
      desc: 'En su <i>Óptica</i>, mide sistemáticamente ángulos de incidencia y refracción entre aire, agua y vidrio. Aunque propuso una relación cuadrática aproximada, abrió la vía experimental.' },
    { era: 'antigua', anio: '984', titulo: 'Ibn Sahl — Ley geométrica de la refracción', color: '#7c3aed',
      desc: 'En su manuscrito <i>Sobre los espejos e instrumentos ardientes</i>, el matemático de Bagdad utiliza una razón constante equivalente a $n_1/n_2 = \\sin\\theta_2/\\sin\\theta_1$ para diseñar lentes anaclásticas (Rashed, 1990).' },
    { era: 'antigua', anio: '1021', titulo: 'Ibn al-Haytham (Alhacén) — Kitab al-Manazir', color: '#b45309',
      desc: 'Demuestra experimentalmente que la visión ocurre por rayos que entran al ojo, estudia la cámara oscura y analiza rigurosamente la reflexión en espejos esféricos, cilíndricos y parabólicos.' },
    { era: 'revolucion', anio: '1621', titulo: 'Willebrord Snellius — Ley de los senos', color: '#2563eb',
      desc: 'Descubre de forma empírica y geométrica en Leiden la proporcionalidad exacta entre los senos de los ángulos de incidencia y refracción. Su manuscrito quedó inédito en vida.' },
    { era: 'revolucion', anio: '1637', titulo: 'René Descartes — La Dioptrique', color: '#db2777',
      desc: 'Publica por primera vez en forma impresa la ley de la refracción en términos de senos dentro del anexo <i>La Dioptrique</i> del <i>Discurso del método</i>, aplicando el modelo a lentes y el ojo humano.' },
    { era: 'revolucion', anio: '1662', titulo: 'Pierre de Fermat — Principio del tiempo mínimo', color: '#15803d',
      desc: 'Deduce teóricamente la Ley de Snell demostrando que la luz sigue la trayectoria que minimiza el tiempo total de viaje entre dos puntos, exigiendo que la luz viaje más lento en medios más densos.' },
    { era: 'revolucion', anio: '1678–1690', titulo: 'Christiaan Huygens — Traité de la lumière', color: '#0f766e',
      desc: 'Propone el principio de frentes de onda y ondas secundarias, explicando simultáneamente reflexión, refracción ($v_2/v_1 = \\sin\\theta_2/\\sin\\theta_1$) y birrefringencia.' },
    { era: 'revolucion', anio: '1704', titulo: 'Isaac Newton — Opticks', color: '#c2410c',
      desc: 'Demuestra con prismas que la luz blanca se descompone en colores de distinto índice de refracción (dispersión) y perfecciona el telescopio reflector con espejo cóncavo para evitar la aberración cromática.' },
    { era: 'moderna', anio: '1966', titulo: 'Charles K. Kao y George Hockham — Fibra óptica', color: '#4f46e5',
      desc: 'Demuestran que la reflexión interna total en fibras de sílice ultrapura permite transmitir información óptica a largas distancias con baja atenuación (Premio Nobel de Física 2009).' },
    { era: 'moderna', anio: '2021', titulo: 'Telescopio Espacial James Webb (JWST)', color: '#0369a1',
      desc: 'Culmina la óptica reflectora moderna mediante un espejo primario cóncavo segmentado de berilio recubierto en oro de 6,5 m de diámetro para observar el infrarrojo lejano.' }
  ];

  B.historia = () => {
    const body = h('div', { class: 'prose' });
    const listEl = h('div', { class: 'tl-list' });
    let activeEra = 'todas';

    const eras = [
      ['todas', 'Todos los hitos'],
      ['antigua', 'Antigüedad y Edad Media'],
      ['revolucion', 'Revolución Óptica (s. XVII–XVIII)'],
      ['moderna', 'Óptica Moderna (s. XX–XXI)']
    ];

    function renderList() {
      listEl.innerHTML = '';
      HITOS.filter((x) => activeEra === 'todas' || x.era === activeEra).forEach((x) => {
        listEl.appendChild(
          h('article', { class: 'tl-item', style: `--tc:${x.color}` },
            h('div', { class: 'tl-head' },
              h('span', { class: 'tl-year' }, x.anio),
              h('span', { class: 'tl-title' }, x.titulo),
              h('span', { class: 'tl-tag' }, x.era === 'antigua' ? 'Génesis' : x.era === 'revolucion' ? 'Consolidación' : 'Tecnología')
            ),
            h('p', { class: 'tl-desc', html: x.desc })
          )
        );
      });
      Opt.Tex.renderElement(listEl);
    }

    const filterRow = h('div', { class: 'tl-filters' },
      eras.map(([id, lbl]) => {
        const b = h('button', {
          type: 'button',
          class: 'pbtn' + (id === 'todas' ? ' is-on' : ''),
          onclick: () => {
            activeEra = id;
            filterRow.querySelectorAll('button').forEach((btn) => btn.classList.remove('is-on'));
            b.classList.add('is-on');
            renderList();
          }
        }, lbl);
        return b;
      })
    );

    renderList();
    body.append(
      h('p', { html: 'La comprensión matemática de cómo se desvía la luz al cruzar una frontera o reflejarse en una superficie curva tomó más de dos milenios. Filtra por época para explorar la evolución histórica:' }),
      filterRow,
      listEl
    );
    return { body };
  };
})(window);
