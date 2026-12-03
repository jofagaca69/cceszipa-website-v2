// Curvas de nivel (manual p. 18): textura de fondo que recuerda los cerros de la sabana.
// Se generan como archivos .svg estáticos en el build (ver src/pages/curvas/[name].svg.ts).
type Centro = { x: number; y: number; rings: number; step: number; seed: number };

export const presets: Record<string, { color: string; centers: Centro[] }> = {
  hero: {
    color: '#F4ECB9',
    centers: [
      { x: 1180, y: 120, rings: 11, step: 46, seed: 1.3 },
      { x: 140, y: 760, rings: 8, step: 52, seed: 4.1 },
    ],
  },
  valores: {
    color: '#3A2F24',
    centers: [
      { x: 1250, y: 820, rings: 12, step: 48, seed: 2.2 },
      { x: 80, y: 60, rings: 6, step: 50, seed: 0.4 },
    ],
  },
  ruta: {
    color: '#F6CD86',
    centers: [{ x: 1260, y: 450, rings: 13, step: 44, seed: 3.3 }],
  },
};

function loop(cx: number, cy: number, r: number, seed: number) {
  const n = 40;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const k =
      1 +
      0.13 * Math.sin(3 * t + seed) +
      0.07 * Math.sin(5 * t + seed * 2.1) +
      0.035 * Math.sin(9 * t + seed * 0.7 + r * 0.004);
    pts.push([cx + Math.cos(t) * r * k * 1.25, cy + Math.sin(t) * r * k * 0.85]);
  }
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}

export function curvasSvg(name: string, width = 1440, height = 900) {
  const { color, centers } = presets[name];
  const paths: string[] = [];
  for (const c of centers) for (let i = 1; i <= c.rings; i++) paths.push(loop(c.x, c.y, i * c.step, c.seed + i * 0.18));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="${color}" stroke-width="1.6" vector-effect="non-scaling-stroke">${paths
    .map((d) => `<path d="${d}" vector-effect="non-scaling-stroke"/>`)
    .join('')}</g></svg>`;
}
