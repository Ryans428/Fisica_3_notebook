/* js/content/p08_a_p11.js — Hojas 8 a 11: Geometría de espejos esféricos, trazado de rayos, ecuación y simulador */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h } = Opt.util;
  const P = Opt.Pages, B = P.builders;

  /* ── Hoja 8: Geometría de los espejos esféricos ───────────────────────────── */
  B['espejos-elementos'] = () => {
    const S = P.svg;
    const svgGeom = S('svg', { viewBox: '0 0 680 260', role: 'img', 'aria-label': 'Elementos geométricos de un espejo cóncavo y demostración de f = R/2' },
      S('rect', { x: 0, y: 0, width: 680, height: 260, fill: '#0f172a' }),
      S('line', { x1: 30, y1: 150, x2: 640, y2: 150, stroke: '#64748b', 'stroke-width': 1.8 }),
      // Espejo cóncavo con centro C=(210,150), R=300 => vértice V=(510,150)
      S('path', { d: 'M 475 30 A 300 300 0 0 1 475 270', fill: 'none', stroke: '#93c5fd', 'stroke-width': 5 }),
      // Rayo paralelo incidente a y=72 -> golpea espejo aprox en x=500, y=72
      S('line', { x1: 60, y1: 72, x2: 500, y2: 72, stroke: '#fbbf24', 'stroke-width': 3 }),
      // Normal radial desde C=(210,150) hasta (500,72)
      S('line', { x1: 210, y1: 150, x2: 500, y2: 72, stroke: '#94a3b8', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }),
      // Rayo reflejado pasa por F=(360,150)
      S('line', { x1: 500, y1: 72, x2: 270, y2: 196, stroke: '#22d3ee', 'stroke-width': 3 }),
      // Puntos C, F, V
      S('circle', { cx: 210, cy: 150, r: 5, fill: '#fbbf24' }),
      S('circle', { cx: 360, cy: 150, r: 5, fill: '#22d3ee' }),
      S('circle', { cx: 510, cy: 150, r: 5, fill: '#f8fafc' }),
      S('text', { x: 210, y: 174, 'text-anchor': 'middle', fill: '#fbbf24', 'font-size': 13, 'font-weight': 800 }, 'C (Centro)'),
      S('text', { x: 360, y: 174, 'text-anchor': 'middle', fill: '#22d3ee', 'font-size': 13, 'font-weight': 800 }, 'F (Foco)'),
      S('text', { x: 525, y: 174, 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 13, 'font-weight': 800 }, 'V (Vértice)'),
      S('text', { x: 140, y: 60, fill: '#fbbf24', 'font-size': 12.5, 'font-weight': 700 }, 'Rayo paralelo (θᵢ)'),
      S('text', { x: 315, y: 105, fill: '#cbd5e1', 'font-size': 12 }, 'Radio R (normal)'),
      S('text', { x: 360, y: 235, 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': 12 }, 'Triángulo C–P–F isósceles: para θ pequeño (paraxial), CF ≈ FV = R/2')
    );

    const body = h('div', { class: 'prose' });
    body.append(
      P.box('def', 'Espejos Esféricos: Cóncavo y Convexo', `
        <ul>
          <li><strong>Espejo cóncavo (convergente):</strong> Su superficie reflectante es la cara <em>interna</em> del casquete esférico. Concentra los rayos paralelos al eje óptico en un foco real ($f > 0$).</li>
          <li><strong>Espejo convexo (divergente):</strong> Su superficie reflectante es la cara <em>externa</em> del casquete. Dispersa los rayos paralelos de modo que parecen provenir de un foco virtual detrás del espejo ($f < 0$).</li>
        </ul>`),
      h('div', { class: 'grid-2' },
        P.box('nota', 'Elementos geométricos clave', `
          <ul>
            <li><strong>Vértice ($V$):</strong> Polo geométrico donde el eje óptico corta al espejo.</li>
            <li><strong>Centro de curvatura ($C$):</strong> Centro de la esfera de radio $R$. Toda recta que pasa por $C$ es normal al espejo.</li>
            <li><strong>Foco ($F$):</strong> Punto de convergencia (real o virtual) de rayos paralelos paraxiales.</li>
          </ul>`),
        P.eqCard('Distancia focal paraxial', 'f = \\frac{R}{2}', 'Válida cuando los rayos forman ángulos pequeños con el eje óptico (<strong>aproximación paraxial</strong>: $\\cos\\theta \\approx 1$).')
      ),
      P.figSvg(svgGeom, '<strong>Figura 3:</strong> Demostración geométrica de $f = R/2$. Por alternos internos y ley de reflexión, $\\widehat{PCF} = \\widehat{CPF} = \\theta$, luego $\\triangle CFP$ es isósceles ($CF = FP$). En el límite paraxial ($P \\to V$), $FP \\approx FV = f$ y $R = CF + FV \\approx 2f$.'),
      P.figImg('imagenes/ilustracion_espejos.jpg', 'Ilustración de espejo esférico cóncavo y espejo astronómico concentrando rayos paralelos en el foco', '<strong>Figura 4:</strong> Convergencia de haces paralelos en un espejo esférico cóncavo (izquierda) y aplicación en reflector astronómico (derecha).')
    );
    return { body };
  };

  /* ── Hoja 9: Trazado de rayos y formación de imágenes ─────────────────────── */
  B['trazado-rayos'] = () => {
    const body = h('div', { class: 'prose' });
    body.append(
      P.box('def', 'Los 4 Rayos Principales para localizar una imagen', `
        <ol>
          <li><strong>Rayo Paralelo:</strong> Incide paralelo al eje óptico $\\to$ se refleja pasando por el foco $F$ (o su prolongación sale de $F$ en el convexo).</li>
          <li><strong>Rayo Focal:</strong> Incide pasando por (o apuntando hacia) $F$ $\\to$ se refleja paralelo al eje óptico.</li>
          <li><strong>Rayo Radial (o Central):</strong> Pasa por (o apunta hacia) el centro de curvatura $C$ $\\to$ incide perpendicularmente ($\\theta_i = 0^\\circ$) y regresa sobre sí mismo.</li>
          <li><strong>Rayo al Vértice:</strong> Incide en $V$ con ángulo $\\theta_i$ respecto al eje $\\to$ se refleja simétricamente con $\\theta_r = \\theta_i$.</li>
        </ol>`),
      h('h3', {}, 'Resumen completo de casos de formación de imágenes'),
      h('div', { class: 'tbl-wrap' },
        h('table', { class: 'sci-table' },
          h('thead', {}, h('tr', {}, h('th', {}, 'Tipo de espejo'), h('th', {}, 'Posición del objeto ($s$)'), h('th', {}, 'Posición imagen ($s\'$)'), h('th', {}, 'Naturaleza'), h('th', {}, 'Orientación y tamaño'))),
          h('tbody', {}, [
            ['Cóncavo ($f > 0$)', '$s > R$ (más allá de $C$)', '$f < s\' < R$', 'Real', 'Invertida, menor ($|m| < 1$)'],
            ['Cóncavo ($f > 0$)', '$s = R$ (en $C$)', '$s\' = R$', 'Real', 'Invertida, igual tamaño ($m = -1$)'],
            ['Cóncavo ($f > 0$)', '$f < s < R$ (entre $F$ y $C$)', '$s\' > R$', 'Real', 'Invertida, aumentada ($|m| > 1$)'],
            ['Cóncavo ($f > 0$)', '$s = f$ (en el foco)', '$s\' \\to \\infty$', 'No se forma', 'Rayos reflejados paralelos (faros)'],
            ['Cóncavo ($f > 0$)', '$0 < s < f$ (frente al foco)', '$s\' < 0$ (detrás)', 'Virtual', 'Derecha, aumentada ($m > +1$, espejo cosmético)'],
            ['Convexo ($f < 0$)', 'Cualquier $s > 0$', '$-|f| < s\' < 0$', 'Virtual', 'Siempre derecha, reducida ($0 < m < 1$, retrovisores)']
          ].map((r) => h('tr', {}, r.map((c) => h('td', { html: c })))))
        )
      ),
      P.box('idea', 'Regla mnemotécnica rápida', '<p>Toda imagen <strong>real</strong> en un único espejo esférico es <strong>invertida</strong> ($s\' > 0, m < 0$) y puede proyectarse sobre una pantalla. Toda imagen <strong>virtual</strong> en un espejo único es <strong>derecha</strong> ($s\' < 0, m > 0$) y parece estar detrás del espejo.</p>')
    );
    return { body };
  };

  /* ── Hoja 10: Ecuación de los espejos y aumento lateral ───────────────────── */
  B['ecuacion-espejos'] = () => {
    const body = h('div', { class: 'prose' });
    body.append(
      h('h3', {}, 'Deducción de la ecuación de Descartes (o de los espejos)'),
      h('p', { html: 'Consideremos un objeto de altura $y$ a distancia $s$ del vértice $V$ de un espejo cóncavo que forma una imagen real de altura $y\'$ (invertida, tomada negativa en valor algebraico) a distancia $s\'$. Por semejanza de triángulos del rayo al vértice ($\\theta_i = \\theta_r$) y del rayo radial por $C$:' }),
      P.eqCard('Semejanza geométrica', '\\frac{-y\'}{y} = \\frac{s\'}{s} \\qquad \\text{y} \\qquad \\frac{-y\'}{y} = \\frac{R - s\'}{s - R}', 'Igualando ambas razones: $\\frac{s\'}{s} = \\frac{R - s\'}{s - R} \\implies s\'(s - R) = s(R - s\') \\implies 2ss\' = R(s + s\')$. Dividiendo por $ss\'R$ y usando $f = R/2$:'),
      h('div', { class: 'grid-2' },
        P.eqCard('Ecuación de los espejos esféricos', '\\frac{1}{s} + \\frac{1}{s\'} = \\frac{1}{f} = \\frac{2}{R}', 'Forma despejada directa: $s\' = \\frac{s\\,f}{s - f}$.'),
        P.eqCard('Aumento (magnificación) lateral', 'm = \\frac{y\'}{y} = -\\frac{s\'}{s}', '$m > 0$: imagen derecha. $m < 0$: imagen invertida.')
      ),
      h('h3', {}, 'Convención de signos estándar (Sears-Zemansky / Serway)'),
      h('div', { class: 'tbl-wrap' },
        h('table', { class: 'sci-table' },
          h('thead', {}, h('tr', {}, h('th', {}, 'Magnitud'), h('th', {}, 'Signo Positivo ($+$)'), h('th', {}, 'Signo Negativo ($-$)'))),
          h('tbody', {}, [
            ['Distancia objeto $s$', 'Objeto real (delante del espejo)', 'Objeto virtual (detrás, en sistemas compuestos)'],
            ['Distancia imagen $s\'$', 'Imagen real (delante del espejo, lado reflejado)', 'Imagen virtual (detrás del espejo)'],
            ['Radio $R$ y focal $f$', 'Espejo cóncavo (centro $C$ y foco $F$ delante)', 'Espejo convexo ($C$ y $F$ detrás del espejo)'],
            ['Altura imagen $y\'$ y aumento $m$', 'Imagen derecha respecto al objeto', 'Imagen invertida respecto al objeto']
          ].map((r) => h('tr', {}, r.map((c) => h('td', { html: c })))))
        )
      ),
      P.box('ojo', 'Aberración esférica y solución parabólica', '<p>Cuando los rayos paralelos inciden lejos del eje óptico (rayos marginales), ya no cruzan exactamente por $F = R/2$, sino más cerca del vértice $V$, generando una envolvente luminosa borrosa llamada <strong>cáustica</strong>. En el simulador de la hoja siguiente puedes activar el modo <em>Aberración esférica</em> para observarlo directamente.</p>')
    );
    return { body };
  };

  /* ── Hoja 11: Simulador Interactivo de Espejos Esféricos ──────────────────── */
  B['sim-espejos'] = () => {
    const body = h('div', { class: 'prose' });
    const simHost = h('div', {});
    body.append(
      h('p', { html: 'Arrastra la flecha rosa (el objeto) horizontal y verticalmente sobre el eje óptico, alterna entre <strong>Espejo Cóncavo</strong> y <strong>Espejo Convexo</strong>, prueba los 5 casos clásicos con un clic o activa el modo <strong>Aberración esférica</strong> para comparar rayos exactos contra la aproximación paraxial.' }),
      simHost
    );
    Opt.mountMirrorSim(simHost);
    return { body };
  };
})(window);
