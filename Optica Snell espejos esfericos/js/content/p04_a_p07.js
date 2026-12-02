/* js/content/p04_a_p07.js — Hojas 4 a 7: Reflexión, Ley de Snell, Reflexión Total y Simulador de Snell */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h } = Opt.util;
  const P = Opt.Pages, B = P.builders;

  /* ── Hoja 4: Naturaleza de la luz y reflexión ─────────────────────────────── */
  B.reflexion = () => {
    const S = P.svg;
    const svgRefl = S('svg', { viewBox: '0 0 640 240', role: 'img', 'aria-label': 'Diagrama de la ley de reflexión con rayo incidente, normal y rayo reflejado' },
      S('rect', { x: 0, y: 0, width: 640, height: 240, fill: '#0f172a' }),
      S('rect', { x: 40, y: 185, width: 560, height: 18, fill: '#334155' }),
      S('line', { x1: 40, y1: 185, x2: 600, y2: 185, stroke: '#93c5fd', 'stroke-width': 3 }),
      S('line', { x1: 320, y1: 30, x2: 320, y2: 185, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
      S('line', { x1: 130, y1: 40, x2: 320, y2: 185, stroke: '#f43f5e', 'stroke-width': 3.5 }),
      S('line', { x1: 320, y1: 185, x2: 510, y2: 40, stroke: '#22d3ee', 'stroke-width': 3.5 }),
      S('path', { d: 'M 272 148 A 60 60 0 0 1 320 125', fill: 'none', stroke: '#fda4af', 'stroke-width': 2.2 }),
      S('path', { d: 'M 320 125 A 60 60 0 0 1 368 148', fill: 'none', stroke: '#67e8f9', 'stroke-width': 2.2 }),
      S('text', { x: 328, y: 42, fill: '#cbd5e1', 'font-size': 13, 'font-weight': 700 }, 'Normal (N)'),
      S('text', { x: 135, y: 78, fill: '#fda4af', 'font-size': 13, 'font-weight': 700 }, 'Rayo incidente'),
      S('text', { x: 432, y: 78, fill: '#67e8f9', 'font-size': 13, 'font-weight': 700 }, 'Rayo reflejado'),
      S('text', { x: 282, y: 118, fill: '#fda4af', 'font-size': 14, 'font-weight': 800 }, 'θᵢ'),
      S('text', { x: 345, y: 118, fill: '#67e8f9', 'font-size': 14, 'font-weight': 800 }, 'θᵣ'),
      S('text', { x: 320, y: 222, 'text-anchor': 'middle', fill: '#cbd5e1', 'font-size': 12.5 }, 'Superficie reflectante (θᵢ = θᵣ, todos en el mismo plano)')
    );

    const body = h('div', { class: 'prose' });
    body.append(
      P.box('def', 'Aproximación de Óptica Geométrica (Modelo de Rayos)', '<p>Cuando la longitud de onda de la luz ($\\lambda \\approx 400\\text{–}700\\text{ nm}$) es mucho menor que las dimensiones de los obstáculos, espejos o lentes, los efectos de difracción son despreciables y la luz se modela como <strong>rayos</strong>: líneas rectas perpendiculares a los frentes de onda que indican la dirección del flujo de energía.</p>'),
      h('div', { class: 'grid-2' },
        P.eqCard('Índice de refracción absoluto', 'n = \\frac{c}{v} \\ge 1', 'Donde $c = 2{,}99792\\times 10^8\\text{ m/s}$ es la rapidez en el vacío y $v$ la rapidez de fase en el medio.'),
        P.eqCard('Invariancia de la frecuencia', 'f = \\frac{v}{\\lambda} = \\frac{c}{\\lambda_0} \\implies \\lambda = \\frac{\\lambda_0}{n}', 'Al cambiar de medio, la frecuencia $f$ permanece constante, mientras $v$ y $\\lambda$ disminuyen por un factor $n$.')
      ),
      h('h3', {}, 'Leyes de la reflexión'),
      P.figSvg(svgRefl, '<strong>Figura 1:</strong> Geometría de la reflexión especular. Tanto el ángulo incidente $\\theta_i$ como el reflejado $\\theta_r$ se miden siempre respecto a la <em>normal</em> a la superficie.'),
      P.box('formula', 'Las dos leyes fundamentales de la reflexión', `
        <ol>
          <li><strong>Coplanaridad:</strong> El rayo incidente, la normal en el punto de incidencia y el rayo reflejado pertenecen al mismo plano (plano de incidencia).</li>
          <li><strong>Igualdad angular:</strong> El ángulo de reflexión es exactamente igual al ángulo de incidencia: $$\\theta_r = \\theta_i$$</li>
        </ol>`),
      h('h3', {}, 'Índices de refracción típicos (luz amarilla de sodio, $\\lambda_0 = 589\\text{ nm}$)'),
      h('div', { class: 'tbl-wrap' },
        h('table', { class: 'sci-table' },
          h('thead', {}, h('tr', {}, h('th', {}, 'Medio material'), h('th', {}, 'Índice $n$'), h('th', {}, 'Rapidez $v$ ($10^8\\text{ m/s}$)'), h('th', {}, 'Uso o fenómeno típico'))),
          h('tbody', {}, [
            ['Vacío', '1,0000', '2,998', 'Referencia exacta ($n \\equiv 1$)'],
            ['Aire (1 atm, 20 °C)', '1,0003', '2,997', 'Se aproxima a $1{,}00$ en problemas estándar'],
            ['Agua (20 °C)', '1,333', '2,249', 'Refracción acuática y arcoíris'],
            ['Etanol', '1,361', '2,203', 'Disolvente óptico'],
            ['Vidrio Crown', '1,520', '1,972', 'Lentes y prismas comunes'],
            ['Vidrio Flint denso', '1,650', '1,817', 'Alta dispersión cromática'],
            ['Diamante', '2,417', '1,240', 'Ángulo crítico muy pequeño ($\\theta_c \\approx 24{,}4^\\circ$)']
          ].map((row) => h('tr', {}, row.map((c) => h('td', { html: c })))))
        )
      )
    );
    return { body };
  };

  /* ── Hoja 5: Refracción y Ley de Snell ────────────────────────────────────── */
  B.snell = () => {
    const body = h('div', { class: 'prose' });
    const fermatHost = h('div', {});
    const aparenteHost = h('div', {});

    body.append(
      P.box('def', 'Refracción de la luz', '<p>Es el cambio en la dirección de propagación de un rayo cuando cruza oblicuamente la frontera entre dos medios transparentes con distinto índice de refracción ($n_1 \\neq n_2$), originado por el cambio en su velocidad de fase ($v = c/n$).</p>'),
      P.eqCard('Ley de Snell-Descartes', 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2', 'Si $n_2 > n_1$ (medio ópticamente más denso), el rayo se <strong>acerca</strong> a la normal ($\\theta_2 < \\theta_1$). Si $n_2 < n_1$, el rayo se <strong>aleja</strong> de la normal ($\\theta_2 > \\theta_1$).'),
      h('h3', {}, 'Deducción mediante el Principio de Fermat'),
      h('p', { html: 'El Principio de Fermat establece que el camino real que sigue la luz entre dos puntos $A(0, y_1)$ en el medio $n_1$ y $B(L, -y_2)$ en el medio $n_2$ hace estacionario (mínimo) el tiempo de recorrido:' }),
      P.eqCard('Optimización del camino óptico', 't(x) = \\frac{\\sqrt{x^2 + y_1^2}}{v_1} + \\frac{\\sqrt{(L-x)^2 + y_2^2}}{v_2} \\quad\\Longrightarrow\\quad \\frac{dt}{dx} = \\frac{x}{v_1\\sqrt{x^2+y_1^2}} - \\frac{L-x}{v_2\\sqrt{(L-x)^2+y_2^2}} = 0', 'Dado que $\\sin\\theta_1 = \\frac{x}{\\sqrt{x^2+y_1^2}}$, $\\sin\\theta_2 = \\frac{L-x}{\\sqrt{(L-x)^2+y_2^2}}$ y $v_i = c/n_i$, multiplicar por $c$ produce exactamente $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$.'),
      fermatHost,
      h('h3', {}, 'Profundidad aparente'),
      h('p', { html: 'Al mirar casi verticalmente un objeto sumergido a una profundidad real $d$ en un medio $n_1$ desde un medio $n_2$ (por ejemplo aire, $n_2 \\approx 1$), los rayos se alejan de la normal al salir y parecen provenir de una imagen virtual más cercana a la superficie:' }),
      P.eqCard('Profundidad aparente (ángulos pequeños)', 'd\' = d \\left(\\frac{n_2}{n_1}\\right)', 'Para un pez en agua ($n_1 = 1{,}333$) visto desde el aire ($n_2 = 1$), $d\' \\approx 0{,}75\\,d$ (se ve un 25 % más arriba).'),
      aparenteHost
    );

    Opt.mountMiniDemo('fermat', fermatHost);
    Opt.mountMiniDemo('aparente', aparenteHost);
    return { body };
  };

  /* ── Hoja 6: Reflexión interna total y dispersión ─────────────────────────── */
  B['reflexion-total'] = () => {
    const body = h('div', { class: 'prose' });
    body.append(
      P.box('def', 'Reflexión Interna Total (RIT)', '<p>Cuando la luz viaja desde un medio de <strong>mayor índice</strong> hacia uno de <strong>menor índice</strong> ($n_1 > n_2$), al aumentar $\\theta_1$ llega un instante en que el rayo refractado emerge rasante a la interfaz ($\\theta_2 = 90^\\circ$). Para cualquier $\\theta_1 \\ge \\theta_c$, no existe refracción posible y el 100 % de la energía se refleja hacia el medio 1.</p>'),
      h('div', { class: 'grid-2' },
        P.eqCard('Ángulo crítico (o límite)', '\\sin\\theta_c = \\frac{n_2}{n_1} \\implies \\theta_c = \\arcsin\\!\\left(\\frac{n_2}{n_1}\\right)', 'Solo existe cuando $n_1 > n_2$. Ej.: Vidrio crown ($1{,}52$) en aire ($1{,}00$): $\\theta_c \\approx 41{,}1^\\circ$.'),
        P.eqCard('Apertura numérica de fibra óptica', '\\mathrm{NA} = n_0\\sin\\theta_{\\text{máx}} = \\sqrt{n_{\\text{núcleo}}^2 - n_{\\text{rev}}^2}', 'Define el cono máximo de entrada que garantiza reflexión interna total continua a lo largo del núcleo.')
      ),
      P.figImg('imagenes/ilustracion_snell.jpg', 'Ilustración científica de la refracción aire-agua y la reflexión interna total en una fibra óptica', '<strong>Figura 2:</strong> Izquierda: compresión de frentes de onda y quiebre del rayo hacia la normal al entrar al agua ($n_2 > n_1$). Derecha: guiado de pulsos por reflexión interna total dentro de una fibra óptica.'),
      h('h3', {}, 'Dispersión cromática y prismas'),
      P.box('idea', '¿Por qué un prisma separa la luz blanca?', '<p>En los materiales transparentes reales, el índice de refracción depende ligeramente de la longitud de onda ($n = n(\\lambda)$), fenómeno llamado <strong>dispersión</strong>. En el vidrio, $n_{\\text{violeta}} > n_{\\text{rojo}}$, por lo que la luz violeta sufre una desviación mayor que la roja al cruzar un prisma de ángulo apical $A$.</p>'),
      P.eqCard('Desviación en un prisma en aire', '\\delta = \\theta_1 + \\theta_2 - A, \\qquad n_{\\text{prisma}} = \\frac{\\sin\\!\\left(\\frac{A + \\delta_{\\text{mín}}}{2}\\right)}{\\sin\\!\\left(\\frac{A}{2}\\right)}', 'La desviación mínima $\\delta_{\\text{mín}}$ ocurre cuando el rayo cruza el prisma simétricamente ($\\theta_1 = \\theta_2$).')
    );
    return { body };
  };

  /* ── Hoja 7: Simulador Interactivo de Snell ───────────────────────────────── */
  B['sim-snell'] = () => {
    const body = h('div', { class: 'prose' });
    const simHost = h('div', {});
    body.append(
      h('p', { html: 'Explora en vivo los tres experimentos del bloque de refracción: <strong>Interfaz de Snell</strong> (arrastra el emisor rosa directamente sobre el lienzo), <strong>Prisma dispersivo</strong> y <strong>Fibra óptica</strong>. Activa los frentes de onda para visualizar cómo disminuye $\\lambda$ al entrar a un medio más denso.' }),
      simHost
    );
    Opt.mountSnellSim(simHost);
    return { body };
  };
})(window);
