/* js/simulators/mini-demos.js — Demostraciones interactivas breves incrustadas en las hojas teóricas */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const { h, fmt, clamp } = Opt.util;
  const { RAD, DEG } = Opt.Physics;

  function makeMiniShell(title, canvas, ctrl) {
    return h('div', { class: 'mini-demo' },
      h('div', { class: 'mini-demo-head' },
        h('span', { class: 'mini-demo-title' }, '⚡ Demo interactiva · ' + title)
      ),
      h('div', { class: 'mini-demo-body' }, canvas, ctrl)
    );
  }

  /** Demo 1: Principio de Fermat (tiempo mínimo de viaje entre dos medios) */
  function demoFermat(host) {
    const canvas = h('canvas', { 'aria-label': 'Demostración interactiva del Principio de Fermat' });
    const ctrl = h('div', { class: 'mini-demo-ctrl' });
    const state = { xCross: 0.45, n1: 1.0, n2: 1.5 };

    const info = h('div', { style: 'font-size:12.5px;line-height:1.5' });
    const xSlider = h('input', { type: 'range', min: 0.1, max: 0.9, step: 0.005, value: state.xCross });
    const btnOpt = h('button', { type: 'button', class: 'pbtn primary', style: 'min-height:34px;font-size:12.5px' }, 'Ir al tiempo mínimo (Snell)');

    // Coordenadas normalizadas: A=(0.15, 0.18), B=(0.85, 0.82), interfaz en y=0.50
    const A = { x: 0.15, y: 0.18 }, B = { x: 0.85, y: 0.82 }, ym = 0.50;
    function opticalTime(x) {
      const d1 = Math.hypot(x - A.x, ym - A.y);
      const d2 = Math.hypot(B.x - x, B.y - ym);
      return state.n1 * d1 + state.n2 * d2; // proporcional a c·t
    }
    function findOptimalX() {
      let bestX = 0.5, bestT = 1e9;
      for (let x = 0.1; x <= 0.9; x += 0.001) {
        const t = opticalTime(x);
        if (t < bestT) { bestT = t; bestX = x; }
      }
      return bestX;
    }

    function draw() {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(g.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = r.width, hh = r.height;

      ctx.fillStyle = '#0b1222';
      ctx.fillRect(0, 0, w, hh);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.fillRect(0, hh * ym, w, hh * (1 - ym));
      ctx.strokeStyle = '#94a3b8';
      ctx.beginPath(); ctx.moveTo(0, hh * ym); ctx.lineTo(w, hh * ym); ctx.stroke();

      const xOpt = findOptimalX();
      const px = state.xCross * w, py = hh * ym;
      const ax = A.x * w, ay = A.y * hh, bx = B.x * w, by = B.y * hh;

      // Camino óptimo sutil
      ctx.save();
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.45)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(xOpt * w, py); ctx.lineTo(bx, by); ctx.stroke();
      ctx.restore();

      // Camino actual
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(px, py); ctx.lineTo(bx, by); ctx.stroke();

      [[ax, ay, 'A (emisor)', '#fb7185'], [bx, by, 'B (destino)', '#38bdf8'], [px, py, 'P (cruce)', '#fbbf24']].forEach(([x, y, lbl, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(x, y, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 11.5px sans-serif';
        ctx.fillText(lbl, x + 9, y + 4);
      });

      const th1 = Math.atan2(px - ax, py - ay) * RAD;
      const th2 = Math.atan2(bx - px, by - py) * RAD;
      const s1 = state.n1 * Math.sin(th1 * DEG);
      const s2 = state.n2 * Math.sin(th2 * DEG);
      const tCur = opticalTime(state.xCross);
      const isMin = Math.abs(s1 - s2) < 0.02;

      info.innerHTML =
        `<b>Camino óptico L = n₁d₁ + n₂d₂:</b> ${fmt(tCur, 3)}<br>` +
        `n₁·sen θ₁ = <b>${fmt(s1, 3)}</b><br>` +
        `n₂·sen θ₂ = <b>${fmt(s2, 3)}</b><br>` +
        `<span style="color:${isMin ? '#16a34a' : '#d97706'};font-weight:700">${isMin ? '✓ ¡Mínimo temporal alcanzado (Ley de Snell)!' : 'Mueve P hasta igualar n₁senθ₁ = n₂senθ₂'}</span>`;
    }

    xSlider.oninput = () => { state.xCross = parseFloat(xSlider.value); draw(); };
    btnOpt.onclick = () => { state.xCross = findOptimalX(); xSlider.value = state.xCross; draw(); };
    ctrl.append(h('label', { style: 'font-weight:700' }, 'Posición del cruce P:'), xSlider, btnOpt, info);

    let drag = false;
    canvas.addEventListener('pointerdown', (e) => { drag = true; const r = canvas.getBoundingClientRect(); state.xCross = clamp((e.clientX - r.left) / r.width, 0.1, 0.9); xSlider.value = state.xCross; draw(); });
    canvas.addEventListener('pointermove', (e) => { if (!drag) return; const r = canvas.getBoundingClientRect(); state.xCross = clamp((e.clientX - r.left) / r.width, 0.1, 0.9); xSlider.value = state.xCross; draw(); });
    canvas.addEventListener('pointerup', () => { drag = false; });

    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    host.appendChild(makeMiniShell('Principio de Fermat (tiempo mínimo)', canvas, ctrl));
    draw();
    return { destroy: () => ro.disconnect() };
  }

  /** Demo 2: Profundidad aparente bajo el agua */
  function demoAparente(host) {
    const canvas = h('canvas', { 'aria-label': 'Demostración de profundidad aparente' });
    const ctrl = h('div', { class: 'mini-demo-ctrl' });
    const state = { n2: 1.333, depth: 2.0 };
    const info = h('div', { style: 'font-size:12.5px;line-height:1.5' });

    const slN = h('input', { type: 'range', min: 1.1, max: 2.0, step: 0.01, value: state.n2 });
    const slD = h('input', { type: 'range', min: 0.5, max: 4.0, step: 0.1, value: state.depth });

    function draw() {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(g.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = r.width, hh = r.height;

      ctx.fillStyle = '#0b1222'; ctx.fillRect(0, 0, w, hh);
      const ySurf = hh * 0.36;
      ctx.fillStyle = 'rgba(14, 165, 233, 0.25)';
      ctx.fillRect(0, ySurf, w, hh - ySurf);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, ySurf); ctx.lineTo(w, ySurf); ctx.stroke();

      const scale = (hh * 0.52) / 4.0;
      const ox = w * 0.36;
      const yReal = ySurf + state.depth * scale;
      const dApp = state.depth / state.n2;
      const yApp = ySurf + dApp * scale;

      const xHit = ox + 70;
      // Rayo real desde objeto hasta superficie y ojo
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ox, yReal); ctx.lineTo(xHit, ySurf); ctx.lineTo(xHit + 85, ySurf - 62); ctx.stroke();
      // Prolongación virtual hacia imagen aparente
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#a78bfa';
      ctx.beginPath(); ctx.moveTo(xHit, ySurf); ctx.lineTo(ox, yApp); ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(ox, yReal, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a78bfa'; ctx.beginPath(); ctx.arc(ox, yApp, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; ctx.font = '700 12px sans-serif';
      ctx.fillText(`Objeto real (d = ${fmt(state.depth, 1)} m)`, ox + 12, yReal + 4);
      ctx.fillStyle = '#c4b5fd';
      ctx.fillText(`Imagen aparente (d' = ${fmt(dApp, 2)} m)`, ox + 12, yApp + 4);

      info.innerHTML = `Índice del líquido: <b>n = ${fmt(state.n2, 2)}</b><br>Profundidad real: <b>${fmt(state.depth, 1)} m</b><br>Profundidad aparente: <b>${fmt(dApp, 2)} m</b>`;
    }

    slN.oninput = () => { state.n2 = parseFloat(slN.value); draw(); };
    slD.oninput = () => { state.depth = parseFloat(slD.value); draw(); };
    ctrl.append(h('label', { style: 'font-weight:700' }, 'Índice del medio (n):'), slN, h('label', { style: 'font-weight:700' }, 'Profundidad real (d):'), slD, info);

    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    host.appendChild(makeMiniShell('Profundidad aparente (observación casi normal)', canvas, ctrl));
    draw();
    return { destroy: () => ro.disconnect() };
  }

  Opt.mountMiniDemo = function (id, host) {
    if (id === 'fermat') return demoFermat(host);
    if (id === 'aparente') return demoAparente(host);
    return null;
  };
})(window);
