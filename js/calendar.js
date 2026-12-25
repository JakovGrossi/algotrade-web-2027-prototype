/* The calendar: 18 weekly candles from 11 January, then the last week as seven daily ones.
   Everything is laid out in whole cells of the pixel grid, for both the WebGL landing
   and the still version. */
export const WEEKS = 18, DAYS = 7;

const WHITE = 1, ORANGE = 2;
// A rising candle is orange, like the arrow in the logo; a falling one is white.
const OPEN = 6;
const CLOSE = [19, 11, 26, 35, 24, 31, 20, 36, 28, 45, 54, 42, 34, 47, 40, 56, 67, 58, 46, 62, 74, 63, 71, 83, 97];
const UPPER = [3, 5, 4, 7, 3, 6, 2, 5, 3, 3, 6, 4, 3, 7, 2, 4, 6, 3, 4, 5, 6, 3, 7, 4, 2];
const LOWER = [4, 3, 6, 3, 5, 2, 6, 4, 5, 4, 2, 3, 7, 3, 5, 3, 2, 6, 7, 3, 4, 6, 3, 5, 4];

const oddBelow = (n) => { const f = Math.max(1, Math.floor(n)); return f % 2 ? f : f - 1; };

/** Plot rectangle in CSS px relative to the canvas -> places in cells, counted from the top left. */
export function layout(rect, cell) {
  const left = Math.round(rect.left / cell), base = Math.round((rect.top + rect.height) / cell) - 1;
  // 19 levels, one for each ring gap of the funnel
  const width = Math.floor(rect.width / cell) - 1, height = Math.floor((rect.height / cell - 1) / 19) * 19, top = base - height;
  const week = Math.max(3, Math.floor((width * (width < 200 ? 0.47 : 0.52)) / WEEKS));
  const day = Math.floor((width - week * WEEKS) / DAYS);
  const total = week * WEEKS + day * DAYS;
  const y = (v) => base - Math.round((v / 100) * (height - 2));
  const columns = CLOSE.map((close, i) => {
    const open = i ? CLOSE[i - 1] : OPEN, daily = i >= WEEKS, span = daily ? day : week;
    const x0 = left + (daily ? week * WEEKS + (i - WEEKS) * day : i * week);
    // never wider than the shortest bodies are tall
    const body = oddBelow(Math.min(span * (daily ? 0.44 : 0.8), height * 0.1)), x = x0 + 1 + Math.floor((span - 1 - body) / 2);
    const hi = Math.max(open, close), lo = Math.min(open, close);
    const wick = body > 1; // at one pixel wide a wick would only lengthen the body
    return {
      column: x0, span, x, body, tint: close > open ? ORANGE : WHITE,
      top: y(hi), bottom: Math.max(y(lo), y(hi) + 1),
      high: y(wick ? Math.min(100, hi + UPPER[i]) : hi), low: Math.min(base, y(wick ? lo - LOWER[i] : lo)),
    };
  });
  return { left, top, base, week, day, total, height, columns };
}

/** The same places in clip units, for the shader. */
export function toClip(plan, w, h) {
  const X = (c) => (c / w) * 2 - 1, Y = (c) => 1 - (c / h) * 2;
  return {
    // half a cell in, so every line fills one cell instead of straddling two
    plot: [X(plan.left + 0.5), Y(plan.base + 0.5), X(plan.left + plan.total + 0.5), Y(plan.top + 0.5)],
    cols: [WEEKS, (plan.week * WEEKS) / plan.total],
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
    g.fillStyle = c.tint === ORANGE ? '#fc5837' : '#f2f2f2';
    g.fillRect(c.x + (c.body - 1) / 2 + dx, c.high + dy, 1, c.low - c.high);
    g.fillRect(c.x + dx, c.top + dy, c.body, c.bottom - c.top);
  }
}
