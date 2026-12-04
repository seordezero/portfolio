// Slow field of contour lines: sums of sines sampled on a grid, drawn as level curves.
const c = document.querySelector<HTMLCanvasElement>("canvas.field");
if (c) start(c);

function start(c: HTMLCanvasElement) {
const g = c.getContext("2d")!;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let w = 0, h = 0, dpr = 1;
const size = () => { dpr = Math.min(devicePixelRatio, 2); w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; };
const f = (x: number, y: number, t: number) =>
  Math.sin(x * 0.0042 + t * 0.6) + Math.sin(y * 0.0051 - t * 0.4) + Math.sin((x + y) * 0.0029 + t * 0.25) + Math.sin(Math.hypot(x - w * 0.7, y - h * 0.3) * 0.006 - t * 0.5);
const draw = (t: number) => {
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  g.strokeStyle = "rgba(17,17,17,0.16)"; g.lineWidth = 0.8;
  const s = 14, cols = Math.ceil(w / s) + 1, rows = Math.ceil(h / s) + 1;
  const v = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) v[j * cols + i] = f(i * s, j * s, t);
  g.beginPath();
  for (let lvl = -3; lvl <= 3; lvl += 0.5) {
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = v[j * cols + i] - lvl, b = v[j * cols + i + 1] - lvl, d = v[(j + 1) * cols + i] - lvl, e = v[(j + 1) * cols + i + 1] - lvl;
      const pts: number[] = [];
      const edge = (p: number, q: number, x0: number, y0: number, x1: number, y1: number) => {
        if ((p > 0) !== (q > 0)) { const k = p / (p - q); pts.push(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k); }
      };
      const x = i * s, y = j * s;
      edge(a, b, x, y, x + s, y); edge(b, e, x + s, y, x + s, y + s); edge(d, e, x, y + s, x + s, y + s); edge(a, d, x, y, x, y + s);
      if (pts.length >= 4) { g.moveTo(pts[0], pts[1]); g.lineTo(pts[2], pts[3]); }
    }
  }
  g.stroke();
};
size(); addEventListener("resize", () => { size(); draw(performance.now() / 8000); });
if (still) draw(0);
else { let last = 0; const loop = (ms: number) => { if (ms - last > 66) { draw(ms / 8000); last = ms; } requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}

