/* js/simulators/sim-snell.js — Simulador interactivo de Ley de Snell, Prisma Dispersivo y Fibra Óptica */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h, fmt, clamp } = Opt.util;
  const { MEDIA, solveSnell, solvePrism, DEG, RAD, C_VAC } = Opt.Physics;

  function makeSelect(options, currentVal, onChange) {
    const sel = h('select', {});
    options.forEach((m) => {
      const o = h('option', { value: String(m.n) }, `${m.name} (n = ${fmt(m.n, 3)})`);
      if (Math.abs(m.n - currentVal) < 0.002) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', () => onChange(parseFloat(sel.value)));
    return sel;
  }

  Opt.mountSnellSim = function (host, initialCfg) {
    const state = {
      mode: (initialCfg && initialCfg.mode) || 'interfaz', // 'interfaz' | 'prisma' | 'fibra'
      n1: (initialCfg && initialCfg.n1) || 1.0003,
      n2: (initialCfg && initialCfg.n2) || 1.520,
      theta1: (initialCfg && initialCfg.theta1) || 40,
      showProtractor: true,
      showWavefronts: false,
      showNormals: true,
      // Prisma
      apex: 60,
      nPrism: 1.520,
      whiteLight: false,
      prismInc: 42,
      // Fibra
      nCore: 1.520,
      nClad: 1.440,
      fiberAngle: 22,
      phase: 0
    };

    const canvas = h('canvas', { class: 'sim-canvas', 'aria-label': 'Lienzo interactivo de Ley de Snell y refracción' });
    const hud = h('div', { class: 'sim-hud' });
    const ctrlCol = h('div', { class: 'sim-controls' });
    const statusBox = h('div', { class: 'sim-status-box' });

    const tabs = [
      { id: 'interfaz', label: 'Interfaz Snell (2 medios)' },
      { id: 'prisma', label: 'Prisma y Dispersión' },
      { id: 'fibra', label: 'Fibra Óptica (TIR)' }
    ];
    const tabBtns = tabs.map((t) =>
      h('button', {
        type: 'button',
        class: 'sim-tab' + (state.mode === t.id ? ' is-active' : ''),
        onclick: () => {
          state.mode = t.id;
          tabBtns.forEach((b, i) => b.classList.toggle('is-active', tabs[i].id === state.mode));
          rebuildControls();
          draw();
        }
      }, t.label)
    );

    const toolbar = h('div', { class: 'sim-toolbar' },
      h('div', { class: 'sim-tabs' }, tabBtns),
      h('button', {
        type: 'button',
        class: 'pbtn',
        style: 'margin-left:auto;min-height:32px;padding:0 10px;font-size:12px',
        onclick: () => {
          if (state.mode === 'interfaz') { state.n1 = 1.52; state.n2 = 1.0003; state.theta1 = 45; }
          else if (state.mode === 'prisma') { state.whiteLight = true; state.apex = 60; state.prismInc = 46; }
          else { state.nCore = 1.52; state.nClad = 1.44; state.fiberAngle = 20; }
          rebuildControls();
          draw();
        }
      }, 'Ejemplo destacado')
    );

    const shell = h('div', { class: 'sim-shell' },
      toolbar,
      h('div', { class: 'sim-layout' },
        h('div', { class: 'sim-stage' }, canvas, hud),
        ctrlCol
      )
    );
    host.appendChild(shell);

    let rafId = null;
    let dragging = false;

    function sliderGroup(label, min, max, step, val, unit, onInput) {
      const valSpan = h('span', { class: 'ctrl-val' }, fmt(val, step < 0.01 ? 3 : step < 1 ? 1 : 0) + unit);
      const inp = h('input', { type: 'range', min, max, step, value: val });
      inp.addEventListener('input', () => {
        const v = parseFloat(inp.value);
        valSpan.textContent = fmt(v, step < 0.01 ? 3 : step < 1 ? 1 : 0) + unit;
        onInput(v);
        draw();
      });
      return h('div', { class: 'ctrl-group' },
        h('div', { class: 'ctrl-head' }, h('span', {}, label), valSpan),
        inp
      );
    }

    function rebuildControls() {
      ctrlCol.innerHTML = '';
      if (state.mode === 'interfaz') {
        const g1 = sliderGroup('Índice medio 1 (n₁)', 1.0, 2.5, 0.005, state.n1, '', (v) => { state.n1 = v; });
        g1.insertBefore(makeSelect(MEDIA, state.n1, (v) => { state.n1 = v; rebuildControls(); draw(); }), g1.children[1]);
        const g2 = sliderGroup('Índice medio 2 (n₂)', 1.0, 2.5, 0.005, state.n2, '', (v) => { state.n2 = v; });
        g2.insertBefore(makeSelect(MEDIA, state.n2, (v) => { state.n2 = v; rebuildControls(); draw(); }), g2.children[1]);
        const gAng = sliderGroup('Ángulo de incidencia (θ₁)', 0, 89, 0.5, state.theta1, '°', (v) => { state.theta1 = v; });

        const chkWrap = h('div', { class: 'ctrl-group' },
          h('div', { class: 'ctrl-head' }, h('span', {}, 'Ayudas visuales')),
          h('div', { class: 'ctrl-checks' },
            h('label', {}, (() => {
              const c = h('input', { type: 'checkbox', checked: state.showProtractor });
              c.onchange = () => { state.showProtractor = c.checked; draw(); };
              return c;
            })(), 'Mostrar transportador angular'),
            h('label', {}, (() => {
              const c = h('input', { type: 'checkbox', checked: state.showNormals });
              c.onchange = () => { state.showNormals = c.checked; draw(); };
              return c;
            })(), 'Mostrar normal y rayo reflejado'),
            h('label', {}, (() => {
              const c = h('input', { type: 'checkbox', checked: state.showWavefronts });
              c.onchange = () => { state.showWavefronts = c.checked; updateAnim(); };
              return c;
            })(), 'Frentes de onda (rapidez c/n)')
          )
        );
        const swapBtn = h('button', {
          type: 'button', class: 'pbtn',
          onclick: () => {
            const tmp = state.n1; state.n1 = state.n2; state.n2 = tmp;
            rebuildControls(); draw();
          }
        }, 'Invertir medios (n₁ ↔ n₂)');

        ctrlCol.append(g1, g2, gAng, chkWrap, swapBtn, statusBox);
      } else if (state.mode === 'prisma') {
        const gA = sliderGroup('Ángulo apical del prisma (A)', 30, 75, 1, state.apex, '°', (v) => { state.apex = v; });
        const gN = sliderGroup('Índice del prisma (n)', 1.33, 2.0, 0.01, state.nPrism, '', (v) => { state.nPrism = v; });
        const gI = sliderGroup('Incidencia inicial (θ₁)', 5, 82, 0.5, state.prismInc, '°', (v) => { state.prismInc = v; });
        const chk = h('div', { class: 'ctrl-group' },
          h('div', { class: 'ctrl-checks' },
            h('label', {}, (() => {
              const c = h('input', { type: 'checkbox', checked: state.whiteLight });
              c.onchange = () => { state.whiteLight = c.checked; draw(); };
              return c;
            })(), 'Haz de luz blanca (dispersión cromática)')
          )
        );
        ctrlCol.append(gA, gN, gI, chk, statusBox);
      } else {
        const gCore = sliderGroup('Índice del núcleo (n₁)', 1.40, 1.80, 0.005, state.nCore, '', (v) => {
          state.nCore = v;
          if (state.nClad >= state.nCore) state.nClad = Math.max(1.0, state.nCore - 0.02);
        });
        const gClad = sliderGroup('Índice del revestimiento (n₂)', 1.00, 1.70, 0.005, state.nClad, '', (v) => {
          state.nClad = Math.min(v, state.nCore - 0.01);
        });
        const gAng = sliderGroup('Ángulo de entrada desde aire (θ₀)', 0, 70, 0.5, state.fiberAngle, '°', (v) => { state.fiberAngle = v; });
        ctrlCol.append(gCore, gClad, gAng, statusBox);
      }
    }

    function updateAnim() {
      if (state.showWavefronts && state.mode === 'interfaz') {
        if (!rafId) {
          const tick = () => {
            state.phase = (state.phase + 0.03) % 1;
            draw();
            if (state.showWavefronts && state.mode === 'interfaz') rafId = requestAnimationFrame(tick);
            else rafId = null;
          };
          rafId = requestAnimationFrame(tick);
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function drawArrow(ctx, x1, y1, x2, y2, color, width, alpha = 1, dashed = false) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      if (dashed) ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const mx = (x1 + x2) * 0.52, my = (y1 + y2) * 0.52;
      ctx.beginPath();
      ctx.moveTo(mx + Math.cos(ang) * 7, my + Math.sin(ang) * 7);
      ctx.lineTo(mx + Math.cos(ang + 2.5) * 8, my + Math.sin(ang + 2.5) * 8);
      ctx.lineTo(mx + Math.cos(ang - 2.5) * 8, my + Math.sin(ang - 2.5) * 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawAngleArc(ctx, cx, cy, r, a1, a2, color, label) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, a1, a2, a2 < a1);
      ctx.stroke();
      const mid = (a1 + a2) / 2;
      ctx.fillStyle = color;
      ctx.font = '700 12px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, cx + Math.cos(mid) * (r + 16), cy + Math.sin(mid) * (r + 16));
      ctx.restore();
    }

    function drawInterface(ctx, w, h) {
      const cx = w * 0.5, cy = h * 0.5;
      const med1Alpha = clamp((state.n1 - 1) * 0.24, 0.02, 0.35);
      const med2Alpha = clamp((state.n2 - 1) * 0.28, 0.04, 0.42);

      // Medio 1 (arriba) y Medio 2 (abajo)
      ctx.fillStyle = `rgba(56, 189, 248, ${med1Alpha})`;
      ctx.fillRect(0, 0, w, cy);
      ctx.fillStyle = `rgba(37, 99, 235, ${med2Alpha})`;
      ctx.fillRect(0, cy, w, h - cy);

      // Línea interfaz
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();

      // Etiquetas de medios
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 13px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`Medio 1 · n₁ = ${fmt(state.n1, 3)}`, 14, 24);
      ctx.fillText(`Medio 2 · n₂ = ${fmt(state.n2, 3)}`, 14, cy + 24);

      if (state.showNormals) {
        ctx.save();
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, h - 16); ctx.stroke();
        ctx.restore();
      }

      if (state.showProtractor) {
        const pr = Math.min(w, h) * 0.34;
        ctx.save();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, pr, 0, Math.PI * 2); ctx.stroke();
        for (let a = 0; a < 360; a += 15) {
          const rad = a * DEG;
          const rIn = a % 30 === 0 ? pr - 9 : pr - 5;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(rad) * rIn, cy + Math.sin(rad) * rIn);
          ctx.lineTo(cx + Math.cos(rad) * pr, cy + Math.sin(rad) * pr);
          ctx.stroke();
        }
        ctx.restore();
      }

      const res = solveSnell(state.n1, state.n2, state.theta1);
      const len = Math.min(w, h) * 0.45;
      const t1 = state.theta1 * DEG;

      // Ángulo crítico visual
      if (res.criticalDeg !== null) {
        const tc = res.criticalDeg * DEG;
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - Math.sin(tc) * len, cy - Math.cos(tc) * len);
        ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.font = '600 11px monospace';
        ctx.fillText(`θc=${fmt(res.criticalDeg, 1)}°`, cx - Math.sin(tc) * (len * 0.72) - 34, cy - Math.cos(tc) * (len * 0.72));
        ctx.restore();
      }

      // Rayo incidente desde arriba-izquierda hacia (cx, cy)
      const ix = cx - Math.sin(t1) * len;
      const iy = cy - Math.cos(t1) * len;
      drawArrow(ctx, ix, iy, cx, cy, '#f43f5e', 3.4, 1);

      // Emisor láser arrastrable
      ctx.save();
      ctx.fillStyle = '#fb7185';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ix, iy, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Frentes de onda opcionales
      if (state.showWavefronts) {
        ctx.save();
        const dirIx = Math.sin(t1), dirIy = Math.cos(t1);
        const perpIx = -dirIy, perpIy = dirIx;
        const step1 = 28 / state.n1;
        ctx.strokeStyle = 'rgba(251, 113, 133, 0.45)';
        ctx.lineWidth = 1.5;
        for (let k = -2; k < 10; k++) {
          const d = (k + state.phase) * step1;
          if (d < 0 || d > len) continue;
          const px = ix + dirIx * d, py = iy + dirIy * d;
          ctx.beginPath();
          ctx.moveTo(px - perpIx * 22, py - perpIy * 22);
          ctx.lineTo(px + perpIx * 22, py + perpIy * 22);
          ctx.stroke();
        }
        if (!res.tir) {
          const t2 = res.theta2Deg * DEG;
          const dirTx = Math.sin(t2), dirTy = Math.cos(t2);
          const perpTx = -dirTy, perpTy = dirTx;
          const step2 = 28 / state.n2;
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.5)';
          for (let k = 0; k < 14; k++) {
            const d = (k + state.phase) * step2;
            if (d > len) continue;
            const px = cx + dirTx * d, py = cy + dirTy * d;
            ctx.beginPath();
            ctx.moveTo(px - perpTx * 22, py - perpTy * 22);
            ctx.lineTo(px + perpTx * 22, py + perpTy * 22);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Rayo reflejado
      if (state.showNormals || res.tir) {
        const rx = cx + Math.sin(t1) * len;
        const ry = cy - Math.cos(t1) * len;
        const reflAlpha = res.tir ? 1 : clamp(0.22 + res.R * 0.78, 0.22, 0.95);
        drawArrow(ctx, cx, cy, rx, ry, res.tir ? '#fbbf24' : '#38bdf8', res.tir ? 3.5 : 2.2, reflAlpha);
      }

      // Arco θ1
      drawAngleArc(ctx, cx, cy, 48, -Math.PI / 2 - t1, -Math.PI / 2, '#fda4af', `θ₁=${fmt(state.theta1, 1)}°`);

      // Rayo refractado
      if (!res.tir) {
        const t2 = res.theta2Deg * DEG;
        const tx = cx + Math.sin(t2) * len;
        const ty = cy + Math.cos(t2) * len;
        drawArrow(ctx, cx, cy, tx, ty, '#22d3ee', 3.4, clamp(0.35 + res.T * 0.65, 0.35, 1));
        drawAngleArc(ctx, cx, cy, 56, Math.PI / 2 - t2, Math.PI / 2, '#67e8f9', `θ₂=${fmt(res.theta2Deg, 1)}°`);
      }

      // HUD y caja de estado
      const v1Mm = (res.v1 / 1e8).toFixed(2).replace('.', ',');
      const v2Mm = (res.v2 / 1e8).toFixed(2).replace('.', ',');
      hud.innerHTML =
        `<span class="hud-pill">θ₁ = <b>${fmt(state.theta1, 1)}°</b></span>` +
        `<span class="hud-pill ${res.tir ? 'warn' : 'ok'}">θ₂ = <b>${res.tir ? 'RIT (Sin refracción)' : fmt(res.theta2Deg, 2) + '°'}</b></span>` +
        `<span class="hud-pill">Reflejado ≈ <b>${fmt(res.R * 100, 1)}%</b></span>` +
        `<span class="hud-pill">v₁ = <b>${v1Mm}×10⁸ m/s</b> · v₂ = <b>${v2Mm}×10⁸ m/s</b></span>`;

      statusBox.className = 'sim-status-box' + (res.tir ? ' is-tir' : '');
      statusBox.innerHTML = res.tir
        ? `<strong>Reflexión Interna Total activa:</strong> Como $n_1 > n_2$ y $\\theta_1 \\ge \\theta_c = ${fmt(res.criticalDeg, 2)}^\\circ$, toda la energía regresa al medio 1.`
        : (res.criticalDeg !== null
          ? `Ángulo crítico disponible: $\\theta_c = \\arcsin(n_2/n_1) = ${fmt(res.criticalDeg, 2)}^\\circ$. Arrastra el punto rosa en el lienzo para probar.`
          : `Como $n_1 \\le n_2$, siempre hay rayo transmitido (no existe ángulo crítico). Arrastra el punto rosa en el lienzo.`);
      Opt.Tex.renderElement(statusBox);
    }

    function drawPrism(ctx, w, h) {
      const cx = w * 0.5, cy = h * 0.56;
      const side = Math.min(w, h) * 0.56;
      const halfA = (state.apex * DEG) / 2;
      const height = side * 0.85;
      const top = { x: cx, y: cy - height * 0.55 };
      const left = { x: cx - Math.tan(halfA) * height, y: cy + height * 0.45 };
      const right = { x: cx + Math.tan(halfA) * height, y: cy + height * 0.45 };

      ctx.save();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(top.x, top.y); ctx.lineTo(right.x, right.y); ctx.lineTo(left.x, left.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Punto de entrada en mitad de cara izquierda
      const px = (top.x + left.x) * 0.52, py = (top.y + left.y) * 0.52;
      // Normal hacia afuera en cara izquierda: cara va de left->top, vector (dx, dy)
      const fdx = top.x - left.x, fdy = top.y - left.y;
      const flen = Math.hypot(fdx, fdy);
      // Normal apuntando hacia afuera (izquierda-arriba)
      const nOutX = -fdy / flen, nOutY = fdx / flen;
      // Asegurar que apunta hacia afuera (izquierda)
      const nx = nOutX < 0 ? nOutX : -nOutX;
      const ny = nOutX < 0 ? nOutY : -nOutY;
      const normAngle = Math.atan2(ny, nx);

      // Rayo incidente llega con ángulo prismInc respecto a la normal exterior (hacia abajo del lado izquierdo)
      const incDir = normAngle - state.prismInc * DEG;
      const ix = px + Math.cos(incDir) * 150, iy = py + Math.sin(incDir) * 150;
      drawArrow(ctx, ix, iy, px, py, state.whiteLight ? '#f8fafc' : '#fbbf24', 3.4);

      const bands = state.whiteLight
        ? [
          { name: 'Rojo', dn: -0.024, col: '#ef4444' },
          { name: 'Naranja', dn: -0.012, col: '#f97316' },
          { name: 'Amarillo', dn: 0.000, col: '#eab308' },
          { name: 'Verde', dn: 0.014, col: '#22c55e' },
          { name: 'Azul', dn: 0.028, col: '#3b82f6' },
          { name: 'Violeta', dn: 0.044, col: '#a855f7' }
        ]
        : [{ name: 'Monocromático', dn: 0, col: '#22d3ee' }];

      let mainRes = null;
      bands.forEach((b, idx) => {
        const nEff = state.nPrism + b.dn;
        const r = solvePrism(1.0, nEff, state.apex, state.prismInc);
        if (idx === Math.floor(bands.length / 2)) mainRes = r;
        if (r.blocked) return;

        // Dentro del prisma: ángulo desde la normal interior (-nx, -ny)
        const inNormAng = Math.atan2(-ny, -nx);
        const insideAng = inNormAng + r.theta1pDeg * DEG;
        // Intersección con cara derecha (top -> right)
        const rx1 = top.x, ry1 = top.y, rx2 = right.x, ry2 = right.y;
        const vx = Math.cos(insideAng), vy = Math.sin(insideAng);
        const denom = vx * (ry2 - ry1) - vy * (rx2 - rx1);
        if (Math.abs(denom) < 1e-6) return;
        const t = ((rx1 - px) * (ry2 - ry1) - (ry1 - py) * (rx2 - rx1)) / denom;
        const ex = px + vx * t, ey = py + vy * t;

        drawArrow(ctx, px, py, ex, ey, b.col, state.whiteLight ? 2.0 : 3.2, 0.92);

        if (!r.tirInside) {
          // Normal exterior en cara derecha
          const rdx = right.x - top.x, rdy = right.y - top.y;
          const rlen = Math.hypot(rdx, rdy);
          let rnx = rdy / rlen, rny = -rdx / rlen;
          if (rnx < 0) { rnx = -rnx; rny = -rny; }
          const rNormAng = Math.atan2(rny, rnx);
          const outAng = rNormAng + r.theta2Deg * DEG;
          drawArrow(ctx, ex, ey, ex + Math.cos(outAng) * 170, ey + Math.sin(outAng) * 170, b.col, state.whiteLight ? 2.2 : 3.4, 0.95);
        }
      });

      hud.innerHTML = mainRes && !mainRes.blocked
        ? `<span class="hud-pill">Ángulo apical A = <b>${state.apex}°</b></span>` +
          `<span class="hud-pill">θ₁ = <b>${fmt(state.prismInc, 1)}°</b> · θ₁' = <b>${fmt(mainRes.theta1pDeg, 1)}°</b></span>` +
          `<span class="hud-pill ${mainRes.tirInside ? 'warn' : 'ok'}">${mainRes.tirInside ? 'RIT en segunda cara' : `Desviación δ = <b>${fmt(mainRes.deviationDeg, 2)}°</b>`}</span>`
        : '<span class="hud-pill warn">Rayo bloqueado</span>';

      statusBox.className = 'sim-status-box';
      statusBox.textContent = state.whiteLight
        ? 'Dispersión activa: las longitudes de onda cortas (violeta) tienen mayor índice n y se desvían más que el rojo.'
        : 'En el prisma, δ = θ₁ + θ₂ − A. La desviación mínima ocurre cuando θ₁ = θ₂ (trayecto simétrico).';
    }

    function drawFiber(ctx, w, h) {
      const yTop = h * 0.30, yBot = h * 0.70;
      const cladH = 26;
      const xStart = 95, xEnd = w - 24;

      // Revestimiento
      ctx.fillStyle = 'rgba(100, 116, 139, 0.32)';
      ctx.fillRect(xStart, yTop - cladH, xEnd - xStart, cladH);
      ctx.fillRect(xStart, yBot, xEnd - xStart, cladH);
      // Núcleo
      ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
      ctx.fillRect(xStart, yTop, xEnd - xStart, yBot - yTop);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(xStart, yTop, xEnd - xStart, yBot - yTop);

      const cy = (yTop + yBot) / 2;
      const t0 = state.fiberAngle * DEG;
      const sinR = Math.sin(t0) / state.nCore;
      const tR = Math.asin(clamp(sinR, -0.99, 0.99));
      const hitAngleDeg = 90 - tR * RAD;
      const critDeg = Math.asin(state.nClad / state.nCore) * RAD;
      const guided = hitAngleDeg >= critDeg;
      const na = Math.sqrt(Math.max(0, state.nCore * state.nCore - state.nClad * state.nClad));
      const acceptDeg = na <= 1 ? Math.asin(na) * RAD : 90;

      // Rayo desde aire hacia cara frontal de fibra
      const ix = xStart - Math.cos(t0) * 75, iy = cy + Math.sin(t0) * 75;
      drawArrow(ctx, ix, iy, xStart, cy, '#f43f5e', 3.2);

      // Traza dentro del núcleo
      let curX = xStart, curY = cy;
      let dirY = -Math.sin(tR), dirX = Math.cos(tR);
      if (Math.abs(dirY) < 1e-4) {
        drawArrow(ctx, curX, curY, xEnd, curY, '#22d3ee', 3.2);
      } else {
        for (let bounce = 0; bounce < 10 && curX < xEnd; bounce++) {
          const targetY = dirY < 0 ? yTop : yBot;
          const stepT = (targetY - curY) / dirY;
          const nx = curX + dirX * stepT;
          if (nx >= xEnd) {
            const endY = curY + dirY * ((xEnd - curX) / dirX);
            drawArrow(ctx, curX, curY, xEnd, endY, '#22d3ee', 3);
            break;
          }
          drawArrow(ctx, curX, curY, nx, targetY, '#22d3ee', 3);
          if (!guided) {
            // Se fuga hacia el revestimiento
            const leakAng = Math.asin(Math.min(0.99, (state.nCore / state.nClad) * Math.sin(hitAngleDeg * DEG)));
            const ldx = Math.sin(leakAng), ldy = dirY < 0 ? -Math.cos(leakAng) : Math.cos(leakAng);
            drawArrow(ctx, nx, targetY, nx + ldx * 75, targetY + ldy * 75, '#f97316', 2.4, 0.85, true);
            break;
          }
          curX = nx;
          curY = targetY;
          dirY = -dirY;
        }
      }

      hud.innerHTML =
        `<span class="hud-pill">Ángulo crítico núcleo-revestimiento θc = <b>${fmt(critDeg, 1)}°</b></span>` +
        `<span class="hud-pill">Ángulo en interfaz = <b>${fmt(hitAngleDeg, 1)}°</b></span>` +
        `<span class="hud-pill ${guided ? 'ok' : 'warn'}">${guided ? 'Guiado por RIT' : 'Fuga de luz (sin RIT)'}</span>` +
        `<span class="hud-pill">Apertura numérica NA = <b>${fmt(na, 3)}</b> (θ_máx = ${fmt(acceptDeg, 1)}°)</span>`;

      statusBox.className = 'sim-status-box' + (guided ? '' : ' is-tir');
      statusBox.textContent = guided
        ? `Haz guiado: al entrar con θ₀ = ${fmt(state.fiberAngle, 1)}° ≤ ${fmt(acceptDeg, 1)}°, incide sobre el revestimiento por encima del ángulo crítico.`
        : `Fuga al revestimiento: θ₀ supera el cono de aceptación (${fmt(acceptDeg, 1)}°) y no alcanza reflexión interna total.`;
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(g.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0b1222';
      ctx.fillRect(0, 0, rect.width, rect.height);

      if (state.mode === 'interfaz') drawInterface(ctx, rect.width, rect.height);
      else if (state.mode === 'prisma') drawPrism(ctx, rect.width, rect.height);
      else drawFiber(ctx, rect.width, rect.height);
    }

    function handlePointer(e) {
      if (state.mode !== 'interfaz') return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const cx = rect.width * 0.5, cy = rect.height * 0.5;
      if (y >= cy - 5) return;
      const dx = cx - x, dy = cy - y;
      const ang = Math.atan2(Math.max(0, dx), Math.max(2, dy)) * RAD;
      state.theta1 = clamp(Math.round(ang * 2) / 2, 0, 89);
      const slider = ctrlCol.querySelectorAll('input[type="range"]')[2];
      if (slider) {
        slider.value = state.theta1;
        const valEl = slider.previousElementSibling?.querySelector('.ctrl-val');
        if (valEl) valEl.textContent = fmt(state.theta1, 1) + '°';
      }
      draw();
    }

    canvas.addEventListener('pointerdown', (e) => { dragging = true; canvas.setPointerCapture(e.pointerId); handlePointer(e); });
    canvas.addEventListener('pointermove', (e) => { if (dragging) handlePointer(e); });
    canvas.addEventListener('pointerup', () => { dragging = false; });

    const ro = new ResizeObserver(() => draw());
    ro.observe(canvas);
    rebuildControls();
    draw();

    return {
      destroy() { if (rafId) cancelAnimationFrame(rafId); ro.disconnect(); }
    };
  };
})(window);
