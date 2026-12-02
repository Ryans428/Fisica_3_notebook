/* js/simulators/sim-espejos.js — Simulador interactivo de Espejos Esféricos (Cóncavo, Convexo y Aberración Esférica) */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h, fmt, clamp } = Opt.util;
  const { solveMirror } = Opt.Physics;

  Opt.mountMirrorSim = function (host, initialCfg) {
    const state = {
      type: (initialCfg && initialCfg.type) || 'concavo', // 'concavo' | 'convexo'
      Rabs: 24,       // cm (f = 12 cm)
      s: 36,          // cm (delante del espejo)
      y: 7,           // cm (altura del objeto)
      rays: { r1: true, r2: true, r3: true, r4: false },
      aberration: false
    };

    const canvas = h('canvas', { class: 'sim-canvas', 'aria-label': 'Lienzo interactivo de espejos esféricos' });
    const hud = h('div', { class: 'sim-hud' });
    const ctrlCol = h('div', { class: 'sim-controls' });
    const statusBox = h('div', { class: 'sim-status-box' });

    const btnConc = h('button', { type: 'button', class: 'sim-tab is-active', onclick: () => setType('concavo') }, 'Espejo Cóncavo (f > 0)');
    const btnConv = h('button', { type: 'button', class: 'sim-tab', onclick: () => setType('convexo') }, 'Espejo Convexo (f < 0)');
    const btnAberr = h('button', {
      type: 'button', class: 'pbtn', style: 'margin-left:auto;min-height:32px;padding:0 10px;font-size:12px',
      onclick: () => { state.aberration = !state.aberration; btnAberr.classList.toggle('is-on', state.aberration); draw(); }
    }, 'Aberración esférica (haz paralelo)');

    function setType(t) {
      state.type = t;
      btnConc.classList.toggle('is-active', t === 'concavo');
      btnConv.classList.toggle('is-active', t === 'convexo');
      draw();
    }

    const toolbar = h('div', { class: 'sim-toolbar' },
      h('div', { class: 'sim-tabs' }, btnConc, btnConv),
      btnAberr
    );

    const shell = h('div', { class: 'sim-shell' },
      toolbar,
      h('div', { class: 'sim-layout' },
        h('div', { class: 'sim-stage' }, canvas, hud),
        ctrlCol
      )
    );
    host.appendChild(shell);

    let sSlider, ySlider, rSlider;

    function addSlider(label, min, max, step, val, unit, onInput) {
      const valSpan = h('span', { class: 'ctrl-val' }, fmt(val, 1) + unit);
      const inp = h('input', { type: 'range', min, max, step, value: val });
      inp.addEventListener('input', () => {
        const v = parseFloat(inp.value);
        valSpan.textContent = fmt(v, 1) + unit;
        onInput(v);
        draw();
      });
      ctrlCol.appendChild(h('div', { class: 'ctrl-group' },
        h('div', { class: 'ctrl-head' }, h('span', {}, label), valSpan),
        inp
      ));
      return inp;
    }

    function syncSliders() {
      const setVal = (inp, v, unit) => {
        if (!inp) return;
        inp.value = v;
        const span = inp.previousElementSibling?.querySelector('.ctrl-val');
        if (span) span.textContent = fmt(v, 1) + unit;
      };
      setVal(rSlider, state.Rabs, ' cm');
      setVal(sSlider, state.s, ' cm');
      setVal(ySlider, state.y, ' cm');
    }

    rSlider = addSlider('Radio de curvatura |R|', 12, 40, 1, state.Rabs, ' cm', (v) => { state.Rabs = v; });
    sSlider = addSlider('Distancia objeto (s)', 3, 60, 0.5, state.s, ' cm', (v) => { state.s = v; });
    ySlider = addSlider('Altura objeto (y)', 2, 12, 0.5, state.y, ' cm', (v) => { state.y = v; });

    // Rayos principales
    const rayCheckWrap = h('div', { class: 'ctrl-group' },
      h('div', { class: 'ctrl-head' }, h('span', {}, 'Rayos principales')),
      h('div', { class: 'ctrl-checks' },
        [
          ['r1', '1. Paralelo al eje → por F', '#22d3ee'],
          ['r2', '2. Por F → paralelo al eje', '#4ade80'],
          ['r3', '3. Por C → se refleja igual', '#fbbf24'],
          ['r4', '4. Al vértice V (θᵢ = θᵣ)', '#f472b6']
        ].map(([k, lbl, col]) => {
          const c = h('input', { type: 'checkbox', checked: state.rays[k] });
          c.onchange = () => { state.rays[k] = c.checked; draw(); };
          return h('label', {}, c, h('span', { style: `color:${col};font-weight:700` }, '●'), lbl);
        })
      )
    );
    ctrlCol.appendChild(rayCheckWrap);

    // Casos rápidos
    const presetsWrap = h('div', { class: 'ctrl-group' },
      h('div', { class: 'ctrl-head' }, h('span', {}, 'Casos clásicos (cóncavo)')),
      h('div', { style: 'display:flex;flex-wrap:wrap;gap:5px' },
        [
          ['s > R', () => { setType('concavo'); state.s = state.Rabs * 1.5; }],
          ['s = R', () => { setType('concavo'); state.s = state.Rabs; }],
          ['f < s < R', () => { setType('concavo'); state.s = state.Rabs * 0.72; }],
          ['s = f', () => { setType('concavo'); state.s = state.Rabs * 0.5; }],
          ['s < f', () => { setType('concavo'); state.s = state.Rabs * 0.3; }]
        ].map(([lbl, fn]) => h('button', {
          type: 'button', class: 'pbtn', style: 'min-height:30px;padding:0 9px;font-size:12px',
          onclick: () => { state.aberration = false; btnAberr.classList.remove('is-on'); fn(); syncSliders(); draw(); }
        }, lbl))
      )
    );
    ctrlCol.append(presetsWrap, statusBox);

    function drawArrowObj(ctx, x, yBase, yTip, color, label) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(x, yBase); ctx.lineTo(x, yTip); ctx.stroke();
      const dir = yTip < yBase ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(x, yTip);
      ctx.lineTo(x - 6, yTip - dir * 10);
      ctx.lineTo(x + 6, yTip - dir * 10);
      ctx.closePath(); ctx.fill();
      ctx.font = '700 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, yTip + dir * 14);
      ctx.restore();
    }

    function drawRay(ctx, x1, y1, x2, y2, color, dashed = false, alpha = 0.92) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = dashed ? 1.7 : 2.3;
      if (dashed) ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.restore();
    }

    // Convención en el canvas: Vértice V en vx; espacio real (+s) a la IZQUIERDA de V, espacio virtual (-s) a la DERECHA.
    function getGeom(w, h) {
      const vx = w * 0.58;
      const cy = h * 0.52;
      const pxPerCm = Math.min(w, h) / 72;
      const toX = (distCm) => vx - distCm * pxPerCm;
      const toY = (heightCm) => cy - heightCm * pxPerCm;
      return { vx, cy, pxPerCm, toX, toY };
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(g.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width, hgt = rect.height;
      ctx.fillStyle = '#0b1222';
      ctx.fillRect(0, 0, w, hgt);

      const { vx, cy, pxPerCm, toX, toY } = getGeom(w, hgt);

      // Cuadrícula sutil
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
      ctx.lineWidth = 1;
      for (let gx = vx % (5 * pxPerCm); gx < w; gx += 5 * pxPerCm) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, hgt); ctx.stroke();
      }
      for (let gy = cy % (5 * pxPerCm); gy < hgt; gy += 5 * pxPerCm) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      // Eje óptico
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();

      const res = solveMirror(state.type, state.Rabs, state.s, state.y);
      const Rpx = Math.abs(res.R) * pxPerCm;
      const cxCirc = state.type === 'concavo' ? vx - Rpx : vx + Rpx;
      const maxSpan = Math.min(0.68, (hgt * 0.43) / Rpx);

      // Dibujar espejo esférico y achurado posterior
      ctx.save();
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      if (state.type === 'concavo') ctx.arc(cxCirc, cy, Rpx, -maxSpan, maxSpan);
      else ctx.arc(cxCirc, cy, Rpx, Math.PI - maxSpan, Math.PI + maxSpan);
      ctx.stroke();

      // Respaldo no reflectante (achurado)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.5;
      for (let a = -maxSpan; a <= maxSpan; a += 0.08) {
        const ang = state.type === 'concavo' ? a : Math.PI + a;
        const px = cxCirc + Math.cos(ang) * Rpx;
        const py = cy + Math.sin(ang) * Rpx;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 9, py - 6); ctx.stroke();
      }
      ctx.restore();

      // Plano tangente paraxial en V (sutil)
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(vx, 18); ctx.lineTo(vx, hgt - 18); ctx.stroke();
      ctx.restore();

      // Puntos V, F, C
      const pts = [
        { x: vx, lbl: 'V', col: '#e2e8f0' },
        { x: toX(res.f), lbl: 'F', col: '#38bdf8' },
        { x: toX(res.R), lbl: 'C', col: '#fbbf24' }
      ];
      pts.forEach((p) => {
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, cy, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = '800 12.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.lbl, p.x, cy + 18);
      });

      if (state.aberration) {
        // Rayos paralelos exactos contra la esfera real
        const hs = [-0.88, -0.68, -0.45, -0.22, 0.22, 0.45, 0.68, 0.88];
        hs.forEach((frac) => {
          const ry = cy + frac * Math.sin(maxSpan) * Rpx;
          const dy = ry - cy;
          const dx = Math.sqrt(Math.max(0, Rpx * Rpx - dy * dy));
          const hitX = state.type === 'concavo' ? cxCirc + dx : cxCirc - dx;
          drawRay(ctx, 16, ry, hitX, ry, '#fbbf24', false, 0.85);
          // Normal unitaria hacia el centro C
          const nx = (cxCirc - hitX) / Rpx, ny = (cy - ry) / Rpx;
          // Incidente va hacia (+1, 0). Reflejado: d - 2(d·n)n
          const dot = nx; // (1,0)·(nx,ny)
          const rx = 1 - 2 * dot * nx, ryDir = -2 * dot * ny;
          drawRay(ctx, hitX, ry, hitX + rx * 420, ry + ryDir * 420, '#22d3ee', false, 0.85);
          if (state.type === 'convexo') {
            drawRay(ctx, hitX, ry, hitX - rx * 280, ry - ryDir * 280, '#22d3ee', true, 0.5);
          }
        });
        hud.innerHTML = `<span class="hud-pill warn">Modo Aberración Esférica activo: observa que los rayos marginales cortan el eje más cerca del vértice que el foco paraxial F = ${fmt(res.f, 1)} cm.</span>`;
        statusBox.className = 'sim-status-box is-tir';
        statusBox.textContent = 'Fuera de la aproximación paraxial, un espejo esférico no reúne todos los rayos paralelos en un único punto; por eso los telescopios usan espejos parabólicos.';
        return;
      }

      // Objeto y su imagen paraxial
      const ox = toX(state.s), oy = toY(state.y);
      const fx = toX(res.f), cxPt = toX(res.R);
      const ix = Number.isFinite(res.sPrime) ? toX(res.sPrime) : null;
      const iy = Number.isFinite(res.yPrime) ? toY(res.yPrime) : null;

      // Rayo 1: paralelo al eje → reflejado pasa por F (o parece salir de F)
      if (state.rays.r1) {
        drawRay(ctx, ox, oy, vx, oy, '#22d3ee');
        const slope = (oy - cy) / (vx - fx);
        if (state.type === 'concavo') {
          drawRay(ctx, vx, oy, vx - 550, oy - slope * 550, '#22d3ee');
          if (res.sPrime < 0) drawRay(ctx, vx, oy, ix, iy, '#22d3ee', true, 0.65);
        } else {
          drawRay(ctx, vx, oy, vx - 550, oy - slope * 550, '#22d3ee');
          drawRay(ctx, vx, oy, fx, cy, '#22d3ee', true, 0.65);
        }
      }

      // Rayo 2: pasa por (o apunta a) F → sale paralelo
      if (state.rays.r2 && Math.abs(state.s - res.f) > 0.25) {
        const yHit2 = cy + ((oy - cy) * (vx - fx)) / (ox - fx);
        if (Math.abs(yHit2 - cy) < hgt * 1.4) {
          drawRay(ctx, ox, oy, vx, yHit2, '#4ade80');
          if (state.type === 'convexo') drawRay(ctx, vx, yHit2, fx, cy, '#4ade80', true, 0.55);
          drawRay(ctx, vx, yHit2, 10, yHit2, '#4ade80');
          if (res.sPrime < 0) drawRay(ctx, vx, yHit2, ix, yHit2, '#4ade80', true, 0.65);
        }
      }

      // Rayo 3: radial por C
      if (state.rays.r3 && Math.abs(state.s - res.R) > 0.25) {
        const yHit3 = cy + ((oy - cy) * (vx - cxPt)) / (ox - cxPt);
        if (Math.abs(yHit3 - cy) < hgt * 1.4) {
          drawRay(ctx, ox, oy, vx, yHit3, '#fbbf24');
          const dx = ox - vx, dy = oy - yHit3;
          drawRay(ctx, vx, yHit3, vx + dx * 2.5, yHit3 + dy * 2.5, '#fbbf24');
          if (res.sPrime < 0 || state.type === 'convexo') drawRay(ctx, vx, yHit3, cxPt, cy, '#fbbf24', true, 0.6);
        }
      }

      // Rayo 4: al vértice V
      if (state.rays.r4) {
        drawRay(ctx, ox, oy, vx, cy, '#f472b6');
        const slope4 = (oy - cy) / (vx - ox);
        drawRay(ctx, vx, cy, 10, cy + slope4 * (vx - 10), '#f472b6');
        if (res.sPrime < 0) drawRay(ctx, vx, cy, ix, iy, '#f472b6', true, 0.65);
      }

      // Dibujar Objeto (rosa) e Imagen (cian)
      drawArrowObj(ctx, ox, cy, oy, '#fb7185', 'Objeto');
      if (ix !== null && Number.isFinite(iy)) {
        drawArrowObj(ctx, ix, cy, iy, res.isReal ? '#22d3ee' : '#a78bfa', res.isReal ? 'Imagen Real' : 'Imagen Virtual');
      }

      hud.innerHTML =
        `<span class="hud-pill">f = <b>${fmt(res.f, 1)} cm</b></span>` +
        `<span class="hud-pill">s = <b>${fmt(state.s, 1)} cm</b></span>` +
        `<span class="hud-pill ${res.atFocus ? 'warn' : 'ok'}">s' = <b>${res.atFocus ? '∞' : fmt(res.sPrime, 2) + ' cm'}</b></span>` +
        `<span class="hud-pill">m = <b>${res.atFocus ? '∞' : fmt(res.m, 2)}</b></span>` +
        `<span class="hud-pill">${res.nature} · ${res.orientation} · ${res.sizeLabel}</span>`;

      statusBox.className = 'sim-status-box';
      statusBox.innerHTML = `<strong>Ecuación:</strong> $\\frac{1}{${fmt(state.s,1)}} + \\frac{1}{s'} = \\frac{1}{${fmt(res.f,1)}}$ → $s' = ${res.atFocus ? '\\infty' : fmt(res.sPrime,2) + '\\text{ cm}'}$. Arrastra el objeto rosa directamente sobre el eje.`;
      Opt.Tex.renderElement(statusBox);
    }

    let dragging = false;
    function handlePointer(e) {
      if (state.aberration) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const { vx, cy, pxPerCm } = getGeom(rect.width, rect.height);
      state.s = clamp(Math.round(((vx - x) / pxPerCm) * 2) / 2, 3, 60);
      state.y = clamp(Math.round(((cy - y) / pxPerCm) * 2) / 2, 2, 12);
      syncSliders();
      draw();
    }

    canvas.addEventListener('pointerdown', (e) => { dragging = true; canvas.setPointerCapture(e.pointerId); handlePointer(e); });
    canvas.addEventListener('pointermove', (e) => { if (dragging) handlePointer(e); });
    canvas.addEventListener('pointerup', () => { dragging = false; });

    const ro = new ResizeObserver(() => draw());
    ro.observe(canvas);
    draw();

    return { destroy() { ro.disconnect(); } };
  };
})(window);
