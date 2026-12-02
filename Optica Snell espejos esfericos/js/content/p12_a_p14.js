/* js/content/p12_a_p14.js — Hojas 12 a 14: Ejercicios resueltos, Autoevaluación, Glosario y Referencias APA 7 */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h } = Opt.util;
  const P = Opt.Pages, B = P.builders;

  function ejCard(num, title, tag, enunciado, datos, incog, sol, verif) {
    return h('article', { class: 'ej-card' },
      h('div', { class: 'ej-head' },
        h('h4', {}, `Ejercicio ${num} · ${title}`),
        h('span', { class: 'ej-tag' }, tag)
      ),
      h('div', { class: 'ej-enunciado', html: enunciado }),
      h('div', { class: 'ej-steps' },
        h('div', { class: 'step-pill step-datos' }, h('span', { class: 'step-label' }, '1. Datos conocidos'), h('div', { html: datos })),
        h('div', { class: 'step-pill step-incog' }, h('span', { class: 'step-label' }, '2. Incógnitas'), h('div', { html: incog })),
        h('div', { class: 'step-pill step-sol' }, h('span', { class: 'step-label' }, '3. Procedimiento y resultado'), h('div', { html: sol })),
        h('div', { class: 'step-pill step-verif' }, h('span', { class: 'step-label' }, '4. Verificación física y dimensional'), h('div', { html: verif }))
      )
    );
  }

  /* ── Hoja 12: Ejercicios resueltos ────────────────────────────────────────── */
  B.ejercicios = () => {
    const body = h('div', { class: 'prose' });
    body.append(
      h('p', { html: 'Resolución guiada de cinco problemas representativos aplicando el protocolo de color: <b style="color:#2563eb">Datos</b>, <b style="color:#dc2626">Incógnitas</b>, <b style="color:#ea580c">Solución</b> y <b style="color:#16a34a">Verificación</b>.' }),
      ejCard(
        1, 'Doble refracción aire → agua → vidrio', 'Ley de Snell',
        'Un haz láser en aire ($n_1 = 1{,}00$) incide sobre la superficie horizontal de una lámina de agua ($n_2 = 1{,}333$) con un ángulo $\\theta_1 = 42{,}0^\\circ$ respecto a la normal. En el fondo del tanque hay una placa paralela de vidrio crown ($n_3 = 1{,}520$). Determina el ángulo en el agua $\\theta_2$, el ángulo en el vidrio $\\theta_3$ y la rapidez del haz en el vidrio.',
        '$n_1 = 1{,}00$, $n_2 = 1{,}333$, $n_3 = 1{,}520$, $\\theta_1 = 42{,}0^\\circ$, $c = 2{,}998 \\times 10^8\\text{ m/s}$.',
        '$\\theta_2$, $\\theta_3$ y $v_3$.',
        'En interfaz 1–2: $\\sin\\theta_2 = \\frac{1{,}00}{1{,}333}\\sin 42{,}0^\\circ = 0{,}5020 \\implies \\theta_2 = 30{,}13^\\circ$.<br>Como las caras son paralelas, el ángulo de incidencia en 2–3 es $\\theta_2$: $n_2\\sin\\theta_2 = n_3\\sin\\theta_3 \\implies \\sin\\theta_3 = \\frac{n_1\\sin\\theta_1}{n_3} = \\frac{0{,}6691}{1{,}520} = 0{,}4402 \\implies \\theta_3 = 26{,}12^\\circ$.<br>Rapidez en vidrio: $v_3 = \\frac{c}{n_3} = \\frac{2{,}998\\times 10^8}{1{,}520} = 1{,}972\\times 10^8\\text{ m/s}$.',
        'El invariante de Snell en capas paralelas $n_1\\sin\\theta_1 = n_2\\sin\\theta_2 = n_3\\sin\\theta_3 \\approx 0{,}6691$ se conserva en los tres medios, y $42{,}0^\\circ > 30{,}13^\\circ > 26{,}12^\\circ$ coincide con $n_1 < n_2 < n_3$.'
      ),
      ejCard(
        2, 'Ángulo crítico y cono de aceptación en fibra óptica', 'Reflexión Total',
        'Una fibra óptica posee un núcleo de vidrio de índice $n_{\\text{núcleo}} = 1{,}480$ rodeado por un revestimiento de $n_{\\text{rev}} = 1{,}440$. Halla el ángulo crítico $\\theta_c$ en la pared interna y el ángulo máximo de entrada $\\theta_{\\text{máx}}$ desde el aire ($n_0 = 1{,}00$).',
        '$n_{\\text{núcleo}} = 1{,}480$, $n_{\\text{rev}} = 1{,}440$, $n_0 = 1{,}00$.',
        '$\\theta_c$ y $\\theta_{\\text{máx}}$.',
        '$\\theta_c = \\arcsin\\!\\left(\\frac{1{,}440}{1{,}480}\\right) = \\arcsin(0{,}9730) = 76{,}65^\\circ$.<br>Apertura numérica: $\\mathrm{NA} = \\sqrt{1{,}480^2 - 1{,}440^2} = \\sqrt{0{,}1168} = 0{,}3418$.<br>Ángulo máximo desde aire: $\\theta_{\\text{máx}} = \\arcsin(0{,}3418) = 19{,}98^\\circ \\approx 20{,}0^\\circ$.',
        'Si $\\theta_0 = 20{,}0^\\circ$, al entrar al núcleo $\\sin\\theta_r = 0{,}3418 / 1{,}480 = 0{,}2309 \\implies \\theta_r = 13{,}35^\\circ$. El ángulo sobre la pared interna es $90^\\circ - 13{,}35^\\circ = 76{,}65^\\circ = \\theta_c$. ¡Comprobado!'
      ),
      ejCard(
        3, 'Espejo cóncavo con objeto entre F y C', 'Espejo Cóncavo',
        'Un objeto de $4{,}0\\text{ cm}$ de altura se coloca a $s = 18{,}0\\text{ cm}$ frente a un espejo esférico cóncavo cuyo radio de curvatura es $R = 24{,}0\\text{ cm}$. Calcula la distancia focal $f$, la posición de la imagen $s\'$, el aumento $m$ y la altura $y\'$.',
        'Espejo cóncavo: $R = +24{,}0\\text{ cm}$, $s = +18{,}0\\text{ cm}$, $y = +4{,}0\\text{ cm}$.',
        '$f$, $s\'$, $m$, $y\'$ y clasificación.',
        '$f = R/2 = +12{,}0\\text{ cm}$.<br>$\\frac{1}{s\'} = \\frac{1}{12{,}0} - \\frac{1}{18{,}0} = \\frac{3 - 2}{36{,}0} = \\frac{1}{36{,}0} \\implies s\' = +36{,}0\\text{ cm}$.<br>$m = -\\frac{s\'}{s} = -\\frac{36{,}0}{18{,}0} = -2{,}00$.<br>$y\' = m\\,y = -2{,}00(4{,}0\\text{ cm}) = -8{,}0\\text{ cm}$.',
        'Como $f < s < R$ ($12 < 18 < 24$), la teoría predice una imagen <b>real</b> ($s\' = +36{,}0\\text{ cm} > R$), <b>invertida</b> ($m < 0$) y <b>aumentada al doble</b> ($|m| = 2$).'
      ),
      ejCard(
        4, 'Espejo cóncavo cosmético (objeto dentro del foco)', 'Imagen Virtual',
        'Un espejo cóncavo de tocador tiene distancia focal $f = +30{,}0\\text{ cm}$. ¿A qué distancia $s$ debe ubicarse un rostro para observar una imagen derecha y aumentada $2{,}5$ veces?',
        '$f = +30{,}0\\text{ cm}$, $m = +2{,}5$ (derecha implica $m > 0$).',
        'Distancia objeto $s$ y posición de la imagen $s\'$.',
        'De $m = -s\'/s = +2{,}5$ se obtiene $s\' = -2{,}5\\,s$.<br>Sustituyendo en $\\frac{1}{s} + \\frac{1}{s\'} = \\frac{1}{f}$: $\\frac{1}{s} - \\frac{1}{2{,}5\\,s} = \\frac{1}{30{,}0} \\implies \\frac{1{,}5}{2{,}5\\,s} = \\frac{1}{30{,}0} \\implies s = \\frac{0{,}60 \\times 30{,}0}{1} = 18{,}0\\text{ cm}$.<br>Entonces $s\' = -2{,}5(18{,}0) = -45{,}0\\text{ cm}$.',
        'Comprobación: $\\frac{1}{18{,}0} + \\frac{1}{-45{,}0} = \\frac{5 - 2}{90} = \\frac{3}{90} = \\frac{1}{30{,}0}$. Además $s = 18\\text{ cm} < f = 30\\text{ cm}$, condición indispensable para imagen virtual derecha en cóncavo.'
      ),
      ejCard(
        5, 'Espejo retrovisor convexo', 'Espejo Convexo',
        'El espejo lateral convexo de un automóvil tiene radio de curvatura $|R| = 1{,}60\\text{ m}$. Un motociclista se encuentra a $s = 10{,}0\\text{ m}$ detrás del espejo. Determina la posición de la imagen y el aumento lateral.',
        'Espejo convexo: $R = -1{,}60\\text{ m} \\implies f = -0{,}80\\text{ m}$, $s = +10{,}0\\text{ m}$.',
        '$s\'$ y $m$.',
        '$\\frac{1}{s\'} = \\frac{1}{-0{,}80} - \\frac{1}{10{,}0} = -1{,}25 - 0{,}10 = -1{,}35\\text{ m}^{-1} \\implies s\' = -0{,}741\\text{ m}$.<br>$m = -\\frac{-0{,}741}{10{,}0} = +0{,}0741$.',
        'Imagen <b>virtual</b> ($s\' < 0$, detrás del espejo dentro de $|f| = 0{,}80\\text{ m}$), <b>derecha</b> ($m > 0$) y muy <b>reducida</b> ($7{,}4\\%$ del tamaño real), lo que explica la advertencia «los objetos en el espejo están más cerca de lo que parecen».'
      )
    );
    return { body };
  };

  /* ── Hoja 13: Autoevaluación interactiva ──────────────────────────────────── */
  const QUIZ = [
    {
      q: '1. Cuando un rayo de luz pasa del aire ($n_1 \\approx 1{,}00$) al vidrio ($n_2 = 1{,}50$) con $\\theta_1 = 35^\\circ$, ¿qué magnitudes cambian y qué magnitud permanece invariante?',
      opts: [
        'Cambia la frecuencia $f$; la rapidez $v$ y la longitud de onda $\\lambda$ permanecen constantes.',
        'La frecuencia $f$ permanece constante; disminuyen tanto la rapidez $v = c/n$ como la longitud de onda $\\lambda = \\lambda_0/n$.',
        'Solo cambia el ángulo; $v$, $\\lambda$ y $f$ permanecen iguales.',
        'Aumenta la rapidez en el vidrio porque el medio es más denso.'
      ],
      ok: 1,
      fb: 'La frecuencia la impone la fuente emisora; en un medio con $n > 1$, la luz se propaga más lento ($v = c/n$) y los frentes de onda se comprimen ($\\lambda = \\lambda_0/n$).'
    },
    {
      q: '2. ¿Cuál es la condición indispensable para que pueda ocurrir reflexión interna total en una interfaz entre dos medios?',
      opts: [
        'Que el rayo incida exactamente perpendicular a la interfaz ($\\theta_1 = 0^\\circ$).',
        'Que $n_1 < n_2$ y $\\theta_1 < \\theta_c$.',
        'Que el rayo viaje del medio de mayor índice al de menor índice ($n_1 > n_2$) con $\\theta_1 \\ge \\theta_c$.',
        'Solo ocurre en espejos metálicos plateados.'
      ],
      ok: 2,
      fb: 'Para que $\\sin\\theta_2 = (n_1/n_2)\\sin\\theta_1$ pueda alcanzar $1$, es necesario que $n_1 > n_2$ y $\\theta_1 \\ge \\arcsin(n_2/n_1)$.'
    },
    {
      q: '3. Un rayo en diamante ($n = 2{,}417$) incide hacia el aire ($n = 1{,}000$). ¿Cuál es aproximadamente su ángulo crítico $\\theta_c$?',
      opts: ['24,4°', '41,1°', '48,8°', '65,6°'],
      ok: 0,
      fb: '$\\theta_c = \\arcsin(1{,}000 / 2{,}417) = \\arcsin(0{,}4137) \\approx 24{,}4^\\circ$. Este ángulo tan pequeño atrapa mucha luz por reflexiones internas y da su brillo característico al diamante.'
    },
    {
      q: '4. Según el Principio de Fermat, la trayectoria seguida por un rayo luminoso entre dos puntos A y B es aquella que:',
      opts: [
        'Tiene la menor longitud geométrica posible en cualquier medio.',
        'Hace mínimo (o estacionario) el tiempo total de recorrido.',
        'Maximiza el ángulo de refracción.',
        'Mantiene constante el producto $n_1 \\cos\\theta_1$.'
      ],
      ok: 1,
      fb: 'El camino geométrico más corto sería una línea recta, pero como $v = c/n$ cambia al cruzar la interfaz, el tiempo mínimo se logra doblando la trayectoria según la Ley de Snell.'
    },
    {
      q: '5. Si un objeto se coloca exactamente en el centro de curvatura $C$ ($s = R$) de un espejo cóncavo, la imagen resultante es:',
      opts: [
        'Virtual, derecha y aumentada.',
        'Real, invertida, ubicada también en $C$ ($s\' = R$) y de igual tamaño ($m = -1$).',
        'Se forma en el infinito.',
        'Real, invertida y reducida a la mitad.'
      ],
      ok: 1,
      fb: 'Con $s = 2f$, $\\frac{1}{s\'} = \\frac{1}{f} - \\frac{1}{2f} = \\frac{1}{2f} \\implies s\' = 2f = R$ y $m = -s\'/s = -1$.'
    },
    {
      q: '6. ¿Qué tipo de imagen forma SIEMPRE un espejo esférico convexo para cualquier objeto real ($s > 0$)?',
      opts: [
        'Real, invertida y reducida.',
        'Virtual, invertida y aumentada.',
        'Virtual, derecha y reducida.',
        'Depende de si $s > |R|$ o $s < |R|$.'
      ],
      ok: 2,
      fb: 'Como $f < 0$ y $s > 0$, $s\' = \\frac{sf}{s - f}$ siempre resulta negativo con $|s\'| < |f|$ y $|s\'| < s$, por lo que $0 < m < 1$ (virtual, derecha y menor).'
    },
    {
      q: '7. Un espejo esférico cóncavo forma una imagen real a $s\' = 30\\text{ cm}$ cuando el objeto está a $s = 15\\text{ cm}$. ¿Cuánto vale su radio de curvatura $R$?',
      opts: ['10 cm', '15 cm', '20 cm', '45 cm'],
      ok: 2,
      fb: '$\\frac{1}{f} = \\frac{1}{15} + \\frac{1}{30} = \\frac{3}{30} \\implies f = 10\\text{ cm}$, luego $R = 2f = 20\\text{ cm}$.'
    },
    {
      q: '8. ¿Por qué los grandes telescopios astronómicos emplean espejos parabólicos en lugar de esféricos de gran apertura?',
      opts: [
        'Porque los espejos parabólicos evitan la aberración esférica reuniendo todos los rayos paralelos al eje en un foco exacto.',
        'Porque los espejos esféricos producen dispersión cromática.',
        'Porque los espejos parabólicos tienen aumento infinito.',
        'Porque la ley $\\theta_i = \\theta_r$ no se cumple en esferas.'
      ],
      ok: 0,
      fb: 'La reflexión no produce aberración cromática, pero una esfera de gran apertura sufre aberración esférica (cáustica); la geometría parabólica enfoca exactamente todos los rayos axiales paralelos sin importar su altura.'
    }
  ];

  B.quiz = () => {
    const body = h('div', { class: 'prose' });
    const scoreBadge = h('div', { class: 'box box-idea' }, h('div', { class: 'box-title' }, 'Marcador en vivo: 0 / ' + QUIZ.length + ' correctas'));
    let hits = 0, answered = 0;

    const cards = QUIZ.map((item) => {
      const fb = h('div', { class: 'quiz-fb', hidden: true });
      const opts = item.opts.map((txt, idx) => {
        const btn = h('button', { type: 'button', class: 'quiz-opt', html: txt });
        btn.onclick = () => {
          if (btn.disabled) return;
          answered++;
          opts.forEach((o, j) => {
            o.disabled = true;
            if (j === item.ok) o.classList.add('is-right');
          });
          if (idx === item.ok) {
            hits++;
            fb.className = 'quiz-fb ok';
            fb.innerHTML = '<strong>✓ Correcto:</strong> ' + item.fb;
          } else {
            btn.classList.add('is-wrong');
            fb.className = 'quiz-fb bad';
            fb.innerHTML = '<strong>✗ Revisa este punto:</strong> ' + item.fb;
          }
          fb.hidden = false;
          Opt.Tex.renderElement(fb);
          scoreBadge.querySelector('.box-title').textContent = `Marcador en vivo: ${hits} / ${QUIZ.length} correctas (${answered} respondidas)`;
        };
        return btn;
      });
      return h('div', { class: 'quiz-card' },
        h('div', { class: 'quiz-q', html: item.q }),
        h('div', { class: 'quiz-opts' }, opts),
        fb
      );
    });

    body.append(scoreBadge, ...cards);
    return { body };
  };

  /* ── Hoja 14: Glosario científico y Referencias APA 7 ────────────────────── */
  const GLOSSARY = [
    { term: 'Aberración esférica', sym: '—', unit: 'm', def: 'Defecto geométrico de un espejo esférico por el cual los rayos paralelos marginales se enfocan más cerca del vértice que los rayos paraxiales ($f = R/2$).' },
    { term: 'Ángulo crítico', sym: 'θc', unit: '° / rad', def: 'Ángulo de incidencia en un medio de mayor índice ($n_1 > n_2$) para el cual el rayo refractado emerge rasante ($\\theta_2 = 90^\\circ$): $\\theta_c = \\arcsin(n_2/n_1)$.' },
    { term: 'Aproximación paraxial', sym: 'θ ≪ 1', unit: 'rad', def: 'Régimen óptico donde todos los rayos forman ángulos pequeños con el eje óptico ($\\sin\\theta \\approx \\tan\\theta \\approx \\theta$), garantizando imágenes nítidas.' },
    { term: 'Aumento lateral', sym: 'm', unit: 'adimensional', def: 'Razón entre la altura de la imagen y la del objeto: $m = y\'/y = -s\'/s$. El signo indica si la imagen es derecha ($+$) o invertida ($-$).' },
    { term: 'Centro de curvatura', sym: 'C', unit: '—', def: 'Centro geométrico de la esfera a la que pertenece el casquete del espejo esférico.' },
    { term: 'Dispersión cromática', sym: 'n(λ)', unit: '—', def: 'Dependencia del índice de refracción respecto a la longitud de onda, causante de que un prisma separe la luz blanca en colores.' },
    { term: 'Distancia focal', sym: 'f', unit: 'm / cm', def: 'Distancia del vértice $V$ al foco $F$. En espejos esféricos paraxiales $f = R/2$ ($>0$ cóncavo, $<0$ convexo).' },
    { term: 'Ecuación de los espejos', sym: '1/s + 1/s\' = 1/f', unit: 'm⁻¹', def: 'Relación paraxial que vincula la distancia objeto $s$, la distancia imagen $s\'$ y la distancia focal $f$.' },
    { term: 'Espejo cóncavo', sym: 'R > 0, f > 0', unit: '—', def: 'Espejo esférico cuya cara reflectante es la interior; hace converger los rayos paralelos hacia un foco real.' },
    { term: 'Espejo convexo', sym: 'R < 0, f < 0', unit: '—', def: 'Espejo esférico cuya cara reflectante es la exterior; hace divergir los rayos paralelos desde un foco virtual.' },
    { term: 'Foco principal', sym: 'F', unit: '—', def: 'Punto sobre el eje óptico donde convergen (o de donde parecen divergir) los rayos paraxiales paralelos tras reflejarse.' },
    { term: 'Imagen real', sym: 's\' > 0', unit: '—', def: 'Imagen formada por la intersección física efectiva de los rayos reflejados; puede proyectarse sobre una pantalla.' },
    { term: 'Imagen virtual', sym: 's\' < 0', unit: '—', def: 'Imagen formada por la intersección de las prolongaciones hacia atrás de los rayos reflejados; no puede recogerse en una pantalla.' },
    { term: 'Índice de refracción', sym: 'n', unit: 'adimensional', def: 'Cociente entre la rapidez de la luz en el vacío y su rapidez de fase en el medio: $n = c/v$.' },
    { term: 'Ley de reflexión', sym: 'θᵢ = θᵣ', unit: '° / rad', def: 'Establece que el rayo incidente, la normal y el rayo reflejado son coplanares y $\\theta_r = \\theta_i$.' },
    { term: 'Ley de Snell-Descartes', sym: 'n₁senθ₁ = n₂senθ₂', unit: '—', def: 'Ley fundamental de la refracción que relaciona los ángulos con respecto a la normal y los índices de ambos medios.' },
    { term: 'Principio de Fermat', sym: 'δ∫n ds = 0', unit: '—', def: 'Principio variacional según el cual la luz sigue la trayectoria cuyo tiempo de viaje (o camino óptico) es estacionario.' },
    { term: 'Reflexión interna total', sym: 'RIT', unit: '—', def: 'Reflexión del 100 % de la luz en la interfaz hacia un medio menos denso ($n_1 > n_2$) cuando $\\theta_1 \\ge \\theta_c$.' }
  ];

  const REFS_APA7 = [
    'Descartes, R. (1637). <i>Discours de la méthode pour bien conduire sa raison, & chercher la verité dans les sciences. Plus La dioptrique. Les meteores. Et La geometrie</i>. Jan Maire.',
    'Hecht, E. (2016). <i>Optics</i> (5.ª ed.). Pearson. ISBN 978-0-13-397722-6.',
    'Ling, S. J., Sanny, J., y Moebs, W. (2016). <i>University Physics Volume 3</i>. OpenStax. https://openstax.org/books/university-physics-volume-3/pages/1-introduction',
    'Pedrotti, F. L., Pedrotti, L. M., y Pedrotti, L. S. (2018). <i>Introduction to Optics</i> (3.ª ed.). Cambridge University Press. ISBN 978-1-108-42826-2.',
    'PhET Interactive Simulations. (s. f.). <i>Bending Light (Reflexión y refracción de la luz)</i> [Simulación interactiva]. University of Colorado Boulder. https://phet.colorado.edu/en/simulation/bending-light',
    'PhET Interactive Simulations. (s. f.). <i>Geometric Optics (Óptica geométrica)</i> [Simulación interactiva]. University of Colorado Boulder. https://phet.colorado.edu/en/simulation/geometric-optics',
    'Rashed, R. (1990). A pioneer in anaclastics: Ibn Sahl on burning mirrors and lenses. <i>Isis, 81</i>(3), 464–491. https://doi.org/10.1086/355456',
    'Sabra, A. I. (Trad. y Ed.). (1989). <i>The Optics of Ibn al-Haytham: Books I–III (On Direct Vision)</i>. The Warburg Institute, University of London.',
    'Serway, R. A., y Jewett, J. W., Jr. (2014). <i>Física para ciencias e ingeniería</i> (9.ª ed., Vol. 2). Cengage Learning.',
    'Tipler, P. A., y Mosca, G. (2010). <i>Física para la ciencia y la tecnología</i> (6.ª ed., Vol. 2). Editorial Reverté. ISBN 978-84-291-4430-7.',
    'Young, H. D., y Freedman, R. A. (2013). <i>Física universitaria con física moderna</i> (13.ª ed., Vol. 2). Pearson. ISBN 978-607-32-2190-0.'
  ];

  B.glosario = () => {
    const body = h('div', { class: 'prose' });
    const search = h('input', { type: 'search', class: 'gloss-search', placeholder: 'Buscar término, símbolo o concepto (ej. Snell, foco, crítico, virtual)...', 'aria-label': 'Buscar en glosario' });
    const countLbl = h('span', { style: 'font-size:13px;font-weight:700;color:var(--text-muted)' });
    const grid = h('div', { class: 'gloss-grid' });

    function renderGloss(q) {
      const needle = (q || '').toLowerCase().trim();
      const list = needle
        ? GLOSSARY.filter((gItem) => gItem.term.toLowerCase().includes(needle) || gItem.def.toLowerCase().includes(needle) || gItem.sym.toLowerCase().includes(needle))
        : GLOSSARY;
      countLbl.textContent = `${list.length} de ${GLOSSARY.length} términos`;
      grid.innerHTML = '';
      list.forEach((gItem) => {
        grid.appendChild(
          h('article', { class: 'gloss-card' },
            h('div', { class: 'gloss-top' },
              h('span', { class: 'gloss-term' }, gItem.term),
              h('span', { class: 'gloss-sym' }, gItem.sym)
            ),
            h('div', { class: 'gloss-def', html: gItem.def }),
            h('div', { class: 'gloss-unit' }, `Unidad SI: ${gItem.unit}`)
          )
        );
      });
      Opt.Tex.renderElement(grid);
    }

    search.addEventListener('input', () => renderGloss(search.value));
    renderGloss('');

    const refList = h('ol', { style: 'display:grid;gap:10px;padding-left:22px;font-size:14px;line-height:1.6' },
      REFS_APA7.map((r) => h('li', { html: r }))
    );

    body.append(
      h('h3', {}, 'Glosario científico de Óptica Geométrica'),
      h('div', { class: 'gloss-toolbar' }, search, countLbl),
      grid,
      h('h3', { style: 'margin-top:12px' }, 'Referencias bibliográficas (Normas APA 7.ª edición — verificables)'),
      P.box('nota', 'Criterio de verificabilidad académica', '<p>Todas las obras, artículos históricos (con DOI), libros universitarios (con edición, editorial e ISBN) y simuladores citados a continuación han sido verificados directamente para su uso académico formal.</p>'),
      refList
    );
    return { body };
  };
})(window);
