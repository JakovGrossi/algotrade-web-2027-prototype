import { LAND, CELL } from '../vendor/landing.js';
import { layout, layoutDown, barOf, toClip, drawStill, COUNT, SPAN_DAYS } from './calendar.js';
import { MARK } from './mark.js';

const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const root = document.documentElement, clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---- opening scene ------------------------------------------------------ */
const track = $('[data-track]'), stage = $('[data-stage]'), host = $('[data-host]');
const intro = $('[data-intro]'), dates = $('[data-dates]'), plot = $('[data-plot]'), still = $('[data-still]');
// Screens of scroll: into the hole, funnel, landing, then the calendar stands for a moment.
const SETTLE = 1.05, HOLD = 0.35, LOGO = 190.97624 / 34.164425;
let FALL = 0.86, HAND = 1.1; // scroll lengths in screens. The fall is the original's; the hand-over to the funnel is longer, to be seen
let scene = null, screenH = 0;

const live = () => root.classList.contains('is-live');

/* The original scene's framing: how large the logo is, how far under the hole, for how wide a view.
   The date and the button hang under the logo; the view widens only if they would not fit. */
function frame(vw) {
  const compact = vw < 720, size = LAND.sizes[compact ? 'compact' : 'wide'], logoH = size.logo / LOGO, above = 0.19; // the disk over the hole
  const text = $('.intro__under', intro).offsetHeight, bar = $('.bar').offsetHeight, foot = compact ? 32 : 24, gap = clamp(screenH * 0.062, 28, 64);
  const room = screenH - bar - foot - gap - text;
  const unit = Math.min(screenH / 2 / 0.42, vw / (size.logo * 1.1), room / (above + size.top + logoH));
  const y = bar + (room - unit * (above + size.top + logoH)) * 0.5 + unit * above;
  LAND.frame = { unit, x: vw / 2, y, logo: size.logo, top: size.top };
  for (const [k, v] of Object.entries({ unit, hole: y, logo: size.logo * unit, top: y + size.top * unit, gap })) intro.style.setProperty(`--${k}`, `${v}px`);
}

let levels = 19; // the lines of the chart's paper: the rings of the scene's funnel, known once it has drawn
function measure() {
  const vw = root.clientWidth, dpr = devicePixelRatio || 1;
  // Kept on :root for the sections below the opening scene (podium, tier rules, nav underline).
  const cell = Math.max(1, Math.round(Math.min(Math.max(vw / 331, 3), 7) * dpr)) / dpr;
  root.style.setProperty('--cell', `${cell}px`);
  CELL.size = cell;
  screenH = intro.clientHeight;
  [FALL, HAND] = vw < 720 ? [0.7, 0.85] : [0.86, 1.1];
  root.style.setProperty('--screens', 1 + FALL + HAND + SETTLE + HOLD);
  frame(vw);

  const box = plot.getBoundingClientRect(), from = (live() ? stage : plot).getBoundingClientRect();
  const down = matchMedia('(max-width: 45rem)').matches; // phones: time runs down the screen
  levels = live() ? LAND.ringMax : 19;
  const dx = box.left - from.left, dy = box.top - from.top;
  const plan = (down ? layoutDown : layout)({ left: dx, top: dy, width: box.width, height: box.height });
  if (down) {
    // every date stands beside its own bar; "Today" goes on the side of the bar that is empty
    const y = (c) => c.cy - dy;
    for (let i = 0; i < COUNT; i++) {
      const g = barOf(i), c = plan.columns[g], flip = g >= plan.columns.length / 2;
      dates.style.setProperty(`--c${i}`, `${(flip ? c.low - 4 : c.high + 4) - dx}px`);
      dates.style.setProperty(`--h${i}`, `${y(c)}px`);
      dates.style.setProperty(`--f${i}`, flip ? 1 : 0);
    }
    for (const li of dates.querySelectorAll('.calls li')) {
      const bar = plan.columns[barOf(Math.floor(parseFloat(li.style.getPropertyValue('--t')) * COUNT))];
      li.style.setProperty('--y', `${y(bar)}px`);
    }
    dates.style.setProperty('--total', `${plan.top + plan.total - dy}px`);
  } else {
    const middle = (c) => c.cx - dx;
    plan.columns.forEach((c, i) => {
      // the "Today" label (60 px wide) stands above every candle it would cover, on a stem down to its own
      const label = Math.max(30, middle(c));
      const top = Math.min(c.high, ...plan.columns.filter((o) => Math.abs(middle(o) - label) < 30 + o.body / 2).map((o) => o.high));
      dates.style.setProperty(`--c${i}`, `${middle(c)}px`);
      dates.style.setProperty(`--h${i}`, `${top - 4 - dy}px`);
      dates.style.setProperty(`--stem${i}`, `${c.high - top + 4}px`);
    });
    // the plot's left edge and width: the months and the dates under it are placed along these
    dates.style.setProperty('--x0', `${plan.left - dx}px`);
    dates.style.setProperty('--w', `${plan.total}px`);
  }
  if (live()) Object.assign(LAND, toClip(plan, host.clientWidth || vw, host.clientHeight || screenH));
  else {
    drawStill(still, plan);
    still.style.marginTop = `${plan.top - dy}px`;
    still.style.width = `${still.dataset.cssW}px`; still.style.height = `${still.dataset.cssH}px`;
  }
}

function follow() {
  if (!live()) return;
  if (LAND.ringMax !== levels) measure();
  const y = -track.getBoundingClientRect().top / screenH;
  const fall = clamp(y / FALL), hand = clamp((y - FALL) / HAND), land = clamp((y - FALL - HAND) / SETTLE);
  LAND.target = land;
  scene?.hero.setScroll(fall, { handoff: hand, handoffScreens: HAND, fallScreens: FALL });
  // The lines under the logo stand on its plane: they grow and go with it.
  const out = clamp((fall - 0.3) / 0.3), shown = clamp((land - 0.62) / 0.3), { y: hole } = LAND.frame;
  intro.style.setProperty('--grow', 46 / (30 * 0.35 ** fall + 16)); intro.style.setProperty('--sink', `${(screenH / 2 - hole) * (1 - LAND.liftAt(fall))}px`);
  intro.style.opacity = 1 - out * out * (3 - 2 * out); intro.inert = fall > 0.3;
  dates.style.opacity = shown;
}

function goStill() {
  scene?.destroy(); scene = null;
  root.classList.remove('is-live', 'has-scene');
  intro.style.opacity = dates.style.opacity = ''; intro.inert = false;
  measure();
}

/* The first frames are slow, while the browser prepares the scene. */
const smooth = () => new Promise((done) => {
  const end = performance.now() + 6000; let last = performance.now(), good = 0;
  requestAnimationFrame(function tick(t) {
    good = t - last < 50 ? good + 1 : 0; last = t;
    if (good > 5 || t > end) done(); else requestAnimationFrame(tick);
  });
});

async function open() {
  measure();
  if (!live()) return;
  try {
    const { t: mountHero } = await import('../vendor/black-hole.js');
    scene = mountHero(host, {
      reducedMotion: false, allowSoftware: true, expose: true, wordmarkSvg: MARK,
      params: {
        // Višen's original algotrade-web-2027 defaults for look, camera, lens, intro, pointer and fall.
        sublines: false, nebula: 0, dust: 0, // no orange haze behind the hole
        // less beaming than the original (0.55): the side of the disk that turns towards us is only a little
        // brighter and whiter than the other. Heat and gain make up for the light it added (1 and 2.4).
        doppler: 0.3, diskHeat: 1.1, diskGain: 2.8,
      },
    });
    const { ok } = await scene.hero.ready;
    if (!ok) return goStill();
    await smooth();
    // The intro plays from black. Where the scene takes long to get ready, its still is there first (css) and
    // fades out. The original drops the intro then; here it always plays, as it is what bends the logo.
    if (scrollY > screenH * 0.2) scene.hero.skipIntro(); else scene.hero.playIntro();
    intro.style.setProperty('--shown', getComputedStyle(document.querySelector('.intro h1 img')).opacity);
    root.classList.add('has-scene');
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
// MAILING LIST: not connected yet. Put the list's sign-up address here (a form that takes a field called "email"),
// or replace join() below with the service's own call. While it is empty the form only shows its confirmation.
const LIST_URL = '';
// ?today=2027-03-10 shows the page as it will be on that day
const asked = new URLSearchParams(location.search).get('today');
const now = /^\d{4}-\d\d-\d\d$/.test(asked) ? new Date(`${asked}T12:00:00+01:00`) : new Date(), state = now < OPENS ? 'soon' : now >= CLOSES ? 'closed' : APPLY_URL ? 'open' : 'wait';

const ICS = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AlgoTrade//2027//EN', 'BEGIN:VEVENT',
  'UID:applications-open-2027@algotrade.hr', 'DTSTAMP:20261225T000000Z',
  'DTSTART;VALUE=DATE:20270111', 'DTEND;VALUE=DATE:20270112',
  'SUMMARY:AlgoTrade 2027 applications open', 'URL:https://algotrade.hr',
  'DESCRIPTION:Apply at algotrade.hr. Applications close on 1 March 2027.',
  'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:AlgoTrade 2027 applications open', 'TRIGGER:PT9H', 'END:VALARM',
  'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');

const GCAL = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=AlgoTrade%202027%20applications%20open'
  + '&dates=20270111/20270112&details=Applications%20close%20on%201%20March%202027.';

$$('[data-apply-note]').forEach((el) => {
  el.hidden = false;
  el.textContent = { soon: 'Applications open on 11 January', wait: 'Applications open soon', open: 'Applications are open until 1 March', closed: 'Applications are closed' }[state];
});

/* Until there is a form to apply with, the button opens two choices beside itself: the mailing list, and the
   opening day in the calendar. What was chosen is confirmed in the same place. */
function join(email) {
  if (!LIST_URL) return Promise.resolve(false); // design only: nothing is sent anywhere yet
  return fetch(LIST_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ email }) }).then(() => true);
}
let openPanel = null;
function close(focus) {
  if (!openPanel) return;
  const { panel, button } = openPanel; openPanel = null;
  panel.hidden = true; button.setAttribute('aria-expanded', 'false');
  if (focus) button.focus();
}
for (const a of $$('[data-apply]')) {
  if (state === 'open') { a.textContent = 'Apply'; a.href = APPLY_URL; continue; }
  if (state === 'closed') { a.hidden = true; continue; }
  if (state === 'wait') a.textContent = a.closest('.bar') ? 'Get updates' : 'Tell me when applications open';
  const id = `remind-${a.closest('.bar') ? 'bar' : a.closest('.intro') ? 'intro' : 'end'}`;
  const panel = document.createElement('div');
  panel.className = 'remind__panel'; panel.id = id; panel.hidden = true;
  panel.innerHTML = `
    <form class="remind__list" novalidate>
      <label for="${id}-email">Email me when applications open</label>
      <div><input id="${id}-email" type="email" name="email" autocomplete="email" placeholder="name@university.edu" required>
      <button class="btn btn--small" type="submit">Join the list</button></div>
      <p class="remind__say" role="status" hidden></p>
    </form>
    ${state === 'soon' ? `<div class="remind__cal">
      <a class="link" data-ics download="algotrade-2027-applications-open.ics">Add 11 January to my calendar</a>
      <p class="remind__say" role="status" hidden></p>
    </div>` : ''}`;
  a.after(panel);
  a.setAttribute('role', 'button'); a.setAttribute('aria-expanded', 'false'); a.setAttribute('aria-controls', id);
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const mine = openPanel?.panel === panel;
    close();
    if (mine) return;
    panel.hidden = false; a.setAttribute('aria-expanded', 'true'); openPanel = { panel, button: a };
    $('input', panel).focus({ preventScroll: true });
  });
  const form = $('form', panel), said = $('.remind__say', form), input = $('input', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    said.hidden = false;
    if (!input.validity.valid) { said.textContent = input.value ? 'That does not look like an email address.' : 'Write your email address first.'; input.focus(); return; }
    join(input.value).then((sent) => {
      form.classList.add('is-done');
      said.textContent = sent ? 'You are on the list. We will write to you when applications open.'
        : 'You are on the list. (Preview: the mailing list is not connected yet.)';
    }, () => { said.textContent = 'That did not go through. Try again, or write to info@algotrade.hr.'; });
  });
  const ics = $('[data-ics]', panel);
  if (ics) {
    ics.href = URL.createObjectURL(new Blob([ICS], { type: 'text/calendar' }));
    ics.addEventListener('click', () => {
      const say = $('.remind__cal .remind__say', panel);
      say.hidden = false;
      say.innerHTML = `Calendar file saved. No file? <a class="link" href="${GCAL}" target="_blank" rel="noopener">Add it to Google Calendar</a>`;
    });
  }
}
addEventListener('keydown', (e) => { if (e.key === 'Escape' && openPanel) close(true); });
addEventListener('pointerdown', (e) => { if (openPanel && !e.target.closest('.remind')) close(); });

// One reminder button at a time: the bar's steps aside while the first screen's own is in view.
const heroBtn = $('.intro [data-apply]'), barBtn = $('.bar [data-apply]');
function twin() {
  const r = heroBtn.getBoundingClientRect();
  root.classList.toggle('has-scrolled', scrollY > 8); // the word "Scroll" on the first screen goes once it is obeyed
  barBtn.classList.toggle('is-twin', !heroBtn.hidden && r.bottom > 0 && r.top < innerHeight && !intro.inert);
}
addEventListener('scroll', twin, { passive: true }); addEventListener('resize', twin); twin();

/* Days are counted in Zagreb time. */
const days = (to) => {
  const today = new Date(now.toLocaleDateString('en-CA', { timeZone: 'Europe/Zagreb' }));
  return Math.round((new Date(to) - today) / 864e5);
};
const until = state === 'soon' ? OPENS : CLOSES, counts = state === 'soon' || state === 'open', clock = $('[data-clock]'), started = Date.now();
$('[data-countdown]').textContent = { soon: 'Applications open in', wait: 'Applications open soon', open: 'Applications close in', closed: 'Applications are closed' }[state];
// The countdown's digits are drawn in pixels, five wide and seven high, like the vortex they stand beside.
const DIGITS = ['01110100011001110101110011000101110', '00100011000010000100001000010001110', '01110100010000100010001000100011111',
  '11110000010000101110000010000111110', '00010001100101010010111110001000010', '11111100001111000001000011000101110',
  '00110010001000011110100011000101110', '11111000010001000100010000100001000', '01110100011000101110100011000101110',
  '01110100011000101111000010001001100'];
function pixels(text) {
  let d = '';
  [...text].forEach((ch, n) => [...DIGITS[ch]].forEach((on, i) => { if (on === '1') d += `M${n * 6 + (i % 5)} ${Math.floor(i / 5)}h1v1h-1z`; }));
  return `<span>${text}</span><svg viewBox="0 0 ${text.length * 6 - 1} 7" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}"/></svg>`;
}
function count() {
  const s = Math.floor((until - now - (Date.now() - started)) / 1000);
  if (s < 0) { location.reload(); return; } // the button and the text change at that moment
  [['d', Math.floor(s / 86400)], ['h', Math.floor(s / 3600) % 24], ['m', Math.floor(s / 60) % 60], ['s', s % 60]].forEach(([k, n], i) => {
    const el = $(`[data-${k}]`, clock);
    el.innerHTML = pixels(i ? String(n).padStart(2, '0') : String(n));
    el.nextElementSibling.textContent = ['day', 'hour', 'minute', 'second'][i] + (n === 1 ? '' : 's');
  });
  setTimeout(count, 1000 - ((Date.now() - started) % 1000));
}
if (counts) { clock.hidden = false; count(); }

/* The candle we are in now. */
const since = -days('2027-01-11'), current = Math.floor((since * COUNT) / SPAN_DAYS);
if (since >= 0 && current < COUNT) {
  const tag = $('[data-today]');
  tag.style.setProperty('--today-x', `var(--c${current})`); tag.style.setProperty('--today-y', `var(--h${current})`); tag.style.setProperty('--stem', `var(--stem${current})`); tag.style.setProperty('--flip', `var(--f${current})`);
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
