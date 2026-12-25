import { LAND, CELL } from '../vendor/landing.js';
import { layout, toClip, drawStill, WEEKS } from './calendar.js';
import { MARK } from './mark.js';

const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const root = document.documentElement, clamp = (x) => Math.min(Math.max(x, 0), 1);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---- opening scene ------------------------------------------------------ */
const track = $('[data-track]'), stage = $('[data-stage]'), host = $('[data-host]');
const intro = $('[data-intro]'), dates = $('[data-dates]'), plot = $('[data-plot]'), still = $('[data-still]');
// Screens of scroll: into the hole, funnel, landing, then the calendar stands for a moment.
const FALL = 0.6, HAND = 0.75, SETTLE = 0.65, HOLD = 0.35;
let scene = null, screenH = 0;

const live = () => root.classList.contains('is-live');

function measure() {
  const vw = root.clientWidth, dpr = devicePixelRatio || 1;
  // The artwork is 331 cells wide at 1920 px. Cells stay whole device pixels.
  const cell = Math.max(1, Math.round(Math.min(Math.max(vw / 331, 3), 7) * dpr)) / dpr;
  root.style.setProperty('--cell', `${cell}px`);
  CELL.size = cell;
  screenH = stage.clientHeight;
  const w = Math.ceil(vw / cell), h = Math.ceil(screenH / cell);
  host.style.width = `${w * cell}px`; host.style.height = `${h * cell}px`;
  // The scene draws the logo, exactly where the page would have it.
  const at = $('h1 img', intro).getBoundingClientRect(), top = intro.getBoundingClientRect();
  // A little higher, because its lower edge swings, and with room to swing on a narrow screen.
  const wide = Math.min(at.width, vw * 0.86);
  LAND.mark = { x: (at.left - top.left + at.width / 2) / (w * cell), low: (at.bottom - top.top - wide * 0.03) / (h * cell), w: wide / (w * cell), h: at.height * wide / at.width / (h * cell) };

  const box = plot.getBoundingClientRect(), from = (live() ? stage : plot).getBoundingClientRect();
  const plan = layout({ left: box.left - from.left, top: box.top - from.top, width: box.width, height: box.height }, cell);
  const nudge = plan.left * cell - (box.left - from.left); // whole cells against the text column
  const middle = (c) => (c.x + c.body / 2 - plan.left) * cell + nudge;
  plan.columns.forEach((c, i) => {
    // the "Today" label (60 px wide) stands above every candle it would cover, on a stem down to its own
    const label = Math.max(30, middle(c));
    const top = Math.min(c.high, ...plan.columns.filter((o) => Math.abs(middle(o) - label) < 30 + o.body * cell / 2).map((o) => o.high));
    dates.style.setProperty(`--c${i}`, `${middle(c)}px`);
    dates.style.setProperty(`--h${i}`, `${(top - 1) * cell - (box.top - from.top)}px`);
    dates.style.setProperty(`--stem${i}`, `${(c.high - top + 1) * cell}px`);
  });
  dates.style.setProperty('--days', `${plan.week * WEEKS * cell + nudge}px`);
  dates.style.setProperty('--day', `${plan.day * cell}px`);
  if (live()) Object.assign(LAND, toClip(plan, w, h));
  else {
    drawStill(still, plan);
    still.style.marginTop = `${plan.top * cell}px`; still.style.width = `${still.width * cell}px`; still.style.height = `${still.height * cell}px`;
  }
}

function follow() {
  if (!live()) return;
  const y = -track.getBoundingClientRect().top / screenH;
  const fall = clamp(y / FALL), hand = clamp((y - FALL) / HAND), land = clamp((y - FALL - HAND) / SETTLE);
  LAND.target = land;
  scene?.hero.setScroll(fall, { handoff: hand, handoffScreens: HAND, fallScreens: FALL });
  const out = clamp(fall / 0.09), shown = clamp((land - 0.55) / 0.35);
  intro.style.opacity = 1 - out; intro.inert = out > 0.6;
  dates.style.opacity = shown;
}

function goStill() {
  scene?.destroy(); scene = null;
  root.classList.remove('is-live');
  intro.style.opacity = dates.style.opacity = ''; intro.inert = false;
  measure();
}

async function open() {
  measure();
  if (!live()) return;
  try {
    const { t: mountHero } = await import('../vendor/black-hole.js');
    const wide = root.clientWidth >= 720 && innerWidth > innerHeight; // upright tablets get the phone layout
    const tablet = !wide && root.clientWidth >= 720, low = innerHeight < 740;
    scene = mountHero(host, {
      debug: { scale: 1 }, reducedMotion: false, allowSoftware: true, expose: true, wordmarkSvg: MARK,
      params: {
        sublines: false, textGlow: 0, textD: 30, fallTextFrom: 0.2, fallTextTo: 0.5, logoW: 0.5,
        bhX: 0, bhY: low ? 0.46 : wide ? 0.4 : 0.36, fov: wide ? (low ? 0.52 : 0.4) : tablet ? 0.5 : 0.6, heroEl: 11, roll: -7,
        dust: 0, nebula: 0, stars: 0.9, grain: 0, bloom: 0.12, vignette: 0.25, diskGain: 4,
        introDur: 4,
      },
    });
    const { ok } = await scene.hero.ready;
    if (!ok) goStill();
    else if (scrollY > screenH * 0.2) scene.hero.skipIntro(); // opened further down, e.g. at #dates
  } catch (e) { console.warn('[scene] still version', e); goStill(); }
}

addEventListener('scroll', follow, { passive: true });
new ResizeObserver(() => { measure(); scene?.hero.resize(); follow(); }).observe(stage);
calm.addEventListener('change', () => { if (calm.matches && live()) goStill(); });
document.fonts?.ready.then(() => { measure(); scene?.hero.resize(); follow(); });
open().then(follow);

/* ---- links into the page -------------------------------------------------- */
const toDates = () => scrollTo({ top: track.offsetTop + (FALL + HAND + SETTLE + 0.1) * screenH });
if (location.hash === '#dates' && live()) addEventListener('load', toDates);
$$('a[href="#dates"]').forEach((a) => a.addEventListener('click', (e) => {
  if (!live()) return;
  e.preventDefault();
  toDates();
  dates.focus({ preventScroll: true });
  history.replaceState(null, '', '#dates');
}));

const menu = $('[data-menu]');
menu.addEventListener('click', (e) => { if (e.target.closest('nav a')) menu.open = false; });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });

/* ---- applications: what the main button does today ------------------------- */
const OPENS = new Date('2027-01-11T00:00:00+01:00'), CLOSES = new Date('2027-03-02T00:00:00+01:00');
const APPLY_URL = ''; // put the application form here before 11 January
// ?today=2027-03-10 shows the page as it will be on that day
const asked = new URLSearchParams(location.search).get('today');
const now = /^\d{4}-\d\d-\d\d$/.test(asked) ? new Date(`${asked}T12:00:00+01:00`) : new Date(), state = now < OPENS ? 'soon' : now < CLOSES ? 'open' : 'closed';

const ICS = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AlgoTrade//2027//EN', 'BEGIN:VEVENT',
  'UID:applications-open-2027@algotrade.hr', 'DTSTAMP:20261225T000000Z',
  'DTSTART;VALUE=DATE:20270111', 'DTEND;VALUE=DATE:20270112',
  'SUMMARY:AlgoTrade 2027 applications open', 'URL:https://algotrade.hr',
  'DESCRIPTION:Apply at algotrade.hr. Applications close on 1 March 2027.',
  'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:AlgoTrade 2027 applications open', 'TRIGGER:PT9H', 'END:VALARM',
  'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');

for (const a of $$('[data-apply]')) {
  if (state === 'soon') {
    a.href = URL.createObjectURL(new Blob([ICS], { type: 'text/calendar' }));
    a.download = 'algotrade-2027-applications-open.ics';
  } else if (state === 'open') {
    a.textContent = 'Apply'; a.href = APPLY_URL || 'mailto:info@algotrade.hr?subject=AlgoTrade%202027%20application';
  } else a.hidden = true;
}
$$('[data-apply-note]').forEach((el) => {
  el.hidden = state === 'soon';
  if (state === 'open') el.textContent = 'Applications are open until 1 March';
  if (state === 'closed') el.textContent = 'Applications are closed';
});

/* Days are counted in Zagreb time. */
const days = (to) => {
  const today = new Date(now.toLocaleDateString('en-CA', { timeZone: 'Europe/Zagreb' }));
  return Math.round((new Date(to) - today) / 864e5);
};
const until = state === 'soon' ? OPENS : CLOSES, clock = $('[data-clock]'), started = Date.now();
$('[data-countdown]').textContent = state === 'soon' ? 'Applications open in' : state === 'open' ? 'Applications close in' : 'Applications are closed';
function count() {
  const s = Math.floor((until - now - (Date.now() - started)) / 1000);
  if (s < 0) { location.reload(); return; } // the button and the text change at that moment
  [['d', Math.floor(s / 86400)], ['h', Math.floor(s / 3600) % 24], ['m', Math.floor(s / 60) % 60], ['s', s % 60]].forEach(([k, n], i) => {
    const el = $(`[data-${k}]`, clock);
    el.textContent = i ? String(n).padStart(2, '0') : n;
    el.nextElementSibling.textContent = ['day', 'hour', 'minute', 'second'][i] + (n === 1 ? '' : 's');
  });
  setTimeout(count, 1000 - ((Date.now() - started) % 1000));
}
if (state !== 'closed') { clock.hidden = false; count(); }
if (state !== 'soon') $('[data-notify-note]').hidden = true;

/* The candle we are in now: a week until 16 May, then a day. */
const since = -days('2027-01-11'), current = since < WEEKS * 7 ? Math.floor(since / 7) : WEEKS + since - WEEKS * 7;
if (current >= 0 && current < 25) {
  const tag = $('[data-today]');
  tag.style.setProperty('--today-x', `var(--c${current})`); tag.style.setProperty('--today-y', `var(--h${current})`); tag.style.setProperty('--stem', `var(--stem${current})`);
  tag.hidden = false;
}

/* ---- where we are, in the menu --------------------------------------------- */
const sections = $$('main > section'), links = $$('nav a[href^="#"]');
let here = null, queued = false;
function locate() {
  queued = false;
  const line = Math.min(innerHeight * 0.45, 300);
  let id = '';
  if (track.getBoundingClientRect().bottom > line) {
    if (live() ? LAND.target > 0.55 : dates.getBoundingClientRect().top < line) id = 'dates';
  } else if (scrollY + innerHeight > root.scrollHeight - 4) id = sections.at(-1).id;
  else id = sections.findLast((s) => s.getBoundingClientRect().top <= line)?.id ?? '';
  if (id === here) return;
  here = id;
  for (const a of links) {
    if (a.getAttribute('href') === `#${id}`) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(locate); } }, { passive: true });
locate();
