/* The calendar: 25 candles of the same width, spread evenly over the 133 days from 11 January to 23 May,
   so a place along the plot is a date. Everything is laid out in whole cells of the pixel grid,
   for both the WebGL landing and the still version. */
export const COUNT = 25;
export const SPAN_DAYS = 133;

const GREY = 0, WHITE = 1, ORANGE = 2;
// Days counted from 11 January. Orange: applications open and close, results, and the days in Zagreb.
// White: the week of lectures. Every other candle is grey.
const KEY = [0, 49, 63, 131], LECTURES = [126];
const at = (day) => Math.floor((day * 25) / 133);
const tintOf = (i) => KEY.some((d) => at(d) === i) ? ORANGE : LECTURES.some((d) => at(d) === i) ? WHITE : GREY;
const OPEN = 6;
const CLOSE = [21, 11, 28, 38, 24, 32, 18, 36, 26, 46, 56, 40, 30, 45, 36, 54, 67, 55, 40, 59, 72, 58, 67, 81, 97];
const UPPER = [3, 5, 4, 7, 3, 6, 2, 5, 3, 3, 6, 4, 3, 7, 2, 4, 6, 3, 4, 5, 6, 3, 7, 4, 2];
const LOWER = [4, 3, 6, 3, 5, 2, 6, 4, 5, 4, 2, 3, 7, 3, 5, 3, 2, 6, 7, 3, 4, 6, 3, 5, 4];

const oddBelow = (n) => { const f = Math.max(1, Math.floor(n)); return f % 2 ? f : f - 1; };

/** Plot rectangle in CSS px relative to the canvas -> places in cells, counted from the top left. */
export function layout(rect, cell) {
  const left = Math.round(rect.left / cell), base = Math.round((rect.top + rect.height) / cell) - 1;
  // 19 levels, one for each ring gap of the funnel
  const width = Math.floor(rect.width / cell) - 1, height = Math.floor((rect.height / cell - 1) / 19) * 19, top = base - height;
  const span = Math.max(3, Math.floor(width / COUNT)), total = span * COUNT;
  const y = (v) => base - Math.round((v / 100) * (height - 2));
  const columns = CLOSE.map((close, i) => {
    const open = i ? CLOSE[i - 1] : OPEN, x0 = left + i * span;
    // never wider than the shortest bodies are tall
    const body = oddBelow(Math.min(span * (span < 6 ? 0.8 : 0.42), height * 0.1)), x = x0 + 1 + Math.floor((span - 1 - body) / 2);
    const hi = Math.max(open, close), lo = Math.min(open, close);
    const wick = body > 1; // at one pixel wide a wick would only lengthen the body
    return {
      column: x0, span, x, body, tint: tintOf(i),
      top: y(hi), bottom: Math.max(y(lo), y(hi) + 1),
      high: y(wick ? Math.min(100, hi + UPPER[i]) : hi), low: Math.min(base, y(wick ? lo - LOWER[i] : lo)),
    };
  });
  return { left, top, base, span, total, height, columns };
}

/** The same places in clip units, for the shader. */
export function toClip(plan, w, h) {
  const X = (c) => (c / w) * 2 - 1, Y = (c) => 1 - (c / h) * 2;
  return {
    // half a cell in, so every line fills one cell instead of straddling two
    plot: [X(plan.left + 0.5), Y(plan.base + 0.5), X(plan.left + plan.total + 0.5), Y(plan.top + 0.5)],
    cols: [18, 18 / COUNT],
    items: plan.columns.map((c) => ({
      x: X(c.x + c.body / 2), half: c.body / w, tint: c.tint,
      bottom: Y(c.bottom), top: Y(c.top), low: Y(c.low), high: Y(c.high),
    })),
  };
}

/** Still version, on a 2D canvas with one pixel per cell. */
export function drawStill(canvas, plan) {
  canvas.width = plan.total + 1; canvas.height = plan.height + 1;
  const g = canvas.getContext('2d'), dx = -plan.left, dy = -plan.top;
  g.fillStyle = '#404040';
  // dotted, every other pixel
  for (const r of [3, 7, 11, 15, 19]) for (let x = 0; x < plan.total; x += 2) g.fillRect(x, plan.height - (plan.height * r) / 19, 1, 1);
  g.fillStyle = '#808080'; g.fillRect(0, plan.height, plan.total + 1, 1);
  for (const c of plan.columns) {
    g.fillStyle = ['#808080', '#f2f2f2', '#fc5837'][c.tint];
    g.fillRect(c.x + (c.body - 1) / 2 + dx, c.high + dy, 1, c.low - c.high);
    g.fillRect(c.x + dx, c.top + dy, c.body, c.bottom - c.top);
  }
}
