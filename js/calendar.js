/* The calendar: 25 candles of the same width, spread evenly over the 133 days from 11 January to 23 May,
   so a place along the plot is a date. Laid out in smooth CSS pixels at full screen resolution,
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

// On a phone time runs down the screen and the price to the right. Neighbouring candles are merged there,
// so the bars are thin with room around them and fewer are grey: the first of the 25 that goes into each bar.
const FIRST_OF = [0, 1, 4, 7, 9, 10, 11, 12, 15, 18, 21, 23, 24];
/** The bar that candle i is part of. */
export const barOf = (i) => FIRST_OF.findLastIndex((f) => f <= i);

/** Plot rectangle in CSS px relative to the stage -> smooth positions in CSS px, counted from the top left. */
export function layout(rect) {
  const left = Math.round(rect.left), base = Math.round(rect.top + rect.height) - 1;
  const total = Math.max(COUNT * 4, Math.round(rect.width)), height = Math.max(40, Math.round(rect.height) - 2), top = base - height;
  const span = total / COUNT;
  const body = Math.max(4, Math.min(Math.round(span * 0.42), Math.round(height * 0.11), 18));
  const y = (v) => base - (v / 100) * (height - 4);
  const columns = CLOSE.map((close, i) => {
    const open = i ? CLOSE[i - 1] : OPEN, cx = left + (i + 0.5) * span;
    const hi = Math.max(open, close), lo = Math.min(open, close);
    const barTop = y(hi), barBottom = Math.max(y(lo), barTop + 2);
    return {
      column: left + i * span, span, cx, x: cx - body / 2, body, tint: tintOf(i),
      top: barTop, bottom: barBottom,
      high: y(Math.min(100, hi + UPPER[i])), low: Math.min(base, y(lo - LOWER[i])),
    };
  });
  return { left, top, base, span, total, height, columns };
}

/** The phone's plot: rows instead of columns. The base line stands at the left. */
export function layoutDown(rect) {
  const left = Math.round(rect.left), top = Math.round(rect.top), rows = FIRST_OF.length;
  const width = Math.max(40, Math.round(rect.width)), total = Math.max(rows * 6, Math.round(rect.height));
  const pitch = total / rows, thick = Math.max(4, Math.min(Math.round(pitch * 0.32), 10));
  const x = (v) => left + 2 + (Math.min(Math.max(v, 0), 100) / 100) * (width - 4);
  const columns = FIRST_OF.map((first, g) => {
    const last = (FIRST_OF[g + 1] ?? COUNT) - 1, open = first ? CLOSE[first - 1] : OPEN, close = CLOSE[last];
    const hi = Math.max(open, close), lo = Math.min(open, close);
    let high = hi, low = lo;
    for (let i = first; i <= last; i++) {
      const o = i ? CLOSE[i - 1] : OPEN;
      high = Math.max(high, Math.max(o, CLOSE[i]) + UPPER[i]); low = Math.min(low, Math.min(o, CLOSE[i]) - LOWER[i]);
    }
    const cy = top + (g + 0.5) * pitch, from = x(lo), to = Math.max(x(hi), from + 2);
    return {
      row: cy - thick / 2, cy, thick, tint: tintOf(first),
      from, to, low: x(low), high: Math.max(x(high), to),
    };
  });
  return { down: true, left, top, width, pitch, total, columns };
}

/** The same places in clip units, for the shader. */
export function toClip(plan, vw, vh) {
  const X = (px) => (px / vw) * 2 - 1, Y = (px) => 1 - (px / vh) * 2;
  if (plan.down) return {
    down: true,
    plot: [X(plan.left + 0.5), Y(plan.top + plan.total), X(plan.left + plan.width), Y(plan.top)],
    cols: [18, 18 / COUNT],
    items: plan.columns.map((c) => ({
      x: Y(c.cy), half: c.thick / vh, tint: c.tint,
      bottom: X(c.from), top: X(c.to), low: X(c.low), high: X(c.high),
    })),
  };
  return {
    down: false,
    plot: [X(plan.left), Y(plan.base - 0.5), X(plan.left + plan.total), Y(plan.top)],
    cols: [18, 18 / COUNT],
    items: plan.columns.map((c) => ({
      x: X(c.cx), half: c.body / vw, tint: c.tint,
      bottom: Y(c.bottom), top: Y(c.top), low: Y(c.low), high: Y(c.high),
    })),
  };
}

/** Still version, on a high-DPI 2D canvas. */
export function drawStill(canvas, plan) {
  const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
  if (plan.down) {
    const w = plan.width + 1, h = plan.total;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.dataset.cssW = w; canvas.dataset.cssH = h;
    const g = canvas.getContext('2d'), dx = -plan.left, dy = -plan.top;
    g.scale(dpr, dpr);
    g.fillStyle = '#2e2e2e';
    for (const r of [3, 7, 11, 15, 19]) g.fillRect(Math.round((plan.width * r) / 19), 0, 1, plan.total);
    g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, 1, plan.total);
    for (const c of plan.columns) {
      g.fillStyle = ['#6e6e6e', '#f2f2f2', '#fc5837'][c.tint];
      g.fillRect(c.low + dx, Math.round(c.cy + dy) - 0.75, c.high - c.low, 1.5);
      g.fillRect(c.from + dx, c.row + dy, c.to - c.from, c.thick);
    }
    return;
  }
  const w = plan.total + 1, h = plan.height + 1;
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  canvas.dataset.cssW = w; canvas.dataset.cssH = h;
  const g = canvas.getContext('2d'), dx = -plan.left, dy = -plan.top;
  g.scale(dpr, dpr);
  g.fillStyle = '#2e2e2e';
  for (const r of [3, 7, 11, 15, 19]) g.fillRect(0, Math.round(plan.height - (plan.height * r) / 19), plan.total, 1);
  g.fillStyle = '#7a7a7a'; g.fillRect(0, plan.height, plan.total + 1, 1);
  for (const c of plan.columns) {
    g.fillStyle = ['#6e6e6e', '#f2f2f2', '#fc5837'][c.tint];
    g.fillRect(Math.round(c.cx + dx) - 0.75, c.high + dy, 1.5, c.low - c.high);
    g.fillRect(c.x + dx, c.top + dy, c.body, c.bottom - c.top);
  }
}
