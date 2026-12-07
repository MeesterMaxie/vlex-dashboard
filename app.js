// Vlex dashboard test app: pages, detail sheets and actions over placeholder data.
// shortcut: all data below is generated sample data; replace DATA section with API calls when the backend exists.
{
'use strict';

/* ---------------- helpers ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LOCALE = 'en-IE';   // English text, euro amounts: €4,826 · €2.50
const DAY1 = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(LOCALE, { weekday: 'narrow' }));   // 1 Jan 2024 is a Monday
const MON1 = Array.from({ length: 12 }, (_, i) => new Date(2024, i, 1).toLocaleDateString(LOCALE, { month: 'narrow' }));
const nf = (n, d = 0) => Number(n).toLocaleString(LOCALE, { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (n, d = Math.abs(n) >= 100 ? 0 : 2) => Number(n).toLocaleString(LOCALE, { style: 'currency', currency: 'EUR', minimumFractionDigits: d, maximumFractionDigits: d });
const pct = n => (n >= 0 ? '+' : '−') + nf(Math.abs(n), 1) + '%';
const sum = a => a.reduce((x, y) => x + y, 0);
let seed = 20261203;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;      // seeded: same sample data every launch
const pickW = (arr, wf) => { let r = rnd() * sum(arr.map(wf)); return arr.find(x => (r -= wf(x)) < 0) ?? arr[arr.length - 1]; };
const time = t => new Date(t).toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' });
const C = { lime: '#dcf57e', orange: '#ff7a2f', green: '#4fd39a', red: '#f0786a', acc: '#ffee00', amber: '#ff9f43', white: '#f4f2ef', muted: '#a19b96' };

const ICON = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevR: '<path d="M9 6l6 6-6 6"/>', chevD: '<path d="M6 9l6 6 6-6"/>',
  wifi: '<path d="M2 8.8a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0M12 20h.01"/><path d="M3 3l18 18"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
  temp: '<path d="M14 14.8V4a2 2 0 10-4 0v10.8a4 4 0 104 0z"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  nav: '<path d="M3 11l18-8-8 18-2-8-8-2z"/>',
  power: '<path d="M12 3v9M6.3 7a8 8 0 1011.4 0"/>',
  chevL: '<path d="M15 6l-6 6 6 6"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  machine: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h5M8 10h5M8 14h5M16 6v8M8 18h8"/>',
  bottle: '<path d="M8 3h8M9 3v3L7 9v11a1 1 0 001 1h8a1 1 0 001-1V9l-2-3V3"/><path d="M7 13h10"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  bell: '<path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
};
const icon = (k, sw = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const smooth = p => p.reduce((d, [x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const [x0, y0] = p[i - 2] || p[i - 1], [x1, y1] = p[i - 1], [x3, y3] = p[i + 1] || [x, y];
  return d + ` C${x1 + (x - x0) / 6} ${y1 + (y - y0) / 6} ${x - (x3 - x1) / 6} ${y - (y3 - y1) / 6} ${x} ${y}`;
}, '');
const wave = (s, col) => `<svg class="wave" viewBox="0 0 58 22" aria-hidden="true"><path d="${smooth(Array.from({ length: 6 }, (_, i) => [1 + i * 11.2, 11 + Math.sin(i * 1.7 + s) * 8]))}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round"/></svg>`;

/* ---------------- DATA (placeholder) ---------------- */
const PRODUCTS = [
  ['cc', 'CC', 'Coca-Cola 330ml', 'Soft drinks', 2.20, 16], ['cz', 'CZ', 'Coca-Cola Zero 330ml', 'Soft drinks', 2.20, 9],
  ['fo', 'FO', 'Fanta Orange 330ml', 'Soft drinks', 2.20, 6], ['rb', 'RB', 'Red Bull 250ml', 'Soft drinks', 3.00, 7],
  ['sn', 'SN', 'Snickers', 'Candy', 1.80, 11], ['tw', 'TW', 'Twix', 'Candy', 1.80, 6], ['mm', 'MM', "M&M's Peanut", 'Candy', 2.00, 4],
  ['lp', 'LP', "Lay's Paprika", 'Snacks', 2.00, 10], ['dn', 'DN', 'Doritos Nacho', 'Snacks', 2.20, 6], ['po', 'PO', 'Pringles Original', 'Snacks', 2.50, 5],
  ['sb', 'SB', 'Spa Blauw 500ml', 'Healthy', 1.50, 13], ['pb', 'PB', 'Protein bar', 'Healthy', 2.80, 4], ['aj', 'AJ', 'Apple juice 250ml', 'Healthy', 1.90, 3],
].map(([id, ini, name, cat, price, w]) => ({ id, ini, name, cat, price, w }));
const CAT = { 'Soft drinks': C.lime, Snacks: C.orange, Candy: C.white, Healthy: C.muted };
const PW = sum(PRODUCTS.map(p => p.w));
const P = id => PRODUCTS.find(p => p.id === id);

// Machines come from Supabase: each account sees the ones linked to it. Their sales, stock and status are still
// generated sample data, seeded by the machine's id so a machine looks the same on every launch.
const MACHINES = [];   // the signed-in account's machines, filled by setMachines()
const M = id => MACHINES.find(m => m.id === id);
let MW = 1;
const CAP = 8;
const seeded = key => {   // small deterministic random generator per machine
  let x = [...String(key)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) % 2147483646 + 1;
  return () => (x = x * 16807 % 2147483647) / 2147483647;
};
function setMachines(rows) {
  MACHINES.splice(0, MACHINES.length, ...rows.map((r, i) => {
    const R = seeded(r.id), m = { id: r.code, uid: r.id, name: r.name, city: r.city || 'No location yet', lat: r.lat, lng: r.lng, demo: r.is_demo,
      w: .4 + R() * 1.2, fill: .6 + R() * .35, off: false, maint: false, issue: null, temp: 5 };
    const roll = R();   // about 1 in 5 machines has something to look at
    if (roll < .05) Object.assign(m, { off: true, since: `${1 + Math.floor(R() * 5)}h ago` });
    else if (roll < .1) Object.assign(m, { issue: 'cooling', temp: 8 + Math.floor(R() * 3) });
    else if (roll < .14) m.maint = true;
    else if (roll < .22) m.fill = .12 + R() * .12;
    m.slots = Array.from({ length: 30 }, (_, k) => ({ p: PRODUCTS[(k * 7 + i * 3) % PRODUCTS.length], qty: Math.max(0, Math.min(CAP, Math.round(CAP * (m.fill + (R() - .5) * .6)))) }));
    return m;
  }));
  MW = sum(MACHINES.map(m => m.w)) || 1;
  SERIES = makeSeries(MACHINES.length / 14);   // sample revenue grows with the fleet (the 14-machine demo made ~€690 a day)
  MACHINES.forEach(m => { const R = seeded(m.uid + 'week'); m.week = SERIES.week.now.map(v => v * m.w / MW * (.75 + .5 * R())); });
  SALES.length = 0;
  if (MACHINES.some(x => !x.off && !x.maint)) for (let t = Date.now() - 120e3, i = 0; i < 60; i++, t -= (1 + rnd() * 5) * 60e3) SALES.push(makeSale(t));
  S.recent = [];
  MACHINES.slice(0, 2).forEach(m => remember('machine:' + m.id, m.id, m.name));
  remember('report:week', icon('doc', 1.8), 'Week report'); remember('product:cc', 'CC', P('cc').name);
}
const stock = m => sum(m.slots.map(s => s.qty)) / (m.slots.length * CAP);
const empty = m => m.slots.filter(s => s.qty === 0).length;
const needs = m => m.slots.filter(s => s.qty < CAP / 2);
const status = m => m.off ? 'off' : m.maint ? 'maint' : m.issue ? 'issue' : stock(m) < .35 ? 'low' : 'ok';
const ST = { ok: ['Online', C.green], low: ['Refill soon', C.amber], issue: ['Cooling issue', C.amber], off: ['Offline', C.red], maint: ['Maintenance', C.muted] };
const RANK = { off: 4, issue: 3, low: 2, maint: 1, ok: 0 };
const online = () => MACHINES.filter(m => !m.off && !m.maint).length;

const alerts = () => MACHINES.flatMap(m => {
  const a = [];
  if (m.off) a.push({ m, k: 0, icon: 'wifi', col: C.red, title: `${m.id} is offline`, sub: `${m.name} · ${m.since}`, btn: 'Check', act: `machine:${m.id}`, v: m.since });
  if (m.issue === 'cooling') a.push({ m, k: 1, icon: 'temp', col: C.amber, title: `${m.id} is too warm`, sub: `${m.name} · ${m.temp} °C`, btn: 'Check', act: `machine:${m.id}`, v: `${m.temp} °C` });
  if (!m.off && !m.maint && stock(m) < .35) a.push({ m, k: 2, icon: 'box', col: C.amber, title: `${m.id} needs a refill`, sub: `${m.name} · ${empty(m)} slots empty`, btn: 'Plan', act: `refill:${m.id}`, v: `${Math.round(stock(m) * 100)}% stock` });
  return a;
}).sort((a, b) => a.k - b.k);

const PER = {
  today: { label: 'Today', eyebrow: 'Revenue today', vs: 'vs yesterday', unit: 'hour', cur: 'Today', prev: 'Yesterday', basket: 2.46 },
  week: { label: 'Week', eyebrow: 'Revenue this week', vs: 'vs last week', unit: 'day', cur: 'This week', prev: 'Last week', basket: 2.50 },
  month: { label: 'Month', eyebrow: 'Revenue this month', vs: 'vs last month', unit: 'day', cur: 'This month', prev: 'Last month', basket: 2.53 },
  year: { label: 'Year', eyebrow: 'Revenue this year', vs: 'vs last year', unit: 'month', cur: 'This year', prev: 'Last year', basket: 2.48 },
};
const HOURS = [4, 9, 18, 26, 22, 30, 41, 64, 52, 33, 28, 36, 47, 39, 24, 15, 8];   // 06:00 … 22:00
const jit = (a, k) => a.map(v => Math.round(v * (1 - k + 2 * k * rnd())));
let SERIES;
const makeSeries = (k = 1) => {
  const day = 690 * k, hourly = HOURS.map(h => h / sum(HOURS) * day);
  const m30 = Array.from({ length: 30 }, (_, i) => day * ([5, 6].includes(i % 7) ? .82 : 1.05));
  const yr = [.82, .85, .95, 1, 1.05, 1.1, .9, .88, 1.08, 1.1, 1.06, 1.12].map(f => f * day * 30.4);
  return {
    today: { labels: HOURS.map((_, i) => String(6 + i).padStart(2, '0')), now: jit(hourly, .12), prev: jit(hourly, .15) },
    week: { labels: DAY1, now: [612, 701, 655, 742, 838, 712, 566].map(v => Math.round(v * k)), prev: [580, 640, 690, 620, 720, 760, 483].map(v => Math.round(v * k)) },
    month: { labels: m30.map((_, i) => String(i + 1)), now: jit(m30, .15), prev: jit(m30, .15) },
    year: { labels: MON1, now: jit(yr, .06), prev: jit(yr.map(v => v * .9), .06) },
  };
};
const T = p => {
  const s = SERIES[p], rev = sum(s.now), prev = sum(s.prev), b = PER[p].basket;
  return { rev, prev, change: (rev / prev - 1) * 100, sold: Math.round(rev / b), soldPrev: Math.round(prev / (b - .06)), basket: b, basketPrev: b - .06 };
};
const mRev = (m, p) => T(p).rev * m.w / MW;
const pSold = (pr, p) => Math.round(T(p).sold * pr.w / PW);
const PAY = [['Card', .55, C.white], ['Mobile pay', .28, C.acc], ['Coins', .17, C.amber]];

const PAYS = [['Card', 55], ['Google Pay', 16], ['Apple Pay', 12], ['Coins', 17]];
const makeSale = t => {
  const m = pickW(MACHINES.filter(x => !x.off && !x.maint), x => x.w), p = pickW(PRODUCTS, x => x.w);
  return { t, m, p, pay: pickW(PAYS, x => x[1])[0] };
};
const SALES = [];   // filled by setMachines()
const payGroup = pay => pay === 'Card' ? 'card' : pay === 'Coins' ? 'coins' : 'mobile';

/* ---------------- state ---------------- */
const loadPrefs = () => { try { return { offline: true, low: true, daily: false, ...JSON.parse(localStorage.getItem('vlex-prefs') || '{}') }; } catch { return { offline: true, low: true, daily: false }; } };
const S = { tab: 'home', period: 'week', sort: 'pop', mfilter: 'all', payf: 'all', salesN: 10, q: '', busy: {}, resolved: [], prefs: loadPrefs(), pick: {} };
const remember = (act, ini, label) => { S.recent = [{ act, ini, label }, ...S.recent.filter(r => r.act !== act)].slice(0, 6); };
S.recent = [];
const stack = [];   // open bottom sheets (render functions), top = last

/* ---------------- building blocks ---------------- */
const seg = () => `<div class="seg glass" role="tablist" aria-label="Period">${Object.entries(PER).map(([k, v]) =>
  `<button role="tab" aria-selected="${k === S.period}" class="${k === S.period ? 'on' : ''}" data-act="period:${k}">${v.label}</button>`).join('')}</div>`;
const delta = n => `<span class="delta ${n < 0 ? 'down' : ''}">${pct(n)}</span>`;
const dot = m => `<span class="status" style="--c:${ST[status(m)][1]}" aria-label="${ST[status(m)][0]}"></span>`;
const stockBar = m => { const lvl = Math.round(stock(m) * 10), col = ST[status(m)][1] === C.green ? C.lime : ST[status(m)][1];
  return `<div class="stock" aria-label="Stock ${Math.round(stock(m) * 100)}%">${Array.from({ length: 10 }, (_, i) => `<span style="${i < lvl ? 'background:' + col : ''}"></span>`).join('')}</div>`; };
const LOGO = `<svg class="mark" viewBox="338 0 512 384" aria-label="Vlex"><path fill="#fff" d="M514.114,252.59L421.593,283.97L508.708,238.77L562.644,210.784L585.389,268.799L710.102,101.214L551.898,183.301L497.947,211.287L338.03,294.267L491.059,193.695L542.681,159.784L785.045,0.512L849.952,0.512L815.846,46.348L607.765,325.941L565.238,383.079L542.846,325.941L514.114,252.59Z"/><path fill="#fff" d="M415.404,0.512L480.313,0.512L524.716,113.9L598.359,88.384L519.184,140.406L519.187,140.39L480.222,166.003L415.404,0.512Z"/></svg>`;
const pageHead = (title, sub) => `<header class="page"><button class="icon-btn back" data-act="back" aria-label="Back">${icon('chevL', 1.8)}</button><div><h1 class="display">${title}</h1><p class="muted">${sub}</p></div>
  <button class="icon-btn ml-auto" data-act="search" aria-label="Search">${icon('search', 1.8)}</button><button class="avatar" data-act="profile" aria-label="Profile">${initials()}</button></header>`;
const machineRow = (m, right) => `<button class="row" data-act="machine:${m.id}">
  <div class="thumb">${dot(m)}</div>
  <div><div class="name">${esc(m.name)}</div><div class="facts"><span>${m.id} · ${ST[status(m)][0]}</span></div>${stockBar(m)}</div>
  <div class="num">${right ?? `${eur(mRev(m, S.period))}<small>${PER[S.period].cur.toLowerCase()}</small>`}</div></button>`;
const productRow = (p, i) => `<button class="row" data-act="product:${p.id}">
  <div class="thumb">${p.ini}</div>
  <div><div class="name">${esc(p.name)}</div><div class="facts"><span><i style="background:var(--lime)"></i>${nf(pSold(p, S.period))} sold</span><span><i style="background:var(--green)"></i>${eur(pSold(p, S.period) * p.price, 0)}</span></div></div>
  ${wave(i * 1.3, i ? C.white : C.lime)}</button>`;
const saleRow = s => `<div class="row"><div class="thumb">${s.p.ini}</div>
  <div><div class="name">${esc(s.p.name)}</div><div class="facts"><span>${s.m.id} · ${time(s.t)} · ${s.pay}</span></div></div>
  <div class="num">${eur(s.p.price, 2)}</div></div>`;
const alertRow = a => `<div class="alert"><span class="ic" style="background:color-mix(in srgb, ${a.col} 16%, transparent);color:${a.col}">${icon(a.icon)}</span>
  <div><b>${a.title}</b><small>${esc(a.sub)}</small></div><button class="go" data-act="${a.act}">${a.btn}</button></div>`;
const sortedProducts = () => [...PRODUCTS].sort(S.sort === 'name' ? (a, b) => a.name.localeCompare(b.name)
  : S.sort === 'rev' ? (a, b) => pSold(b, S.period) * b.price - pSold(a, S.period) * a.price : (a, b) => pSold(b, S.period) - pSold(a, S.period));
const SORTS = { pop: 'Popularity', rev: 'Revenue', name: 'Name A–Z' };

function chart(s) {
  const W = 320, H = 180, L = 30, n = s.now.length, all = [...s.now, ...s.prev];
  let lo = Math.min(...all) * .9, hi = Math.max(...all) * 1.06;
  const mag = 10 ** Math.floor(Math.log10((hi - lo) / 2)), step = [1, 2, 2.5, 5, 10].map(k => k * mag).find(v => v >= (hi - lo) / 2);
  lo = Math.floor(lo / step) * step; let top = lo + step; while (top < hi) top += step; hi = top;
  const x = i => L + 8 + i * (W - L - 16) / (n - 1), y = v => 14 + (1 - (v - lo) / (hi - lo)) * (H - 40);
  const k = s.now.indexOf(Math.max(...s.now)), tx = Math.min(W - 26, Math.max(L + 26, x(k)));
  const fmt = v => v >= 1000 ? (v / 1000).toLocaleString(LOCALE, { maximumFractionDigits: 1 }) + 'k' : nf(v);
  const show = i => n <= 12 || i % (n > 20 ? 7 : 4) === 0;
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue, ${PER[S.period].cur.toLowerCase()} vs ${PER[S.period].prev.toLowerCase()}">
    <defs><linearGradient id="pill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(255 255 255 / .28)"/><stop offset="1" stop-color="rgb(255 255 255 / .02)"/></linearGradient></defs>`;
  for (let v = lo; v <= hi + 1e-9; v += step) out += `<text x="0" y="${y(v) + 4}" fill="#a19b96" font-size="10">${fmt(v)}</text>`;
  out += `<rect x="${x(k) - 11}" y="${y(s.now[k]) - 6}" width="22" height="${H - 26 - y(s.now[k]) + 6}" rx="11" fill="url(#pill)"/>`;
  out += `<path d="${smooth(s.prev.map((v, i) => [x(i), y(v)]))}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/>`;
  out += `<path d="${smooth(s.now.map((v, i) => [x(i), y(v)]))}" fill="none" stroke="${C.acc}" stroke-width="2.4"/>`;
  out += `<circle cx="${x(k)}" cy="${y(s.now[k])}" r="4.5" fill="${C.acc}" stroke="#141b26" stroke-width="2"/>`;
  out += `<rect x="${tx - 30}" y="${y(s.now[k]) - 34}" width="60" height="22" rx="11" fill="#0d0b0a" stroke="rgb(255 255 255 / .15)"/>
    <text x="${tx}" y="${y(s.now[k]) - 19}" font-size="11" font-weight="500" fill="#fff" text-anchor="middle">${eur(s.now[k], 0)}</text>`;
  s.labels.forEach((d, i) => { if (show(i)) out += `<text x="${x(i)}" y="${H - 6}" fill="${i === k ? '#fff' : '#a19b96'}" font-size="11" text-anchor="middle">${d}</text>`; });
  return out + '</svg>';
}

/* ---------------- pages ---------------- */
function home() {
  const p = S.period, t = T(p), per = PER[p], al = alerts();
  const best = [...PRODUCTS].sort((a, b) => pSold(b, p) - pSold(a, p))[0];
  const refill = MACHINES.filter(m => !m.off && !m.maint && stock(m) < .35).length;
  const s = SERIES[p].now, lo = Math.min(...s), hi = Math.max(...s);
  const sk = s.indexOf(hi), labels = SERIES[p].labels;
  const fleet = sum(MACHINES.map(stock)) / MACHINES.length, top5 = [...PRODUCTS].sort((a, b) => pSold(b, p) - pSold(a, p)).slice(0, 5);
  const now = new Date(), dow = (now.getDay() + 6) % 7 + 1;
  const [frac, progLabel] = { today: [now.getHours() / 24, `${now.getHours()}:00 of 24:00`], week: [dow / 7, `Day ${dow} of 7`],
    month: [now.getDate() / 30, `Day ${now.getDate()} of the month`], year: [(now.getMonth() + 1) / 12, `Month ${now.getMonth() + 1} of 12`] }[p];
  const head = (label, ic) => `<div class="w-head"><span>${label}</span>${icon(ic)}</div>`;
  const alertTile = al.length
    ? `<section class="w wide w-alert"><button class="w-head" data-act="tab:alerts"><span>Needs you · ${al.length}</span><span class="see">See all ${icon('chevR')}</span></button>
        ${al.map(a => `<button class="w-row" data-act="${a.act}"><i style="--c:${a.col}"></i><b>${a.title}</b><span>${esc(a.v)}</span>${icon('chevR', 2)}</button>`).join('')}</section>`
    : `<button class="w wide calm" data-act="tab:alerts">${head('Alerts', 'check')}<div class="w-big">All clear</div><div class="w-sub">All machines running smoothly</div></button>`;
  return `
  <section class="hb">
    <div class="hb-bar">${LOGO}<button class="icon-btn" data-act="search" aria-label="Search">${icon('search', 1.8)}</button><button class="avatar" data-act="profile" aria-label="Profile">${initials()}</button></div>
    <div class="hb-machines" aria-hidden="true"><img src="img/machines.svg" alt="" width="390" height="1164"></div>
    <div class="greet">
      <p class="display">${now.toLocaleDateString(LOCALE, { weekday: 'long' })}<b>${now.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long' })}</b></p>
      <small>${esc(userName())} · ${online()} of ${MACHINES.length} machines online</small></div>
  </section>

  <div class="widgets">
    <section class="w wide sales-x${S.salesOpen ? ' open' : ''}">
      <button class="sx-top" data-act="salesx" aria-expanded="${!!S.salesOpen}" aria-controls="sxMore">
        <div class="w-head"><span>Sales · ${per.cur.toLowerCase()}</span><span class="sx-btn" aria-label="Show more">${icon('chevD')}</span></div>
        <div class="sx-row"><div class="w-big">${eur(t.rev, 0)}</div>
          <div class="w-barchart sx-mini" aria-hidden="true">${s.map((v, i) => `<i class="${i === sk ? 'on' : ''}" style="height:${Math.round(18 + 82 * (v - lo) / (hi - lo || 1))}%"></i>`).join('')}</div></div>
        <div class="w-sub"><b>${nf(t.sold)}</b> sold · <span class="${t.change < 0 ? 'down' : 'up'}">${t.change < 0 ? '▼' : '▲'} ${nf(Math.abs(t.change), 1)}% ${per.vs}</span></div>
      </button>
      <div class="sx-more" id="sxMore"${S.salesOpen ? '' : ' inert'}><div>
        ${seg()}
        <div class="w-barchart">${s.map((v, i) => `<i class="${i === sk ? 'on' : ''}" style="height:${Math.round(18 + 82 * (v - lo) / (hi - lo || 1))}%">${i === sk ? `<b>${eur(v, 0)}</b>` : ''}</i>`).join('')}</div>
        ${s.length <= 12 ? `<div class="w-axis">${labels.map(l => `<span>${l}</span>`).join('')}</div>` : ''}
        <div class="sx-stats">
          <div><small>${per.prev}</small><b>${eur(t.prev, 0)}</b></div>
          <div><small>Products sold</small><b>${nf(t.sold)} <em class="${t.soldPrev > t.sold ? 'down' : ''}">${pct((t.sold / t.soldPrev - 1) * 100)}</em></b></div>
          <div><small>Average basket</small><b>${eur(t.basket, 2)}</b></div>
          <div><small>Best ${per.unit}</small><b>${s.length <= 12 ? labels[sk] + ' · ' : ''}${eur(hi, 0)}</b></div>
        </div>
        <button class="sx-open" data-act="tab:sales">Open sales ${icon('chevR')}</button>
      </div></div>
    </section>
    <div class="wrow">
    <button class="w" data-act="tab:machines">${head('Machines', 'machine')}
      <div class="w-bars">${MACHINES.map(m => `<i style="background:${ST[status(m)][1]}"></i>`).join('')}</div>
      <div class="w-big">${online()}<small>/${MACHINES.length}</small></div><div class="w-sub">online now</div></button>
    <button class="w" data-act="tab:stock">${head('Stock', 'box')}
      <div class="w-big">${refill || 'All'}</div><div class="w-sub">${refill ? `machine${refill > 1 ? 's' : ''} to refill` : 'stocked up'}</div>
      <div class="w-track"><u style="width:${Math.round(fleet * 100)}%"></u></div><div class="w-sub">Fleet ${Math.round(fleet * 100)}% full</div></button>
    </div>
    <div class="wrow b">
    <button class="w" data-act="tab:products">${head('Products', 'bottle')}
      <div class="w-cols">${top5.map((x, i) => `<i class="${i ? '' : 'on'}" style="height:${Math.round(pSold(x, p) / pSold(top5[0], p) * 100)}%"></i>`).join('')}</div>
      <div class="w-big w-name">${esc(best.name.replace(/ \d+ml$/, ''))}</div><div class="w-sub">${nf(pSold(best, p))} sold · best seller</div></button>
    <button class="w" data-act="tab:reports">${head(`${per.label} report`, 'doc')}
      <div class="w-big">${pct(t.change)}</div><div class="w-sub">${per.vs}</div>
      <div class="w-seg">${Array.from({ length: 6 }, (_, i) => `<i class="${i < Math.round(frac * 6) ? 'on' : ''}"></i>`).join('')}</div><div class="w-sub">${progLabel}</div></button>
    </div>
    ${alertTile}
  </div>

  <h2 class="sec">Recently opened</h2>
  <div class="recent">${S.recent.map(r => `<button class="rchip" data-act="${r.act}"><span>${r.ini}</span>${esc(r.label)}</button>`).join('')}</div>
  <p class="sample">Sample data · test version</p>`;
}

function productsPage() {
  const p = S.period, per = PER[p], best = [...PRODUCTS].sort((a, b) => pSold(b, p) - pSold(a, p))[0];
  const cats = Object.keys(CAT).map(c => [c, sum(PRODUCTS.filter(x => x.cat === c).map(x => pSold(x, p)))]);
  const catTotal = sum(cats.map(c => c[1])), r = 52, circ = 2 * Math.PI * r;
  let off = 0;
  const donut = cats.map(([c, v]) => { const len = circ * v / catTotal, d = `<circle cx="64" cy="64" r="${r}" fill="none" stroke="${CAT[c]}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${Math.max(0, len - 9)} ${circ}" stroke-dashoffset="${-off}"/>`; off += len; return d; }).join('');
  return `${pageHead('Products', `${PRODUCTS.length} products · ${per.cur.toLowerCase()}`)}
  ${seg()}
  <button class="card glass best" data-act="product:${best.id}">
    <div>
      <h2>Best seller</h2>
      <div class="best-trend">${wave(0, '#fff')}${delta(6)}</div>
      <div class="big">${eur(pSold(best, p) * best.price, 0)}</div>
      <p class="muted" style="font-size:12px">${nf(pSold(best, p))} sold ${per.cur.toLowerCase()}</p>
    </div>
    <div class="tile"><svg viewBox="0 0 64 110" aria-hidden="true">
      <defs><linearGradient id="can" x1="0" x2="1"><stop offset="0" stop-color="#4a4441"/><stop offset=".35" stop-color="#8b837e"/><stop offset=".6" stop-color="#2b2725"/><stop offset="1" stop-color="#171412"/></linearGradient></defs>
      <rect x="8" y="12" width="48" height="90" rx="10" fill="url(#can)"/><ellipse cx="32" cy="12" rx="22" ry="6" fill="#a8a09a"/><ellipse cx="32" cy="12" rx="15" ry="3.5" fill="#6b645f"/>
      <rect x="8" y="46" width="48" height="22" fill="#ff7a2f" opacity=".9"/><text x="32" y="61" text-anchor="middle" font-family="Helvetica, sans-serif" font-size="9" font-weight="700" fill="#121212">${best.ini}</text>
    </svg><span>${esc(best.name)}</span></div>
  </button>
  <section class="card glass">
    <div class="head"><h2>Sales by category</h2></div>
    <div class="donut-row">
      <div class="donut"><svg viewBox="0 0 128 128" aria-hidden="true">${donut}</svg><div class="c"><b>${nf(catTotal)}</b><span class="muted">items</span></div></div>
      <div class="rows">${cats.map(([c, v]) => `<div><i style="background:${CAT[c]}"></i><span>${c}</span><span>${Math.round(v / catTotal * 100)}%</span></div>`).join('')}</div>
    </div>
  </section>
  <section class="card glass">
    <div class="head"><h2>All products</h2><button class="select" data-act="sort">${SORTS[S.sort]} ${icon('chevD')}</button></div>
    ${sortedProducts().map(productRow).join('')}
  </section>`;
}

function reportsPage() {
  const p = S.period, t = T(p), per = PER[p];
  const hs = HOURS.map(h => h / sum(HOURS) * t.sold / (p === 'today' ? 1 : { week: 7, month: 30, year: 365 }[p])), hk = hs.indexOf(Math.max(...hs));
  return `${pageHead('Reports', `${per.cur} · ${per.vs}`)}
  ${seg()}
  <section class="card glass">
    <div class="head"><h2>${per.cur} summary</h2></div>
    ${reportText().map(([k, v]) => `<div class="kv"><span>${k}</span><span>${esc(v)}</span></div>`).join('')}
    <div class="actions"><button class="btn primary" data-act="copy">${icon('copy')}Copy summary</button></div>
  </section>
  <section class="card glass">
    <div class="head"><h2>Compared with ${per.prev.toLowerCase()}</h2></div>
    <div class="grid2" style="margin:0">
      ${t2('Revenue', eur(t.rev, 0), t.change)}${t2('Products sold', nf(t.sold), (t.sold / t.soldPrev - 1) * 100)}
      ${t2('Average basket', eur(t.basket, 2), (t.basket / t.basketPrev - 1) * 100)}${t2('Per machine', eur(t.rev / MACHINES.length, 0))}
    </div>
  </section>
  <section class="card glass">
    <div class="head"><h2>Peak hours</h2><span class="ml-auto muted" style="font-size:13px">${p === 'today' ? 'Today' : 'Average per day'}</span></div>
    <div class="display" style="font-size:22px">${String(6 + hk).padStart(2, '0')}:00 – ${String(7 + hk).padStart(2, '0')}:00</div>
    <p class="muted" style="font-size:13px;margin:2px 0 14px">Busiest hour · ${nf(hs[hk])} sales</p>
    <div class="hours">${hs.map((v, i) => `<div class="${i === hk ? 'peak' : ''}" style="height:${v / hs[hk] * 100}%"></div>`).join('')}</div>
    <div class="axis"><span>06</span><span>10</span><span>14</span><span>18</span><span>22</span></div>
  </section>`;
}

function machinesPage() {
  const groups = { all: MACHINES, ok: MACHINES.filter(m => status(m) === 'ok'), attention: MACHINES.filter(m => ['low', 'issue'].includes(status(m))), off: MACHINES.filter(m => ['off', 'maint'].includes(status(m))) };
  const names = { all: 'All', ok: 'Online', attention: 'Needs attention', off: 'Offline & maintenance' };
  const list = groups[S.mfilter];
  return `${pageHead('Machines', `${online()} of ${MACHINES.length} online`)}
  ${MACHINES.some(m => m.lat != null) ? mapView() : ''}
  <div class="chips">${Object.keys(groups).map(k => `<button class="chip ${k === S.mfilter ? 'on' : ''}" data-act="mfilter:${k}">${names[k]} · ${groups[k].length}</button>`).join('')}</div>
  ${list.length ? list.map(m => machineRow(m)).join('') : `<div class="card glass empty"><b>No machines here</b>Try another filter</div>`}
  <div class="actions"><button class="btn ghost" data-act="linksheet">${icon('plus')}Add machine</button></div>`;
}

function mapView() {
  // Randstad view; machines outside it (Eindhoven) get a corner pin
  const W = 330, H = 340, b = { la0: 51.83, la1: 52.46, ln0: 4.18, ln1: 5.2 };
  const px = ln => (ln - b.ln0) / (b.ln1 - b.ln0) * W, py = la => (b.la1 - la) / (b.la1 - b.la0) * H;
  const clusters = [];
  Object.values(MACHINES.reduce((o, m) => ((o[m.city] ??= { cities: [m.city], ms: [] }).ms.push(m), o), {})).forEach(c => {
    const la = sum(c.ms.map(m => m.lat)) / c.ms.length, ln = sum(c.ms.map(m => m.lng)) / c.ms.length;
    const inside = la > b.la0 && la < b.la1 && ln > b.ln0 && ln < b.ln1;
    Object.assign(c, inside ? { x: px(ln), y: py(la) } : { x: W - 34, y: H - 34, away: true });
    const near = c.away ? clusters.find(k => k.away) : clusters.find(k => !k.away && Math.hypot(k.x - c.x, k.y - c.y) < 36);   // pins that would overlap become one
    if (near) { near.cities.push(...c.cities); near.ms.push(...c.ms); near.x = (near.x + c.x) / 2; near.y = (near.y + c.y) / 2; } else clusters.push(c);
  });
  const pins = clusters.map(c => {
    const worst = c.ms.map(status).sort((a, b2) => RANK[b2] - RANK[a])[0], col = ST[worst][1], r = 11 + c.ms.length * 2.5;
    const left = c.x > W - 90 || clusters.some(k => k !== c && k.x > c.x && k.x - c.x < 90 && Math.abs(k.y - c.y) < 20), label = (c.away && c.cities.length > 1 ? 'Elsewhere' : c.cities.join(' & ')) + (c.away ? ' ↘' : '');
    return `<g data-act="${c.ms.length > 1 ? 'city:' + c.cities.join('|') : 'machine:' + c.ms[0].id}" role="button" tabindex="0" aria-label="${label}, ${c.ms.length} machines" style="cursor:pointer">
      <circle cx="${c.x}" cy="${c.y}" r="${r + 8}" fill="transparent"/>
      <circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-opacity=".6" ${c.away ? 'stroke-dasharray="3 3"' : ''}/>
      <text x="${c.x}" y="${c.y + 4}" text-anchor="middle" font-size="12" font-weight="500" fill="#fff">${c.ms.length}</text>
      <text x="${left ? c.x - r - 6 : c.x + r + 6}" y="${c.y + 4}" text-anchor="${left ? 'end' : 'start'}" font-size="11" fill="#a19b96">${label}</text></g>`;
  }).join('');
  return `<div class="map card glass" style="padding:0"><svg viewBox="0 0 ${W} ${H}" aria-label="Machine map">
      <defs><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="rgb(255 255 255 / .08)"/></pattern>
      <linearGradient id="sea" x1="0" x2="1"><stop offset="0" stop-color="rgb(255 255 255 / .06)"/><stop offset="1" stop-color="rgb(255 255 255 / 0)"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#dots)"/><rect width="70" height="${H}" fill="url(#sea)"/>
      <text x="12" y="40" font-size="11" fill="#a19b96">North Sea</text>${pins}</svg></div>`;   // pin colours match the status dots in the list below
}

function salesPage() {
  const p = S.period, t = T(p), per = PER[p];
  const list = SALES.filter(s => S.payf === 'all' || payGroup(s.pay) === S.payf);
  return `${pageHead('Sales', `${nf(t.sold)} products sold · ${per.cur.toLowerCase()}`)}
  ${seg()}
  <section class="card glass">
    <p class="eyebrow">${per.eyebrow}</p>
    <div class="rev-big"><span class="display">${eur(t.rev, 0)}</span>${delta(t.change)}</div>
    <div class="fig">${chart(SERIES[p])}</div>
  </section>
  <section class="card glass">
    <div class="head"><h2>How customers pay</h2></div>
    <div class="split">${PAY.map(([, f, col]) => `<span style="flex:${f};background:${col}"></span>`).join('')}</div>
    ${PAY.map(([n, f, col]) => `<div class="kv"><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${col};margin-right:8px"></i>${n}</span><span>${Math.round(f * 100)}% · ${eur(t.rev * f, 0)}</span></div>`).join('')}
  </section>
  <section class="card glass">
    <div class="head"><h2>Transactions</h2><span class="ml-auto" style="font-size:12px;color:var(--green)">● Live</span></div>
    <div class="chips">${[['all', 'All'], ['card', 'Card'], ['mobile', 'Mobile pay'], ['coins', 'Coins']].map(([k, n]) => `<button class="chip ${k === S.payf ? 'on' : ''}" data-act="payf:${k}">${n}</button>`).join('')}</div>
    <div id="txlist">${list.slice(0, S.salesN).map(saleRow).join('') || '<div class="empty">No transactions</div>'}</div>
    ${list.length > S.salesN ? `<button class="more" data-act="more">Show more</button>` : ''}
  </section>`;
}

function stockPage() {
  const fleet = sum(MACHINES.map(stock)) / MACHINES.length, emp = sum(MACHINES.map(empty));
  const toFill = sum(MACHINES.map(m => sum(needs(m).map(s => CAP - s.qty))));
  const byLow = [...MACHINES].sort((a, b) => stock(a) - stock(b));
  const need = PRODUCTS.map(p => [p, sum(MACHINES.flatMap(m => needs(m).filter(s => s.p === p).map(s => CAP - s.qty)))]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return `${pageHead('Stock', 'Across all machines')}
  <div class="grid2">
    <div class="t2 glass"><small>Fleet stock</small><b>${Math.round(fleet * 100)}%</b></div>
    <div class="t2 glass"><small>Empty slots</small><b>${emp}</b></div>
    <div class="t2 glass" style="grid-column:span 2"><small>Items needed to refill everything below half</small><b>${toFill} items</b></div>
  </div>
  <section class="card glass">
    <div class="head"><h2>Lowest stock first</h2></div>
    ${byLow.map(m => { const n = needs(m).length, reach = !m.off;
      return `<div class="row" data-act="machine:${m.id}" role="button" tabindex="0">
        <div class="thumb">${dot(m)}</div>
        <div><div class="name">${esc(m.name)}</div><div class="facts"><span>${m.id} · ${Math.round(stock(m) * 100)}% stocked</span></div>${stockBar(m)}</div>
        ${n && reach ? `<button class="go" data-act="refill:${m.id}">Refill</button>` : `<button class="go ghost" disabled>${n ? 'Offline' : 'Full'}</button>`}</div>`; }).join('')}
  </section>
  <section class="card glass">
    <div class="head"><h2>Most needed products</h2></div>
    ${need.length ? need.map(([p, n]) => `<button class="row" data-act="product:${p.id}"><div class="thumb">${p.ini}</div><div><div class="name">${esc(p.name)}</div><div class="facts"><span>${p.cat}</span></div></div><div class="num">${n}<small>items</small></div></button>`).join('') : '<div class="empty"><b>Everything is stocked</b>No slots below half</div>'}
  </section>`;
}

function alertsPage() {
  const al = alerts();
  return `${pageHead('Alerts', al.length ? `${al.length} open` : 'All clear')}
  <section class="card glass">
    <div class="head"><h2>Open</h2></div>
    ${al.length ? al.map(alertRow).join('') : `<div class="empty"><b>All machines running smoothly</b>New problems will show up here</div>`}
  </section>
  <section class="card glass">
    <div class="head"><h2>Resolved today</h2></div>
    ${S.resolved.length ? S.resolved.map(r => `<div class="kv"><span>${icon('check')}</span><span style="flex:1;text-align:left;font-weight:400">${esc(r.text)}</span><span class="muted" style="font-weight:400">${time(r.t)}</span></div>`).join('').replace(/<svg/g, '<svg style="width:16px;height:16px;color:var(--green);vertical-align:-3px"')
      : '<div class="empty">Nothing resolved yet today</div>'}
  </section>
  <button class="more glass" data-act="profile" style="border-radius:20px">Notification settings</button>`;
}

const userName = () => S.user?.user_metadata?.full_name || S.user?.email?.split('@')[0] || '';
const initials = () => userName().split(/[\s._-]+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';

/* ---------------- sign in (Supabase Auth) ---------------- */
const CFG = window.VLEX_CONFIG || {};
// Remember me: Supabase saves the session through authStore.
// Ticked -> kept: in the Android app by the app itself (saved to disk at once; WebView storage is written lazily and a
// swipe-away can lose it), in a browser in localStorage. Unticked -> sessionStorage, gone when the app/browser closes.
// An unticked choice lasts only for that session, so the box starts ticked after every relaunch.
const REMEMBER = 'vlex-remember';
const remembered = () => { try { return sessionStorage.getItem(REMEMBER) !== '0'; } catch { return true; } };
const app = window.VlexApp?.getItem ? { getItem: k => window.VlexApp.getItem(k), setItem: (k, v) => window.VlexApp.setItem(k, v), removeItem: k => window.VlexApp.removeItem(k) } : null;
const store = () => remembered() ? app || localStorage : sessionStorage;
// TEMPORARY sign-in diagnostics: a short log kept across relaunches, shown under the sign-in form. Remove once remember me is confirmed on the phone.
const DBG = 'vlex-debug', where = () => store() === app ? 'app' : store() === localStorage ? 'local' : 'session';
const dbgRead = () => { try { return JSON.parse((app ? app.getItem(DBG) : localStorage.getItem(DBG)) || '[]'); } catch { return []; } };
const dbg = m => { const s = JSON.stringify([...dbgRead(), new Date().toLocaleTimeString(LOCALE) + ' ' + m].slice(-60)); try { app ? app.setItem(DBG, s) : localStorage.setItem(DBG, s); } catch {} };
const peek = (s, k) => { try { const v = s?.getItem(k); if (v == null) return `none (${v === null ? 'null' : typeof v})`; const j = JSON.parse(v); return 'yes, expires ' + new Date(j.expires_at * 1000).toLocaleTimeString(LOCALE); } catch (e) { return 'unreadable: ' + e.message; } };
const authStore = {
  getItem: k => { try { return store().getItem(k); } catch { return null; } },
  setItem: (k, v) => { try { store().setItem(k, v); dbg(`saved ${k.replace(/^sb-\w+-/, '')} -> ${where()}`); } catch (e) { dbg('save failed: ' + e.message); } },   // token refreshes land in the same place as the sign-in
  removeItem: k => { dbg(`removed ${k.replace(/^sb-\w+-/, '')}`); for (const s of [app, localStorage, sessionStorage]) try { s?.removeItem(k); } catch {} },
};
const sb = CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase
  ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { storage: authStore, persistSession: true,
      debug: (m, ...a) => /error|remove|recover|refresh|lock/i.test(m) && dbg('supabase: ' + String(m).slice(0, 90) + (a.length ? ' ' + JSON.stringify(a).slice(0, 80) : '')) } }) : null;
{ const k = sb && `sb-${new URL(CFG.supabaseUrl).hostname.split('.')[0]}-auth-token`;
  dbg(`--- launch · app storage: ${app ? 'yes' : 'NO (old app or browser)'} · remember: ${remembered() ? 'on' : 'off'}`);
  if (k) dbg(`stored session · app: ${app ? peek(app, k) : '-'} · local: ${peek(localStorage, k)} · session: ${peek(sessionStorage, k)}`); }
const AUTH = {
  // mode: [title, text, fields [name, label, type, autocomplete], button, links [mode, label]]
  signin: ['Sign in', 'Welcome back', [['email', 'Email', 'email', 'email'], ['password', 'Password', 'password', 'current-password']], 'Sign in', [['reset', 'Forgot password'], ['signup', 'New here? Sign up']]],
  signup: ['Sign up', 'Create your Vlex account', [['name', 'Name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['password', 'Password', 'password', 'new-password']], 'Create account', [['signin', 'Have an account? Sign in']]],
  reset: ['Reset password', 'We email you a link to set a new one', [['email', 'Email', 'email', 'email']], 'Send reset link', [['signin', 'Back to sign in']]],
  newpass: ['Set a new password', 'At least 8 characters', [['password', 'New password', 'password', 'new-password']], 'Save password', []],
};
const authHero = back => `<div class="a-hero">${back ? `<button class="a-back" type="button" data-act="auth:${back}" aria-label="Back">${icon('chevL')}</button>` : ''}
  <div class="a-chips"><span>${icon('trend')}Live sales</span><span>${icon('box')}Stock alerts</span></div></div>`;
function loginPage() {
  S.auth ||= 'start';
  const why = sb ? '' : !CFG.supabaseUrl ? 'Sign-in is not set up yet' : 'Sign-in needs an internet connection';
  const dbgBox = `<details class="dbg"><summary>Sign-in diagnostics</summary><pre>${esc(dbgRead().join('\n'))}</pre><button class="link" type="button" data-act="dbgcopy">Copy</button></details>`;
  const card = (back, body) => `<div class="a-card glass">${authHero(back)}<div class="a-body">${body}</div></div>`;
  if (S.auth === 'start') return `<div class="auth">${card('', `<h1>Vlex dashboard</h1><p>Sales, stock and alerts for your vending machines, wherever you are</p>
      <p class="auth-msg" role="alert">${why}</p>`)}
    <div class="a-cta"><button class="pill light" type="button" data-act="auth:signin">Sign in</button><button class="pill dark" type="button" data-act="auth:signup">Sign up</button></div>${dbgBox}</div>`;
  if (S.auth === 'sent') return `<div class="auth">${card('start', `<h1>Check your inbox</h1><p>We sent a link to <b>${esc(S.authEmail)}</b>. Open it to confirm your account, then sign in here</p>`)}
    <div class="a-cta"><button class="pill light" type="button" data-act="auth:signin">Sign in</button></div></div>`;
  const [title, sub, fields, btn, links] = AUTH[S.auth];
  return `<div class="auth"><form id="auth" novalidate>${card(S.auth === 'newpass' ? '' : S.auth === 'reset' ? 'signin' : 'start', `<h1>${title}</h1><p>${sub}</p>
      ${fields.map(([id, label, type, ac]) => `<label class="field"><span>${label}</span><input name="${id}" type="${type}" autocomplete="${ac}" required${ac === 'new-password' ? ' minlength="8" placeholder="At least 8 characters"' : ''}${id === 'email' ? ` value="${esc(S.authEmail || '')}"` : ''}></label>`).join('')}
      ${S.auth === 'signin' ? `<label class="remember"><input type="checkbox" name="remember"${remembered() ? ' checked' : ''}><span>Remember me</span></label>` : ''}
      <p class="auth-msg" role="alert">${why}</p>
      ${links.length ? `<div class="a-links">${links.map(([m, l]) => `<button class="link" type="button" data-act="auth:${m}">${l}</button>`).join('')}</div>` : ''}`)}
    <div class="a-cta"><button class="pill light" type="submit"${sb ? '' : ' disabled'}>${btn}</button></div></form>${S.auth === 'signin' ? dbgBox : ''}</div>`;
}
function showApp() {
  if (S.recovery) S.auth = 'newpass'; else if (S.auth === 'newpass') S.auth = 'signin';
  if (inApp() && S.data === 'idle') return loadMachines();
  renderSheet(); renderView();   // both show the sign-in screen and drop open sheets while signed out
}

/* ---------------- account data (Supabase tables, see supabase/setup.sql) ---------------- */
S.data = 'idle';
async function loadMachines() {
  S.data = 'loading'; renderSheet(); renderView();
  const { data, error } = await sb.from('machines').select('id, code, name, city, lat, lng, is_demo').eq('owner_id', S.user.id).order('code');
  if (!S.user) return;   // signed out while loading
  if (error) { S.data = 'error'; S.dataErr = error.message; } else { setMachines(data); S.data = 'ready'; }
  renderView(); renderSheet();
}
const simpleHead = () => `<header class="page">${LOGO}<button class="avatar ml-auto" data-act="profile" aria-label="Profile">${initials()}</button></header>`;
const dataPage = () => `${simpleHead()}<div class="card glass empty">${S.data === 'error'
  ? `<b>Couldn't load your machines</b>${esc(S.dataErr || '')}<div class="actions"><button class="btn ghost" data-act="reload">Try again</button></div>`
  : `<span class="spin" style="display:inline-block;vertical-align:-3px;margin-right:8px"></span>Loading your machines`}</div>`;

/* ---------------- linking a machine: the one-time code on its display (see supabase/link.sql) ---------------- */
const normCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const fmtCode = s => { const c = normCode(s).slice(0, 8); return c.length > 4 ? c.slice(0, 4) + '-' + c.slice(4) : c; };
const codeFrom = raw => { try { return normCode(new URL(raw).searchParams.get('link')); } catch { return normCode(raw); } };   // the QR holds a link (…/?link=CODE) so a normal camera app works too
S.link = { code: '', msg: '', busy: false };
{ const p = new URLSearchParams(location.search).get('link');   // opened from a scanned QR link: fill in the code, ask before linking
  if (p) { S.link.code = fmtCode(p); history.replaceState(history.state, '', location.pathname + location.hash); } }
const CAM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><path d="M8 8h3v3H8zM13 13h3v3h-3zM13 8h3M8 16h3"/></svg>';
const linkForm = () => `
  <ol class="steps"><li>Find the QR code on the machine's display</li><li>Scan it with this phone</li><li>The machine shows up on your dashboard</li></ol>
  <div class="actions"><button class="btn primary" data-act="scan"${S.link.busy ? ' disabled' : ''}>${CAM}Scan QR code</button></div>
  <p class="or">Or type the code shown under the QR code</p>
  <form class="code-row" id="linkf" novalidate><input name="code" value="${esc(S.link.code)}" placeholder="XXXX-XXXX" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Link code" enterkeyhint="go">
    <button class="btn ghost" type="submit"${S.link.busy ? ' disabled' : ''}>${S.link.busy ? '<span class="spin"></span>' : 'Link'}</button></form>
  <p class="auth-msg" role="alert">${esc(S.link.msg)}</p>`;
const linkPage = () => `${simpleHead()}<section class="card glass lk"><h1 class="display">Link your first machine</h1>
  <p>Connect your Vlex machine to see its sales, stock and alerts here</p>${linkForm()}</section>`;
const sheetLink = () => `${sheetHead('Add a machine', 'Scan the QR code on its display')}${linkForm()}`;
async function linkCode(raw) {
  const code = codeFrom(raw);
  S.link.code = fmtCode(code);
  if (code.length !== 8) { S.link.msg = 'The code has 8 letters and numbers, like K7QM-3XPA'; return render(); }
  S.link.busy = true; S.link.msg = ''; render();
  const { data, error } = await sb.rpc('link_machine', { p_code: code });
  S.link.busy = false;
  if (error) {
    S.link.msg = /invalid_code/.test(error.message) ? "This code doesn't match a machine waiting to be linked. Check the code on the display"
      : /duplicate key/.test(error.message) ? 'You already have a machine with this number. Ask Vlex to check it' : error.message;
    return render();
  }
  S.link.code = '';
  if (stack.length) closeSheet();
  toast(`${data.code} linked · ${data.name}`);
  loadMachines();
}
let scanStop = null;
async function startScan() {
  S.link.msg = '';
  if (!navigator.mediaDevices?.getUserMedia) { S.link.msg = "The camera isn't available here. Type the code instead"; return render(); }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); }
  catch (e) { S.link.msg = e.name === 'NotAllowedError' ? 'Camera access is off. Allow it, or type the code instead' : "Couldn't open the camera. Type the code instead"; return render(); }
  const el = document.createElement('div');
  el.className = 'scan';
  el.innerHTML = '<video playsinline muted autoplay></video><div class="frame"></div><p>Point the camera at the QR code on the display</p><button class="btn ghost" type="button">Cancel</button>';
  $('.screen').append(el);
  let done = false;
  scanStop = () => { done = true; stream.getTracks().forEach(t => t.stop()); el.remove(); scanStop = null; };
  el.querySelector('button').onclick = () => scanStop();
  const video = el.querySelector('video'); video.srcObject = stream; video.play().catch(() => {});
  const read = await qrReader();
  if (!read) { scanStop?.(); S.link.msg = "Couldn't start the scanner. Type the code instead"; return render(); }
  while (!done) {
    const raw = video.readyState >= 2 ? await read(video).catch(() => null) : null;
    if (done) return;
    if (raw && codeFrom(raw).length === 8) { scanStop(); return linkCode(raw); }
    await new Promise(r => setTimeout(r, 150));
  }
}
async function qrReader() {   // the phone's own QR reader when it has one, else jsQR
  if ('BarcodeDetector' in window) try { const d = new BarcodeDetector({ formats: ['qr_code'] }); return async v => (await d.detect(v))[0]?.rawValue; } catch {}
  if (!window.jsQR) await new Promise(ok => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'; s.onload = s.onerror = ok; document.head.append(s); });
  if (!window.jsQR) return null;
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
  return async v => { const w = c.width = Math.min(640, v.videoWidth), h = c.height = Math.round(v.videoHeight * w / v.videoWidth); x.drawImage(v, 0, 0, w, h); return window.jsQR(x.getImageData(0, 0, w, h).data, w, h)?.data; };
}
document.addEventListener('submit', e => { if (e.target.id === 'linkf') { e.preventDefault(); linkCode(e.target.elements.code.value); } });
const AUTH_ERR = { 'Invalid login credentials': 'Email or password is wrong', 'Email not confirmed': 'Confirm your email first, the link is in your inbox',
  'User already registered': 'There is already an account with this email. Sign in instead', 'Signups not allowed for this instance': 'Signing up is closed right now',
  'email rate limit exceeded': 'Too many emails sent for now. Try again in an hour' };
document.addEventListener('submit', async e => {
  if (e.target.id !== 'auth' || !sb) return;
  e.preventDefault();
  const f = e.target, msg = f.querySelector('.auth-msg'), btn = f.querySelector('[type=submit]');
  const say = (text, ok) => { msg.textContent = text; msg.classList.toggle('ok', !!ok); };
  const email = f.elements.email?.value.trim(), password = f.elements.password?.value;
  if (email !== undefined) S.authEmail = email;
  if ((S.auth === 'newpass' || S.auth === 'signup') && password.length < 8) return say('Use a password of at least 8 characters');
  if (!f.checkValidity()) return say('Fill in every field');
  const label = btn.textContent; btn.disabled = true; btn.innerHTML = `<span class="spin"></span>${label}`; say('');
  let error;
  try {
    if (S.auth === 'signin') {
      try { f.elements.remember.checked ? sessionStorage.removeItem(REMEMBER) : sessionStorage.setItem(REMEMBER, '0'); } catch {}   // before signing in, so the session is saved in the right place
      ({ error } = await sb.auth.signInWithPassword({ email, password }));
      dbg(`sign in (remember ${f.elements.remember.checked ? 'on' : 'off'}): ${error ? error.message : 'ok'}`);
    }
    else if (S.auth === 'signup') {
      let data;
      ({ data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: f.elements.name.value.trim() || null }, emailRedirectTo: location.origin + location.pathname } }));
      if (!error && !data.session) { S.auth = 'sent'; showApp(); return; }   // confirm by email first; with confirmation off Supabase signs straight in
    }
    else if (S.auth === 'reset') {
      ({ error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }));
      if (!error) say('If that email has an account, the link is on its way', true);
    } else {
      ({ error } = await sb.auth.updateUser({ password }));
      if (!error) { S.recovery = false; showApp(); toast('Password saved'); return; }
    }
  } catch { error = { message: 'No connection, try again' }; }
  if (error) say(AUTH_ERR[error.message] || error.message);
  if (document.contains(btn)) { btn.disabled = false; btn.textContent = label; }   // signed in: showApp already replaced the form
});
sb?.auth.onAuthStateChange((event, session) => {
  dbg(`event ${event} · ${session ? 'signed in, expires ' + new Date(session.expires_at * 1000).toLocaleTimeString(LOCALE) : 'no session'}`);
  if (event === 'PASSWORD_RECOVERY') S.recovery = true;
  const was = S.user?.id; S.user = session?.user ?? null;
  if (S.user?.id !== was) { S.tab = 'home'; S.data = 'idle'; MACHINES.length = 0; }
  setTimeout(showApp);   // outside the callback: Supabase asks not to await its calls in here
});

const PAGES = { home, machines: machinesPage, sales: salesPage, stock: stockPage, products: productsPage, reports: reportsPage, alerts: alertsPage };

/* ---------------- sheets ---------------- */
const sheetHead = (title, sub, lead = '') => `<div class="sheet-head">${lead}<div><h2 id="sheetTitle">${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" data-act="close" aria-label="Close">${icon('x')}</button></div>`;
const t2 = (label, value, change) => `<div class="t2"><small>${label}</small><b>${value}</b>${change == null ? '' : `<em class="${change < 0 ? 'down' : ''}">${pct(change)}</em>`}</div>`;
const busyBtn = (key, cls, act, label, busyLabel, ic) => S.busy[key]
  ? `<button class="btn ${cls}" disabled><span class="spin"></span>${busyLabel}</button>`
  : `<button class="btn ${cls}" data-act="${act}">${ic ? icon(ic) : ''}${label}</button>`;

function sheetMachine(m) {
  const st = status(m), p = S.period, wk = m.week, wkMax = Math.max(...wk), n = needs(m);
  let banner = '';
  if (m.off) banner = `<div class="banner" style="background:rgb(240 120 106 / .12)"><div><b>Offline since ${m.since}</b><p>No connection with the machine. Sales and stock are not updating.</p></div>
    ${busyBtn(m.id, 'primary', `fix:${m.id}`, 'Try to reconnect', 'Connecting…', 'wifi')}</div>`;
  else if (m.issue === 'cooling') banner = `<div class="banner" style="background:rgb(255 122 47 / .12)"><div><b>Too warm: ${m.temp} °C</b><p>Target is 4–6 °C. Drinks may not be cold enough.</p></div>
    ${busyBtn(m.id, 'primary', `fix:${m.id}`, 'Run cooling check', 'Checking…', 'temp')}</div>`;
  else if (m.maint) banner = `<div class="banner" style="background:var(--glass-2)"><div><b>Scheduled maintenance</b><p>Paused for service until 14:00. It comes back online automatically.</p></div></div>`;
  return `${sheetHead(esc(m.name), `${m.id} · ${m.city} · ${ST[st][0]}`, `<div class="thumb">${dot(m)}</div>`)}
  ${banner}
  <div class="grid2">${t2(`Revenue · ${PER[p].cur.toLowerCase()}`, eur(mRev(m, p), 0))}${t2('Products sold', nf(Math.round(mRev(m, p) / T(p).basket)))}
    ${t2('Stock', Math.round(stock(m) * 100) + '%')}${t2('Temperature', m.off ? '—' : m.temp + ' °C')}</div>
  <p class="label">Revenue this week</p>
  <div class="bars">${wk.map(v => `<div class="${v === wkMax ? 'top' : ''}" style="height:${v / wkMax * 100}%"></div>`).join('')}</div>
  <div class="axis">${DAY1.map(d => `<span>${d}</span>`).join('')}</div>
  <p class="label">Slots · ${empty(m)} empty, ${n.length} below half</p>
  <div class="slots">${m.slots.map(s => { const f = s.qty / CAP, col = f === 0 ? C.red : f < .5 ? C.amber : C.lime;
    return `<div class="slot"><b>${s.p.ini}</b>${s.qty}/${CAP}<i><u style="width:${f * 100}%;background:${col}"></u></i></div>`; }).join('')}</div>
  <div class="actions">
    <button class="btn primary" data-act="refill:${m.id}" ${n.length && !m.off ? '' : 'disabled'}>${icon('box')}${n.length ? `Plan refill · ${sum(n.map(s => CAP - s.qty))} items` : 'Fully stocked'}</button>
    <div class="actions two" style="margin:0">
      ${m.off || m.maint ? `<button class="btn ghost" disabled>${icon('power')}Restart</button>` : busyBtn('r' + m.id, 'ghost', `restart:${m.id}`, 'Restart', 'Restarting…', 'power')}
      ${m.lat != null ? `<a class="btn ghost" href="https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}" target="_blank" rel="noopener">${icon('nav')}Directions</a>` : `<button class="btn ghost" disabled>${icon('nav')}No location yet</button>`}
    </div>
  </div>`;
}

function sheetRefill(m) {
  const items = PRODUCTS.map(p => [p, sum(needs(m).filter(s => s.p === p).map(s => CAP - s.qty))]).filter(x => x[1]);
  const on = p => S.pick[p.id] ?? true, total = sum(items.filter(([p]) => on(p)).map(x => x[1]));
  return `${sheetHead('Refill plan', `${m.id} · ${esc(m.name)}`)}
  <p class="muted" style="font-size:13px;margin-bottom:6px">Bring these items to fill every slot that is below half.</p>
  ${items.length ? items.map(([p, n]) => `<button class="check" data-act="pick:${p.id}" aria-pressed="${on(p)}">
      <span class="box ${on(p) ? 'on' : ''}">${on(p) ? icon('check', 3) : ''}</span>
      <span style="flex:1"><span class="name" style="display:block">${esc(p.name)}</span><span class="muted" style="font-size:12px">${p.cat}</span></span>
      <b style="font-weight:500">${n}×</b></button>`).join('')
    : '<div class="empty"><b>Nothing to refill</b>All slots are at least half full</div>'}
  <div class="actions"><button class="btn primary" data-act="refilled:${m.id}" ${total ? '' : 'disabled'}>${icon('check')}Mark as refilled · ${total} items</button></div>`;
}

function sheetProduct(p) {
  const per = S.period, sold = pSold(p, per), units = sum(MACHINES.flatMap(m => m.slots.filter(s => s.p === p).map(s => s.qty)));
  const where = MACHINES.filter(m => m.slots.some(s => s.p === p)).sort((a, b) => b.w - a.w).slice(0, 3);
  return `${sheetHead(esc(p.name), `${p.cat} · ${eur(p.price, 2)}`, `<div class="thumb">${p.ini}</div>`)}
  <div class="grid2">${t2(`Sold · ${PER[per].cur.toLowerCase()}`, nf(sold))}${t2('Revenue', eur(sold * p.price, 0))}
    ${t2('Share of sales', Math.round(p.w / PW * 100) + '%')}${t2('In machines now', units + ' units')}</div>
  <p class="label">Sells best at</p>
  ${where.map(m => machineRow(m, `${nf(Math.round(sold * m.w / MW))}<small>sold</small>`)).join('')}`;
}

function sheetCity(names) {
  const cities = names.split('|'), ms = MACHINES.filter(m => cities.includes(m.city));
  return `${sheetHead(cities.join(' & '), `${ms.length} machines`)}${ms.map(m => machineRow(m)).join('')}`;
}

const reportText = () => {
  const p = S.period, t = T(p), per = PER[p], s = SERIES[p], k = s.now.indexOf(Math.max(...s.now));
  const topM = [...MACHINES].sort((a, b) => b.w - a.w)[0], topP = [...PRODUCTS].sort((a, b) => pSold(b, p) - pSold(a, p))[0];
  return [['Revenue', `${eur(t.rev, 0)} (${pct(t.change)} ${per.vs})`], ['Products sold', `${nf(t.sold)} (${pct((t.sold / t.soldPrev - 1) * 100)})`],
    ['Average basket', eur(t.basket, 2)], ['Cashless payments', '83%'], [`Best ${per.unit}`, `${s.labels[k]} · ${eur(s.now[k], 0)}`],
    ['Top machine', `${topM.id} ${topM.name} · ${eur(mRev(topM, p), 0)}`], ['Top product', `${topP.name} · ${nf(pSold(topP, p))} sold`],
    ['Machines online', `${online()} of ${MACHINES.length}`], ['Open alerts', String(alerts().length)]];
};
function sheetSort() {
  return `${sheetHead('Sort products by', '')}${Object.entries(SORTS).map(([k, n]) => `<button class="check" data-act="setsort:${k}">
    <span style="flex:1;font-weight:500">${n}</span>${k === S.sort ? `<span style="color:var(--acc)">${icon('check', 3).replace('<svg', '<svg style="width:20px;height:20px"')}</span>` : ''}</button>`).join('')}`;
}

const appVersion = () => { const v = window.VlexApp; return !v ? 'Web' : v.version ? v.version() : v.getItem ? '0.10-test' : '0.9-test or older'; };   // the Android app tells its own version from 0.11
function sheetProfile() {
  const pref = (k, title, sub) => `<div class="check"><span style="flex:1"><span style="display:block;font-weight:500">${title}</span><span class="muted" style="font-size:12px">${sub}</span></span>
    <button class="toggle" data-act="pref:${k}" aria-pressed="${!!S.prefs[k]}" aria-label="${title}"></button></div>`;
  return `${sheetHead(esc(userName()), esc(S.user?.email || ''), `<div class="avatar" style="width:52px;height:52px;font-size:16px">${initials()}</div>`)}
  <p class="label">Notifications</p>
  ${pref('offline', 'Machine goes offline', 'Right away')}${pref('low', 'Stock running low', 'When a machine drops below 35%')}${pref('daily', 'Daily summary', 'Every evening at 21:00')}
  <p class="label">About</p>
  <div class="kv"><span>Version</span><span>${appVersion()}</span></div><div class="kv"><span>Data</span><span>Sample data, not live</span></div><div class="kv"><span>Machines</span><span>${MACHINES.length}</span></div>
  <div class="actions"><button class="btn ghost" data-act="linksheet">${icon('plus')}Add machine</button><button class="btn ghost" data-act="signout">Sign out</button></div>`;
}

function sheetSearch() {
  return `${sheetHead('Search', '')}
  <div class="search">${icon('search')}<input id="q" type="search" placeholder="Machines, places or products" value="${esc(S.q)}" autocomplete="off" enterkeyhint="search"></div>
  <div id="results">${searchResults()}</div>`;
}
function searchResults() {
  const q = S.q.trim().toLowerCase();
  if (!q) return `<p class="label" style="margin-top:0">Try</p><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${['VX-07', 'Utrecht', 'Red Bull', 'Offline'].map(s => `<button class="chip" data-act="q:${s}">${s}</button>`).join('')}</div>`;
  const ms = MACHINES.filter(m => `${m.id} ${m.name} ${m.city} ${ST[status(m)][0]}`.toLowerCase().includes(q));
  const ps = PRODUCTS.filter(p => `${p.name} ${p.cat}`.toLowerCase().includes(q));
  if (!ms.length && !ps.length) return `<div class="empty"><b>No results for “${esc(S.q)}”</b>Search by machine number, place or product.</div>`;
  return (ms.length ? `<p class="label" style="margin-top:0">Machines</p>${ms.map(m => machineRow(m)).join('')}` : '')
    + (ps.length ? `<p class="label">Products</p>${ps.map(productRow).join('')}` : '');
}

/* ---------------- rendering & navigation ---------------- */
const inApp = () => !!S.user && !S.recovery;
function renderView() {
  document.body.classList.toggle('signed-out', !inApp());
  if (!inApp()) { $('#view').innerHTML = loginPage(); return; }   // every way in (back button, re-renders) lands here
  const ready = S.data === 'ready' && MACHINES.length > 0;
  document.body.classList.toggle('linking', S.data === 'ready' && !MACHINES.length);   // no machines yet: only the link page, no tab bar
  $('#view').innerHTML = S.data !== 'ready' ? dataPage() : !MACHINES.length ? linkPage() : PAGES[S.tab]();
  $('#scroll').classList.toggle('flush', S.tab === 'home' && ready);
  const cur = 'tab:' + S.tab;
  document.querySelectorAll('#tabbar button').forEach(b => { const on = b.dataset.act === cur; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'page' : 'false'); });
  $('#tabbar [data-act="tab:alerts"]').classList.toggle('dot', alerts().length > 0);
}
function renderSheet(fresh) {
  const wrap = $('#sheetWrap'), sh = $('#sheet');
  if (!inApp()) stack.length = 0;
  if (!stack.length) { wrap.classList.remove('open'); sheetOpener?.focus?.({ preventScroll: true }); sheetOpener = null; return; }
  sh.innerHTML = '<div class="grab"></div>' + stack[stack.length - 1]();
  if (fresh) sh.scrollTop = 0;
  if (!wrap.classList.contains('open')) requestAnimationFrame(() => wrap.classList.add('open'));
}
const render = () => { renderView(); renderSheet(); };

// History: one entry per page and per open sheet, so the phone's back button retraces every step.
// Sheets are functions, which history.state can't hold, so each entry's open sheets are kept in snaps[depth].
let sheetOpener = null;
const snaps = [[]];
const depth = () => history.state?.d || 0;
function record() { const d = depth() + 1; snaps[d] = stack.slice(); history.pushState({ tab: S.tab, d }, ''); }
history.replaceState({ tab: S.tab, d: 0 }, '');
function openSheet(fn) { if (!stack.length) sheetOpener = document.activeElement; stack.push(fn); record(); renderSheet(true); $('#sheet').focus({ preventScroll: true }); }
const closeSheet = () => history.back();               // popstate does the closing, so the phone's back button behaves the same
function setTab(t) {
  if (t === S.tab && !stack.length) { $('#scroll').scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (t === 'home' && depth()) { history.go(-depth()); return; }   // Home tab: jump straight back to the first page
  stack.length = 0; S.tab = t; record();
  $('#scroll').scrollTop = 0; renderSheet(); renderView();
}
window.vlexBack = () => { if (scanStop) { scanStop(); return true; } if (!inApp() && ['signin', 'signup', 'reset', 'sent'].includes(S.auth)) { S.auth = S.auth === 'reset' ? 'signin' : 'start'; showApp(); return true; } if (depth() > 0) { history.back(); return true; } return false; };   // Android back button, see MainActivity
addEventListener('popstate', () => {
  scanStop?.();   // back button closes the scanner
  const st = history.state || { tab: 'home', d: 0 }, pageChanged = st.tab !== S.tab;
  stack.splice(0, stack.length, ...(snaps[st.d] || []));
  S.tab = st.tab;
  if (pageChanged) $('#scroll').scrollTop = 0;
  renderView(); renderSheet(true);
});

let toastTimer;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }
function busy(key, done) { S.busy[key] = true; render(); setTimeout(() => { delete S.busy[key]; done(); render(); }, 1600); }
const resolved = text => S.resolved.unshift({ text, t: Date.now() });
function copyText(text) {
  const fallback = () => { const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} ta.remove(); toast(ok ? 'Summary copied' : 'Copy not available here'); };
  try { navigator.clipboard.writeText(text).then(() => toast('Summary copied'), fallback); } catch { fallback(); }
}

const ACT = {
  tab: t => setTab(t),
  period: p => { S.period = p; render(); },
  salesx: (_, el) => { S.salesOpen = !S.salesOpen; const t = el.closest('.sales-x'); t.classList.toggle('open', S.salesOpen); el.setAttribute('aria-expanded', S.salesOpen); t.querySelector('.sx-more').inert = !S.salesOpen; },
  search: () => { openSheet(sheetSearch); setTimeout(() => $('#q')?.focus(), 350); },
  q: v => { S.q = v; const i = $('#q'); if (i) i.value = v; $('#results').innerHTML = searchResults(); },
  profile: () => openSheet(sheetProfile),
  linksheet: () => { S.link.msg = ''; openSheet(sheetLink); },
  scan: () => startScan(),
  report: p => { if (p) S.period = p; remember('report:' + S.period, icon('doc', 1.8), PER[S.period].label + ' report'); setTab('reports'); renderView(); },
  back: () => history.back(),
  sort: () => openSheet(sheetSort),
  setsort: k => { S.sort = k; renderView(); closeSheet(); },
  machine: id => { remember('machine:' + id, id, M(id).name); openSheet(() => sheetMachine(M(id))); },
  city: c => openSheet(() => sheetCity(c)),
  product: id => { remember('product:' + id, P(id).ini, P(id).name); openSheet(() => sheetProduct(P(id))); },
  refill: id => { S.pick = {}; openSheet(() => sheetRefill(M(id))); },
  pick: id => { S.pick[id] = !(S.pick[id] ?? true); renderSheet(); },
  refilled: id => {
    const m = M(id); let n = 0;
    needs(m).forEach(s => { if (S.pick[s.p.id] ?? true) { n += CAP - s.qty; s.qty = CAP; } });
    if (n) { resolved(`${id} refilled · ${n} items`); toast(`${id} refilled · ${n} items`); }
    closeSheet();
  },
  mfilter: f => { S.mfilter = f; renderView(); },
  payf: f => { S.payf = f; S.salesN = 10; renderView(); },
  more: () => { S.salesN += 10; renderView(); },
  fix: id => busy(id, () => {
    const m = M(id);
    if (m.off) { m.off = false; resolved(`${id} back online`); toast(`${id} is back online`); }
    else if (m.issue) { m.issue = null; m.temp = 5; resolved(`${id} cooling back to 5 °C`); toast(`${id} cooling OK · 5 °C`); }
  }),
  restart: id => busy('r' + id, () => toast(`${id} restarted`)),
  pref: k => { S.prefs[k] = !S.prefs[k]; try { localStorage.setItem('vlex-prefs', JSON.stringify(S.prefs)); } catch {} renderSheet(); toast(S.prefs[k] ? 'Notification on' : 'Notification off'); },
  copy: () => copyText(reportText().map(([k, v]) => `${k}: ${v}`).join('\n')),
  close: () => closeSheet(),
  reload: () => loadMachines(),
  auth: mode => { S.auth = mode; showApp(); $('#auth input')?.focus(); },
  dbgcopy: () => copyText(dbgRead().join('\n')),
  signout: async () => { dbg('sign out tapped'); await sb?.auth.signOut(); toast('Signed out'); },
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const a = el.dataset.act, i = a.indexOf(':');
  e.preventDefault(); e.stopPropagation();
  ACT[i < 0 ? a : a.slice(0, i)]?.(i < 0 ? undefined : a.slice(i + 1), el);
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('input', e => { if (e.target.form?.id === 'linkf') { e.target.value = S.link.code = fmtCode(e.target.value); return; } if (e.target.id === 'q') { S.q = e.target.value; $('#results').innerHTML = searchResults(); } });

// "Live": a new sample sale every 20 s
setInterval(() => {
  if (!MACHINES.some(x => !x.off && !x.maint)) return;
  SALES.unshift(makeSale(Date.now()));
  if ($('#txlist') && S.payf === 'all') $('#txlist').innerHTML = SALES.slice(0, S.salesN).map(saleRow).join('');
}, 20000);

if (!sb) showApp();   // otherwise onAuthStateChange shows sign-in or the dashboard once it knows

window.VlexApp?.statusBar('#777C7F', 0);   // Android shell: status bar matches the home header's top

window.__vlex = { S, ACT, MACHINES, alerts, stack };   // hook for the automated button test
}
