(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- constants ---------- */
const LAUNCH = [2026, 11, 7];                 // Monday Dec 7, 2026 is puzzle 1 (months are 0-based)
const MAX = 6;
const CLUES = ['Energy flow', 'Power over a day', 'What it’s made of', 'Price', 'Where you’d find it', 'Patent drawing'];
const PRICE = ['Under $100', '$100–1k', '$1k–10k', '$10k–100k', '$100k–1M', '$1M–100M', 'Over $100M'];
const PRICE_T = [100, 1e3, 1e4, 1e5, 1e6, 1e8];
const POWER = ['Under 10 W', '10–100 W', '100 W–1 kW', '1–10 kW', '10–100 kW', '100 kW–1 MW', '1–100 MW', 'Over 100 MW'];
const POWER_T = [10, 100, 1e3, 1e4, 1e5, 1e6, 1e8];
const band = (v, t) => t.filter(x => v >= x).length;
const SETTINGS = [
 ['Home', 'In a house or apartment'], ['Office', 'Offices, shops and schools'], ['Factory', 'Plants, workshops and mines'],
 ['Farm', 'Fields, barns and orchards'], ['Vehicle', 'Is a vehicle or is built into one'], ['Carried', 'In a pocket or bag, or worn'],
 ['Hospital or lab', 'Clinics and research labs'], ['Infrastructure', 'Power, transport and city systems']];
const FORMS = [
 ['Electricity', 'elec', 'Electrical'], ['Chemical', 'chem', 'Chemical (fuel, food, batteries)'], ['Heat', 'heat', 'Heat'],
 ['Light', 'light', 'Light (incl. radio, microwaves, X-rays)'], ['Motion', 'motion', 'Motion'], ['Potential', 'pot', 'Stored (height, springs, pressure)'],
 ['Sound', 'sound', 'Sound'], ['Nuclear', 'nuke', 'Nuclear']];
const FC = Object.fromEntries(FORMS.map(f => [f[0], f[1]]));
const MATS = ['Steel', 'Iron', 'Aluminum', 'Copper', 'Lead', 'Plastic', 'Rubber', 'Glass', 'Wood', 'Concrete', 'Silicon', 'Foam', 'Other'];
const DARK_TEXT = new Set(['Aluminum', 'Plastic', 'Glass', 'Concrete', 'Foam', 'Other']);
const LADDER = [
 [0.5, 'LED night-light', 'Night-light'], [5, 'Phone charging', 'Phone'], [60, 'Laptop', 'Laptop'], [150, 'Television', 'TV'],
 [1200, 'Average US home', 'Avg. home'], [7700, 'Home EV charger', 'EV charger'], [150e3, 'Highway fast charger', 'Fast charger'],
 [1.2e6, '1,000 homes', '1k homes'], [120e6, '100,000 homes', '100k homes'], [2.08e9, 'Hoover Dam, flat out', 'Hoover Dam']];

/* ---------- data ---------- */
const PZ = window.PUZZLES;
const SYS = window.MACHINES.map(([name, set, price, power, year, al]) => ({name, set, price, power, year, al}));
for (const p of PZ) {   // the answer's scoring must match its clues
 let m = SYS.find(s => s.name === p.name);
 if (!m) { m = {name: p.name, al: []}; SYS.push(m); }
 Object.assign(m, {set: p.setting, price: band(p.price.today, PRICE_T), power: band(p.peak, POWER_T), year: p.year});
}
SYS.sort((a, b) => a.name.localeCompare(b.name));
const byName = n => SYS.find(s => s.name === n);

/* ---------- formatting ---------- */
function fmtW(w) {
 const a = Math.abs(w), f = (v, d) => v.toLocaleString('en-US', {maximumFractionDigits: d});
 if (a >= 1e9) return f(a / 1e9, a < 1e10 ? 2 : 1) + ' GW';
 if (a >= 1e6) return f(a / 1e6, a < 1e7 ? 2 : 1) + ' MW';
 if (a >= 1e3) return f(a / 1e3, a < 1e4 ? 2 : 1) + ' kW';
 if (a >= 10) return f(Math.round(a), 0) + ' W';
 if (a >= 1) return f(a, 1) + ' W';
 if (a === 0) return '0 W';
 if (a >= 0.01) return f(a, 2) + ' W';
 return f(a * 1000, 1) + ' mW';
}
function sig2(n) { const p = Math.pow(10, Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p; }
function fmtUSD(n) {
 if (n >= 1e9) return '$' + (sig2(n) / 1e9).toLocaleString('en-US', {maximumFractionDigits: 1}) + ' billion';
 if (n >= 1e6) return '$' + (sig2(n) / 1e6).toLocaleString('en-US', {maximumFractionDigits: 1}) + ' million';
 return '$' + sig2(n).toLocaleString('en-US');
}
const fmtT = m => { const h = Math.floor(m / 60), mm = m % 60; return (h % 12 === 0 ? 12 : h % 12) + ':' + String(mm).padStart(2, '0') + (h < 12 ? ' AM' : ' PM'); };
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } };

/* ---------- day numbering ---------- */
function dayIndex() {
 const now = new Date(), a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()), b = Date.UTC(...LAUNCH);
 return Math.floor((a - b) / 864e5);
}
const TODAY = Math.max(0, dayIndex()) % PZ.length;   // before launch, puzzle 1 is "today"

/* ---------- saved state ---------- */
const KEY = 'blackbox.v1';
let store;
try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; }
store.games = store.games || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
const game = i => (store.games[PZ[i].id] = store.games[PZ[i].id] || {g: []});   // g: guess names, null = skip

/* ---------- current view ---------- */
let P = TODAY, view = 0, matches = [], sel = -1, ro = null, freshRow = false;
const G = () => game(P), Z = () => PZ[P], ANS = () => byName(PZ[P].name);
const solved = () => G().g.includes(Z().name);
const over = () => solved() || G().g.length >= MAX;
const shown = () => over() ? MAX : Math.min(MAX, G().g.length + 1);

/* ---------- chips ---------- */
const chips = (head, items) => '<p class="chips-h">' + head + '</p><ul class="chips">' +
 items.map(([l, on, c]) => '<li' + (on ? ' class="on"' : '') + '>' + (c ? '<i style="background:var(--' + c + ')"></i>' : '') + esc(l) + '</li>').join('') + '</ul>';

/* ---------- clue 1: energy flow ---------- */
function drawEnergy(svg) {
 const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
 const E = Z().energy, nar = W < 560, L = nar ? 104 : 178, R = nar ? 112 : 190, nw = 12, gap = 22, top = 10, bot = H - 10;
 const ins = E.ins, outs = E.outs;
 const tot = ins.reduce((a, b) => a + b[1], 0), totO = outs.reduce((a, b) => a + b[1], 0);
 const k = (bot - top - gap * Math.max(ins.length - 1, outs.length - 1)) / tot, ko = tot / totO;
 const vis = v => Math.max(v * k, 2);
 const stack = (a, s) => { const h = a.reduce((x, b) => x + vis(b[1] * s), 0) + gap * (a.length - 1); let y = top + (bot - top - h) / 2; return a.map(b => { const r = {y, h: vis(b[1] * s)}; y += r.h + gap; return r; }); };
 const li = stack(ins, 1), lo = stack(outs, ko), x0 = L, x1 = W - R;
 const col = f => 'var(--e-' + (FC[f] || 'nuke') + ')';
 let defs = '<defs><pattern id="wst" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--bg)" stroke-width="2.4"/></pattern>', o = '';
 // ribbons: pair inputs to outputs in order, proportionally
 let i = 0, j = 0, ri = ins[0][1], rj = outs[0][1] * ko, yl = li[0].y, yr = lo[0].y, n = 0;
 const sl = li.map((r, q) => r.h / ins[q][1]), sr = lo.map((r, q) => r.h / (outs[q][1] * ko));
 while (i < ins.length && j < outs.length) {
  const a = Math.min(ri, rj), hl = a * sl[i], hr = a * sr[j], xa = x0 + nw, xb = x1, xm = (xa + xb) / 2;
  defs += '<linearGradient id="g' + n + '" gradientUnits="userSpaceOnUse" x1="' + xa + '" x2="' + xb + '" y1="0" y2="0"><stop offset="0" stop-color="' + col(ins[i][0]) + '"/><stop offset="1" stop-color="' + col(outs[j][0]) + '"/></linearGradient>';
  o += '<path d="M' + xa + ' ' + yl + ' C' + xm + ' ' + yl + ' ' + xm + ' ' + yr + ' ' + xb + ' ' + yr + ' L' + xb + ' ' + (yr + hr) + ' C' + xm + ' ' + (yr + hr) + ' ' + xm + ' ' + (yl + hl) + ' ' + xa + ' ' + (yl + hl) + ' Z" fill="url(#g' + n + ')" opacity=".42"/>';
  n++; yl += hl; yr += hr; ri -= a; rj -= a;
  if (ri <= tot * 1e-9) { i++; if (i < ins.length) { ri = ins[i][1]; yl = li[i].y; } }
  if (rj <= tot * 1e-9) { j++; if (j < outs.length) { rj = outs[j][1] * ko; yr = lo[j].y; } }
 }
 const node = (x, r, f, waste) => '<rect x="' + x + '" y="' + r.y + '" width="' + nw + '" height="' + r.h + '" fill="' + col(f) + '"/>' +
  (waste ? '<rect x="' + x + '" y="' + r.y + '" width="' + nw + '" height="' + r.h + '" fill="url(#wst)"/>' : '');
 const lab = (x, r, lines, anc) => {
  const y0 = r.y + r.h / 2 - (lines.length - 1) * 8 + 4;
  return lines.map((l, q) => '<text x="' + x + '" y="' + (y0 + q * 16) + '" text-anchor="' + anc + '" font-size="' + (q ? 12.5 : 14) + '" font-weight="' + (q ? 400 : 600) + '" fill="var(--' + (q ? 'mute' : 'ink') + ')">' + esc(l) + '</text>').join('');
 };
 const wrap = (t, n) => { const w = t.split(' '), r = ['']; for (const x of w) { const c = r[r.length - 1]; if (c && (c + ' ' + x).length > n) r.push(x); else r[r.length - 1] = c ? c + ' ' + x : x; } return r.slice(0, 2); };
 ins.forEach((b, q) => { o += node(x0, li[q], b[0]) + lab(x0 - 10, li[q], [b[0], fmtW(b[1])].concat(b[2] && !nar ? wrap(b[2], Math.floor((L - 16) / 6.4)) : []), 'end'); });
 outs.forEach((b, q) => {
  const tag = b[2] ? 'useful' : 'wasted';
  o += node(x1, lo[q], b[0], !b[2]) + lab(x1 + nw + 10, lo[q], nar ? [b[0], tag + ' · ' + fmtW(b[1])] : [b[0] + ' · ' + tag, fmtW(b[1])].concat(b[3] ? wrap(b[3], Math.floor((R - 26) / 6.4)) : []), 'start');
 });
 svg.innerHTML = defs + '</defs>' + o;
}

/* ---------- clue 2: power over a day ---------- */
function trace() {
 if (Z()._d) return Z()._d;
 const d = new Array(1440).fill(0);
 for (const [s, e, w] of Z().day.runs) for (let m = s; m < e; m++) d[m] = w;
 return (Z()._d = d);
}
function nice(v) { const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
function drawPower(svg) {
 const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
 const d = trace(), nar = W < 560, mL = nar ? 54 : 66, mR = nar ? 82 : 136, mT = 14, mB = 28;
 const mx = Math.max(0, ...d), mn = Math.min(0, ...d), span = Math.max(mx, -mn) || 1, step = nice(span / 3);
 const top = mx > 0 ? Math.ceil(mx / step - 1e-9) * step : 0, bot = mn < 0 ? Math.floor(mn / step + 1e-9) * step : 0;
 const x = m => mL + (W - mL - mR) * m / 1440, y = v => mT + (H - mT - mB) * (top - v) / ((top - bot) || 1);
 let o = '';
 for (let v = bot; v <= top + step * 1e-6; v += step) {
  const z = Math.abs(v) < step * 1e-6;
  o += '<line x1="' + mL + '" x2="' + (W - mR) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="var(--' + (z ? 'ink' : 'grid') + ')" stroke-width="' + (z ? 1.5 : 1) + '"/>';
  o += '<text x="' + (mL - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="12" fill="var(--mute)">' + (z ? '0' : fmtW(v)) + '</text>';
 }
 (nar ? [[6, '6 AM'], [12, 'Noon'], [18, '6 PM']] : [[0, 'Midnight'], [6, '6 AM'], [12, 'Noon'], [18, '6 PM'], [24, 'Midnight']]).forEach(([h, l]) => {
  o += '<line x1="' + x(h * 60) + '" x2="' + x(h * 60) + '" y1="' + mT + '" y2="' + (H - mB) + '" stroke="var(--grid)"/>';
  o += '<text x="' + x(h * 60) + '" y="' + (H - mB + 18) + '" text-anchor="' + (h === 0 ? 'start' : h === 24 ? 'end' : 'middle') + '" font-size="12" fill="var(--mute)">' + l + '</text>';
 });
 const sg = top > 0 ? 1 : -1, ext = Math.max(top, -bot), pick = [];
 for (const lm of LADDER) if (pick.length < 3 && lm[0] >= .03 * ext && lm[0] <= ext * 1.001 && (!pick.length || lm[0] - pick[pick.length - 1][0] >= .14 * ext)) pick.push(lm);
 const mk = sg > 0 ? 'var(--use)' : 'var(--make)';
 let p = 'M' + x(0) + ' ' + y(d[0]);
 for (let i = 1; i < 1440; i++) if (d[i] !== d[i - 1]) p += ' H' + x(i).toFixed(1) + ' V' + y(d[i]).toFixed(1);
 p += ' H' + x(1440);
 o += '<path d="' + p + ' V' + y(0) + ' H' + x(0) + ' Z" fill="' + mk + '" opacity=".16"/><path d="' + p + '" fill="none" stroke="' + mk + '" stroke-width="2" stroke-linejoin="round"/>';
 for (const [v, l, sh] of pick) {
  const ly = y(sg * v);
  o += '<line x1="' + mL + '" x2="' + (W - mR + 4) + '" y1="' + ly + '" y2="' + ly + '" stroke="var(--ink)" stroke-dasharray="5 4" opacity=".5"/>';
  o += '<text x="' + (W - mR + 10) + '" y="' + (ly + (nar ? 4 : -1)) + '" font-size="12.5" font-weight="600" fill="var(--ink)">' + (nar ? sh : l) + '</text>';
  if (!nar) o += '<text x="' + (W - mR + 10) + '" y="' + (ly + 14) + '" font-size="12" fill="var(--mute)">' + fmtW(v) + '</text>';
 }
 o += '<line id="xh" y1="' + mT + '" y2="' + (H - mB) + '" stroke="var(--ink)" opacity="0"/>';
 svg.innerHTML = o;
 const tip = $('pwT'), hide = () => { tip.style.display = 'none'; const xh = svg.querySelector('#xh'); if (xh) xh.setAttribute('opacity', '0'); };
 svg.onpointermove = svg.onpointerdown = e => {
  const r = svg.getBoundingClientRect(), m = Math.max(0, Math.min(1439, Math.round((e.clientX - r.left - mL) / (W - mL - mR) * 1440))), v = d[m], xh = svg.querySelector('#xh');
  xh.setAttribute('x1', x(m)); xh.setAttribute('x2', x(m)); xh.setAttribute('opacity', '.5');
  tip.style.display = 'block'; tip.style.left = Math.max(70, Math.min(W - 70, x(m))) + 'px'; tip.style.top = Math.max(26, y(v)) + 'px';
  tip.textContent = fmtT(m) + ' · ' + fmtW(v) + (v < 0 ? ' produced' : '');
 };
 svg.onpointerleave = hide;
}

/* ---------- clue bodies ---------- */
function clueHTML(i) {
 const z = Z(), a = ANS();
 if (i === 0) {
  const used = new Set([...z.energy.ins, ...z.energy.outs].map(b => b[0]));
  return '<p class="cap">Energy in on the left, out on the right, in watts. Band widths are to scale; striped outputs are wasted. Shown: ' + esc(z.energy.mode.charAt(0).toLowerCase() + z.energy.mode.slice(1)) + '.</p>' +
   '<div class="fig"><svg id="cv" role="img" aria-label="Energy flow: ' + esc(z.energy.ins.map(b => b[0] + ' ' + fmtW(b[1])).join(', ') + ' in; ' + z.energy.outs.map(b => b[0] + ' ' + fmtW(b[1]) + (b[2] ? ' useful' : ' wasted')).join(', ') + ' out') + '"></svg></div>' +
   chips('Every energy form a machine can take in or give out. Solid boxes appear in this one.', FORMS.map(([k, c, l]) => [l, used.has(k), 'e-' + c]));
 }
 if (i === 1) {
  const d = trace(), mx = Math.max(...d.map(Math.abs));
  return '<p class="cap">' + esc(z.day.measure) + ' over a typical day' + (z.day.produces ? ', drawn below the line because it produces power' : '') + '. Dashed lines mark familiar things for scale. Hover or tap for exact values.</p>' +
   '<div class="fig pw"><svg id="cv" role="img" aria-label="Power over a day, peaking at ' + fmtW(mx) + '"></svg><div class="tip" id="pwT"></div></div>' +
   chips('Peak power bands used to score guesses. The solid box is this machine.', POWER.map((p, q) => [p, q === a.power]));
 }
 if (i === 2) {
  const m = [...z.materials].sort((x, y) => MATS.indexOf(x[0]) - MATS.indexOf(y[0]));
  return '<p class="cap">Share of its weight by material.</p><div class="bar" id="mt" role="img" aria-label="' + esc(m.map(([k, v]) => k + ' ' + v + '%').join(', ')) + '">' +
   m.map(([k, v]) => '<div class="seg" style="flex:' + v + ' 1 0;background:var(--m-' + k.toLowerCase() + ');color:' + (DARK_TEXT.has(k) ? '#18191a' : '#fff') + '"><span>' + k + ' ' + v + '%</span></div>').join('') + '</div>' +
   '<ul class="leg">' + m.map(([k, v]) => '<li><i style="background:var(--m-' + k.toLowerCase() + ')"></i>' + k + '<b>' + v + '%</b></li>').join('') + '</ul>' +
   chips('Every material the game tracks. Solid boxes appear in this one.', MATS.map(k => [k, m.some(x => x[0] === k), 'm-' + k.toLowerCase()]));
 }
 if (i === 3) return '<p class="cap">What one cost new, converted to today’s US dollars.</p><p class="big">About ' + fmtUSD(z.price.today) + '</p><p class="sub2">' + esc(z.price.what) + '</p>' +
  chips('Price bands used to score guesses. The solid box is this machine.', PRICE.map((p, q) => [p, q === a.price]));
 if (i === 4) return '<p class="cap">Where most of them are found.</p><p class="big">' + esc(z.setting) + '</p><p class="sub2">' + esc(z.settingDetail) + '</p>' +
  '<div class="settings">' + SETTINGS.map(([c, dd]) => '<div class="set' + (c === z.setting ? ' on' : '') + '"><b>' + c + '</b><span>' + dd + '</span></div>').join('') + '</div>';
 return '<p class="cap">Redrawn from a patent figure, with the title and numbers removed. The numbers point to parts.</p>' + z.patent.svg;
}
function fitBar() { for (const sp of document.querySelectorAll('#mt span')) sp.style.visibility = sp.scrollWidth > sp.parentNode.clientWidth - 2 ? 'hidden' : ''; }
function renderClue() {
 $('clue').innerHTML = '<h2>Clue ' + (view + 1) + ': ' + CLUES[view] + '</h2>' + clueHTML(view);
 $('clue').setAttribute('aria-labelledby', 'tab' + view);
 if (ro) ro.disconnect(); ro = null;
 if (view === 0 || view === 1) { const s = $('cv'), fn = view === 0 ? drawEnergy : drawPower; fn(s); let w = s.clientWidth; ro = new ResizeObserver(() => { if (s.clientWidth !== w || !s.childElementCount) { w = s.clientWidth; fn(s); } }); ro.observe(s); }
 if (view === 2) { fitBar(); ro = new ResizeObserver(fitBar); ro.observe($('mt')); }
}
function renderTabs() {
 const r = shown();
 $('tabs').innerHTML = CLUES.map((c, i) => '<button class="tab" type="button" role="tab" id="tab' + i + '" data-i="' + i + '" aria-selected="' + (i === view) + '"' + (i < r ? '' : ' disabled') + '><span class="n">' + (i + 1) + '</span>' + (i < r ? c : 'Locked') + '</button>').join('');
}

/* ---------- guesses ---------- */
function cmp(g) {
 const a = ANS(), dp = a.price - g.price, dw = a.power - g.power, dy = a.year - g.year;
 const b = d => d === 0 ? 'hit' : Math.abs(d) === 1 ? 'near' : 'miss';
 return {set: g.set === a.set ? 'hit' : 'miss', price: b(dp), power: b(dw), year: dy === 0 ? 'hit' : Math.abs(dy) <= 25 ? 'near' : 'miss',
  pa: dp > 0 ? ' ↑' : dp < 0 ? ' ↓' : '', wa: dw > 0 ? ' ↑' : dw < 0 ? ' ↓' : '', ya: dy > 0 ? ' ↑' : dy < 0 ? ' ↓' : ''};
}
function renderHist() {
 const g = G().g; if (!g.length) { $('hist').innerHTML = ''; return; }
 const rows = g.map((n, idx) => {
  const fr = freshRow && idx === g.length - 1 ? ' fresh' : '';
  if (n === null) return '<div class="g' + fr + '"><div class="nm">Skipped</div><div class="skip">Next clue revealed</div></div>';
  const s = byName(n);
  if (n === Z().name) return '<div class="g win' + fr + '"><div class="nm">' + esc(n) + '</div><div class="all">That’s it.</div></div>';
  const c = cmp(s);
  return '<div class="g' + fr + '"><div class="nm">' + esc(n) + '</div><div class="' + c.set + '" data-l="Where found">' + s.set + '</div><div class="' + c.price + '" data-l="Price">' + PRICE[s.price] + c.pa + '</div><div class="' + c.power + '" data-l="Peak power">' + POWER[s.power] + c.wa + '</div><div class="' + c.year + '" data-l="First built">' + s.year + c.ya + '</div></div>';
 }).reverse();
 $('hist').innerHTML = '<div class="legend" aria-hidden="true"><span>Guess</span><span>Where found</span><span>Price</span><span>Peak power</span><span>First built</span></div>' + rows.join('');
 freshRow = false;
}
const shareURL = () => location.origin + location.pathname + '#' + (P + 1);
function shareText() {
 const q = {hit: '🟩', near: '🟨', miss: '⬛'};
 const g = G().g;
 return 'Black Box ' + (P + 1) + '  ' + (solved() ? g.length : 'X') + '/6\n' + g.map(n => n === null ? '⏭️' : n === Z().name ? '🟩🟩🟩🟩 ✔️' : (c => q[c.set] + q[c.price] + q[c.power] + q[c.year])(cmp(byName(n)))).join('\n') + '\n' + shareURL();
}
function renderEnd() {
 const e = $('end');
 if (!over()) { e.hidden = true; $('guessBox').hidden = false; return; }
 $('guessBox').hidden = true; e.hidden = false;
 const z = Z(), win = solved(), n = G().g.length;
 const srcList = Object.entries(z.sources).filter(([, v]) => v && v.length);
 e.innerHTML =
  '<p class="unit">' + (win ? 'Solved on clue ' + n + ' of 6.' : 'Out of guesses.') + '</p>' +
  '<h2>It was the ' + esc(z.name.toLowerCase()) + '.</h2><p class="unit">' + esc(z.unit) + '</p>' +
  '<div class="share" id="shareTxt"></div><div class="endbtns"><button class="btn" id="bShare" type="button">Share result</button>' +
  (P < PZ.length - 1 || unplayed().length ? '<button class="btn ghost" id="bNext" type="button">Next puzzle</button>' : '') +
  '<button class="btn ghost" id="bAll" type="button">All puzzles</button></div><p class="note" id="cmsg" role="status"></p>' +
  '<h3>How it works</h3><p>' + esc(z.how) + '</p>' +
  '<dl class="facts"><dt>First built</dt><dd>' + z.year + ', ' + esc(z.yearWhat) + '</dd><dt>Patent</dt><dd><a href="' + esc(z.patent.url) + '" target="_blank" rel="noopener">' + esc(z.patent.number) + '</a>, ' + esc(z.patent.inventor) + ', ' + z.patent.year + '</dd></dl>' +
  (z.fact ? '<h3>One more thing</h3><p>' + esc(z.fact) + '</p>' : '') +
  '<h3>What each clue told you</h3><ol>' + z.told.map(t => '<li>' + esc(t) + '</li>').join('') + '</ol>' +
  '<details class="src"><summary>Sources</summary>' + srcList.map(([k, v]) => '<p class="lbl">' + esc(k) + '</p><ul>' + v.map(u => '<li><a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(host(u)) + '</a></li>').join('') + '</ul>').join('') + '</details>';
 $('shareTxt').textContent = shareText();
 $('bShare').onclick = async () => {
  const t = shareText(), msg = $('cmsg');
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({text: t}); return; } catch (err) { if (err.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(t); msg.textContent = 'Copied. Paste it anywhere.'; }
  catch (err) { msg.textContent = 'Couldn’t copy. Select the text above instead.'; }
 };
 const nb = $('bNext'); if (nb) nb.onclick = () => { const u = unplayed(); open(u.length ? u[0] : (P + 1) % PZ.length); };
 $('bAll').onclick = openPicker;
}
function unplayed() { const r = []; for (let k = 1; k <= PZ.length; k++) { const i = (P + k) % PZ.length; const st = store.games[PZ[i].id]; if (!st || !(st.g.includes(PZ[i].name) || st.g.length >= MAX)) r.push(i); } return r; }
function render() {
 $('stNo').textContent = (P + 1) + (P === TODAY ? ' · Today' : '');
 $('stClue').textContent = shown() + ' of 6';
 $('stLeft').textContent = over() ? '–' : String(MAX - G().g.length);
 document.title = 'Black Box ' + (P + 1) + ': name the machine';
 renderTabs(); renderClue(); renderHist(); renderEnd();
}

/* ---------- autocomplete ---------- */
const norm = t => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function find(q) {
 const n = norm(q); if (!n) return [];
 const used = new Set(G().g);
 const sc = s => { const nm = norm(s.name); if (nm.startsWith(n)) return 0; if (nm.split(' ').some(w => w.startsWith(n))) return 1; if (s.al.some(a => norm(a).startsWith(n))) return 2; if (nm.includes(n) || s.al.some(a => norm(a).includes(n))) return 3; return 9; };
 return SYS.filter(s => !used.has(s.name)).map(s => [sc(s), s]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name)).slice(0, 8).map(x => x[1]);
}
function hl(name, q) { const n = norm(q), i = name.toLowerCase().indexOf(n); return i < 0 ? esc(name) : esc(name.slice(0, i)) + '<mark>' + esc(name.slice(i, i + n.length)) + '</mark>' + esc(name.slice(i + n.length)); }
function showSugg() {
 const q = $('q').value; matches = find(q); sel = matches.length ? 0 : -1;
 const u = $('sugg');
 if (!matches.length) { u.hidden = true; u.innerHTML = ''; $('q').setAttribute('aria-expanded', 'false'); return; }
 u.innerHTML = matches.map((m, i) => {
  const viaAlias = !norm(m.name).includes(norm(q)) && m.al.find(a => norm(a).includes(norm(q)));
  return '<li role="option" id="o' + i + '" data-n="' + i + '" aria-selected="' + (i === sel) + '">' + hl(m.name, q) + (viaAlias ? '<span class="al">' + esc(viaAlias) + '</span>' : '') + '</li>';
 }).join('');
 u.hidden = false; $('q').setAttribute('aria-expanded', 'true'); $('q').setAttribute('aria-activedescendant', 'o0');
}
function highlight() { [...$('sugg').children].forEach((li, i) => li.setAttribute('aria-selected', String(i === sel))); const c = $('o' + sel); if (c) { c.scrollIntoView({block: 'nearest'}); $('q').setAttribute('aria-activedescendant', c.id); } }
function closeSugg() { $('sugg').hidden = true; $('q').setAttribute('aria-expanded', 'false'); }
function submit(name) {
 if (over()) return;
 const n = norm(name || $('q').value);
 const hit = SYS.find(s => norm(s.name) === n || s.al.some(a => norm(a) === n)) || (sel >= 0 && matches[sel]) || null;
 if (!n) { $('msg').textContent = 'Type a machine, then pick it from the list.'; return; }
 if (!hit) { $('msg').textContent = 'That’s not in the list. Try another name for it.'; return; }
 if (G().g.includes(hit.name)) { $('msg').textContent = 'You already guessed that.'; return; }
 $('msg').textContent = ''; $('q').value = ''; closeSugg(); matches = []; sel = -1;
 G().g.push(hit.name); freshRow = true; save();
 view = over() ? (solved() ? view : MAX - 1) : shown() - 1;
 render();
 if (over()) $('end').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
}
$('q').addEventListener('input', () => { $('msg').textContent = ''; showSugg(); });
$('q').addEventListener('keydown', e => {
 if (e.key === 'ArrowDown' && matches.length) { e.preventDefault(); sel = (sel + 1) % matches.length; highlight(); }
 else if (e.key === 'ArrowUp' && matches.length) { e.preventDefault(); sel = (sel - 1 + matches.length) % matches.length; highlight(); }
 else if (e.key === 'Escape') closeSugg();
});
$('guessBox').addEventListener('submit', e => { e.preventDefault(); submit(!$('sugg').hidden && sel >= 0 ? matches[sel].name : ''); });
$('sugg').addEventListener('mousedown', e => e.preventDefault());
$('sugg').addEventListener('click', e => { const li = e.target.closest('li'); if (li) submit(matches[+li.dataset.n].name); });
$('skip').addEventListener('click', () => { if (over()) return; G().g.push(null); freshRow = true; save(); view = over() ? MAX - 1 : shown() - 1; render(); });
$('tabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (!b || b.disabled) return; view = +b.dataset.i; renderTabs(); renderClue(); });
$('tabs').addEventListener('keydown', e => {
 if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
 const r = shown(); view = (view + (e.key === 'ArrowRight' ? 1 : r - 1)) % r; renderTabs(); renderClue(); $('tab' + view).focus();
});
document.addEventListener('click', e => { if (!e.target.closest('.field')) closeSugg(); });

/* ---------- puzzles + dialogs ---------- */
function open(i) {
 P = i; const g = G().g;
 view = over() ? (solved() ? g.length - 1 : MAX - 1) : shown() - 1;
 if (location.hash !== '#' + (i + 1)) history.replaceState(null, '', '#' + (i + 1));
 $('q').value = ''; closeSugg(); $('msg').textContent = '';
 if ($('dlgPuzzles').open) $('dlgPuzzles').close();
 render(); window.scrollTo({top: 0});
}
function openPicker() {
 let won = 0, played = 0, sum = 0;
 $('pzgrid').innerHTML = PZ.map((z, i) => {
  const st = store.games[z.id], g = st ? st.g : [], w = g.includes(z.name), l = !w && g.length >= MAX;
  if (w || l) { played++; if (w) { won++; sum += g.length; } }
  const label = w ? 'Solved in ' + g.length : l ? 'Missed' : g.length ? 'In progress' : (i === TODAY ? '' : 'Not played');
  const cls = ['pz', w ? 'won' : '', l ? 'lost' : '', i === P ? 'cur' : '', i === TODAY ? 'today' : ''].join(' ');
  return '<button type="button" class="' + cls + '" data-i="' + i + '" aria-label="Puzzle ' + (i + 1) + (i === TODAY ? ', today' : '') + ', ' + (label || 'not played') + '"><span class="num">' + (i + 1) + '</span><span class="st">' + ((w || l) ? esc(z.name) : label) + '</span></button>';
 }).join('');
 $('pzStats').textContent = played ? 'Played ' + played + ' of ' + PZ.length + '. Solved ' + won + (won ? ', in ' + (sum / won).toFixed(1) + ' clues on average.' : '.') : 'You haven’t finished one yet.';
 if (!$('dlgPuzzles').open) $('dlgPuzzles').showModal();
}
$('pzgrid').addEventListener('click', e => { const b = e.target.closest('.pz'); if (b) open(+b.dataset.i); });
$('btnPuzzles').addEventListener('click', openPicker);
$('btnHelp').addEventListener('click', () => $('dlgHelp').showModal());
for (const d of document.querySelectorAll('dialog')) {
 d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
}
$('dlgHelp').addEventListener('close', () => { if (!store.seenHelp) { store.seenHelp = 1; save(); } });
window.addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (n >= 1 && n <= PZ.length && n - 1 !== P) open(n - 1); });

/* ---------- start ---------- */
const h = parseInt(location.hash.slice(1), 10);
open(h >= 1 && h <= PZ.length ? h - 1 : TODAY);
if (!store.seenHelp) $('dlgHelp').showModal();
})();
