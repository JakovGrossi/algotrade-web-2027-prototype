/* The calendar: 18 weekly candles from 11 January, then the last week as seven daily ones.
   Everything is laid out in whole cells of the pixel grid, for both the WebGL landing
   and the still version. */
export const WEEKS = 18, DAYS = 7;

const GREY = 0, WHITE = 1, ORANGE = 2;
const CLOSE = [21, 17, 25, 30, 26, 33, 28, 39, 35, 47, 42, 48, 44, 51, 56, 50, 58, 54, 61, 57, 65, 72, 68, 84, 97];
const KEY = { 0: ORANGE, 7: ORANGE, 9: ORANGE, 18: WHITE, 19: WHITE, 20: WHITE, 21: WHITE, 22: WHITE, 23: ORANGE, 24: ORANGE };
const WICK = [3, 2, 4, 2, 5, 2, 3, 4, 2, 3, 5, 2, 3, 4, 2, 5, 3, 2, 4, 3, 2, 5, 3, 3, 2];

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
    const open = i ? CLOSE[i - 1] : 11, daily = i >= WEEKS, span = daily ? day : week;
    const x0 = left + (daily ? week * WEEKS + (i - WEEKS) * day : i * week);
    const body = oddBelow(span * (daily ? 0.5 : 0.62)), x = x0 + 1 + Math.floor((span - 1 - body) / 2);
    const hi = Math.max(open, close), lo = Math.min(open, close);
    const wick = body > 1; // at one pixel wide a wick would only lengthen the body
    return {
      column: x0, span, x, body, tint: KEY[i] ?? GREY,
      top: y(hi), bottom: Math.max(y(lo), y(hi) + 1),
      high: y(wick ? Math.min(100, hi + WICK[i]) : hi), low: Math.min(base, y(wick ? lo - WICK[(i + 5) % 25] : lo)),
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
  for (const x of [...plan.columns.map((c) => c.column + dx), plan.total]) for (let y = 0; y < plan.height; y += 2) g.fillRect(x, y, 1, 1);
  for (const r of [3, 7, 11, 15, 19]) for (let x = 0; x < plan.total; x += 2) g.fillRect(x, plan.height - (plan.height * r) / 19, 1, 1);
  g.fillStyle = '#808080'; g.fillRect(0, plan.height, plan.total + 1, 1);
  for (const c of plan.columns) {
    g.fillStyle = '#b3b3b3';
    g.fillRect(c.x + (c.body - 1) / 2 + dx, c.high + dy, 1, c.low - c.high);
    g.fillStyle = ['#666666', '#f2f2f2', '#fc5837'][c.tint];
    g.fillRect(c.x + dx, c.top + dy, c.body, c.bottom - c.top);
  }
}
