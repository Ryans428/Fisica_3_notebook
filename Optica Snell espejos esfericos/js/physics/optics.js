/* js/physics/optics.js — Motor físico exacto para Ley de Snell, Fresnel, Prismas, Fibra Óptica y Espejos Esféricos */
(function (g) {
  'use strict';
  const Opt = (g.Opt = g.Opt || {});
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const C_VAC = 299792458; // m/s

  const MEDIA = [
    { id: 'vacio', name: 'Vacío', n: 1.0000, color: '#0f172a' },
    { id: 'aire', name: 'Aire (STP)', n: 1.0003, color: '#1e293b' },
    { id: 'hielo', name: 'Hielo', n: 1.309, color: '#0ea5e9' },
    { id: 'agua', name: 'Agua (20 °C)', n: 1.333, color: '#0284c7' },
    { id: 'etanol', name: 'Etanol', n: 1.361, color: '#0d9488' },
    { id: 'cuarzo', name: 'Cuarzo fundido', n: 1.458, color: '#6366f1' },
    { id: 'crown', name: 'Vidrio Crown', n: 1.520, color: '#3b82f6' },
    { id: 'policarbonato', name: 'Policarbonato', n: 1.586, color: '#8b5cf6' },
    { id: 'flint', name: 'Vidrio Flint denso', n: 1.650, color: '#7c3aed' },
    { id: 'zafiro', name: 'Zafiro', n: 1.770, color: '#2563eb' },
    { id: 'diamante', name: 'Diamante', n: 2.417, color: '#ec4899' }
  ];

  /** Calcula refracción de Snell, ángulo crítico y reflectancia promedio de Fresnel (luz no polarizada). */
  function solveSnell(n1, n2, theta1Deg) {
    const t1 = Math.max(0, Math.min(89.9, theta1Deg)) * DEG;
    const sin2 = (n1 / n2) * Math.sin(t1);
    const hasCritical = n1 > n2;
    const criticalDeg = hasCritical ? Math.asin(n2 / n1) * RAD : null;

    if (sin2 >= 1 - 1e-9) {
      return {
        theta1Deg,
        theta2Deg: null,
        tir: true,
        criticalDeg,
        R: 1,
        T: 0,
        v1: C_VAC / n1,
        v2: C_VAC / n2
      };
    }

    const t2 = Math.asin(Math.max(-1, Math.min(1, sin2)));
    const c1 = Math.cos(t1), c2 = Math.cos(t2);
    const rs = Math.pow((n1 * c1 - n2 * c2) / (n1 * c1 + n2 * c2), 2);
    const rp = Math.pow((n1 * c2 - n2 * c1) / (n1 * c2 + n2 * c1), 2);
    const R = 0.5 * (rs + rp);

    return {
      theta1Deg,
      theta2Deg: t2 * RAD,
      tir: false,
      criticalDeg,
      R,
      T: 1 - R,
      v1: C_VAC / n1,
      v2: C_VAC / n2
    };
  }

  /** Resuelve el paso de un rayo por un prisma simétrico de ángulo apical A_deg. */
  function solvePrism(nOut, nPrism, apexDeg, theta1Deg) {
    const t1 = theta1Deg * DEG;
    const A = apexDeg * DEG;
    const sin1p = (nOut / nPrism) * Math.sin(t1);
    if (Math.abs(sin1p) >= 1) return { blocked: true };
    const t1p = Math.asin(sin1p);
    const t2p = A - t1p;
    const sin2 = (nPrism / nOut) * Math.sin(t2p);
    if (Math.abs(sin2) >= 1) {
      return {
        theta1Deg,
        theta1pDeg: t1p * RAD,
        theta2pDeg: t2p * RAD,
        theta2Deg: null,
        tirInside: true,
        deviationDeg: null
      };
    }
    const t2 = Math.asin(sin2);
    const dev = (t1 + t2 - A) * RAD;
    return {
      theta1Deg,
      theta1pDeg: t1p * RAD,
      theta2pDeg: t2p * RAD,
      theta2Deg: t2 * RAD,
      tirInside: false,
      deviationDeg: dev
    };
  }

  /** Resuelve la ecuación paraxial de espejos esféricos: 1/s + 1/s' = 1/f con f = R/2. */
  function solveMirror(type, Rabs, s, y) {
    const sign = type === 'concavo' ? 1 : -1;
    const R = sign * Math.abs(Rabs);
    const f = R / 2;
    if (Math.abs(s - f) < 1e-6) {
      return {
        type, R, f, s, y,
        sPrime: Infinity,
        m: Infinity,
        yPrime: Infinity,
        atFocus: true,
        nature: 'Sin imagen (rayos emergen paralelos al infinito)',
        orientation: '—',
        sizeLabel: '—'
      };
    }
    const sPrime = (s * f) / (s - f);
    const m = -sPrime / s;
    const yPrime = m * y;
    const isReal = sPrime > 0;
    const isUpright = m > 0;
    const absM = Math.abs(m);
    let sizeLabel = 'Igual tamaño';
    if (Math.abs(absM - 1) > 0.03) sizeLabel = absM > 1 ? 'Aumentada (mayor)' : 'Reducida (menor)';
    return {
      type, R, f, s, y,
      sPrime, m, yPrime,
      atFocus: false,
      isReal,
      nature: isReal ? 'Real (delante del espejo)' : 'Virtual (detrás del espejo)',
      orientation: isUpright ? 'Derecha' : 'Invertida',
      sizeLabel
    };
  }

  Opt.Physics = { C_VAC, DEG, RAD, MEDIA, solveSnell, solvePrism, solveMirror };
})(window);
