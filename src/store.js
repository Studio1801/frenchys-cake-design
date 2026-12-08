// Shared store for the public site and the owner dashboard.
// Every change is kept in this browser for speed and sent to /api/sync, so a cake request
// placed on a phone shows up on the dashboard on a laptop, and dashboard edits reach the site.
// If /api/sync is not set up (local dev), everything still works inside one browser.

export const KEYS = {
  incoming: 'frenchy-incoming', // requests and orders placed on the site, waiting for the dashboard
  site: 'frenchy-site', // homepage content published from the Website tab
  menu: 'frenchy-menu', // paused flavors and fillings, taking orders on or off
  catalog: 'frenchy-catalog', // shop items, shared by the register and the online shop
  holiday: 'frenchy-holiday', // holiday menu, shared with the site
  chatOut: 'frenchy-chat-out', // replies from the Inbox to website chat visitors
  chatIn: 'frenchy-chat-in', // this visitor's replies, as the site receives them
  studio: 'frenchy-studio-v4', // the order book: orders, messages, sales, settings
  rewards: 'frenchy-rewards', // loyalty rewards already used
  reviews: 'frenchy-reviews' // which Google reviews the site shows, the pinned one, and replies
};
const SYNCED = [KEYS.site, KEYS.menu, KEYS.catalog, KEYS.holiday, KEYS.chatOut, KEYS.studio, KEYS.rewards, KEYS.reviews];
const API = '/api/sync';
const META = 'frenchy-sync';
const SEEN = 'frenchy-seen';

export function read(key, fallback = null) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (e) {
    return fallback;
  }
}

const emit = (key, remote) => window.dispatchEvent(new CustomEvent('frenchy-store', { detail: { key, remote } }));

export function write(key, value, remote = false) {
  try {
    const json = JSON.stringify(value);
    if (localStorage.getItem(key) === json) return;
    localStorage.setItem(key, json);
    if (!remote && SYNCED.includes(key)) queue({ set: [key, value] }, key);
    emit(key, remote);
  } catch (e) {
    /* storage off */
  }
}

// Site side: drop a new request, shop order, holiday preorder or chat for the dashboard.
export function push(item) {
  const full = { ...item, at: Date.now(), uid: 'w' + Date.now() + Math.random().toString(36).slice(2, 6) };
  const list = read(KEYS.incoming, []);
  list.push(full);
  try { localStorage.setItem(KEYS.incoming, JSON.stringify(list)); } catch (e) { /* storage off */ }
  emit(KEYS.incoming, false);
  queue({ push: full });
  flush();
}

// Dashboard side: take everything that arrived since last time.
export function drain() {
  const list = read(KEYS.incoming, []);
  if (!list.length) return list;
  try { localStorage.setItem(KEYS.incoming, '[]'); } catch (e) { /* storage off */ }
  const seen = read(SEEN, []);
  try { localStorage.setItem(SEEN, JSON.stringify([...seen, ...list.map((x) => x.uid)].slice(-600))); } catch (e) { /* storage off */ }
  queue({ drain: list.map((x) => x.uid) });
  return list;
}

// Re-render when something changes here, in another tab, or on another device.
// fn(key, remote): remote is true when the change came from somewhere else.
export function subscribe(fn) {
  const a = (e) => fn(e.key || (e.detail && e.detail.key), e.type === 'storage' || Boolean(e.detail && e.detail.remote));
  window.addEventListener('storage', a);
  window.addEventListener('frenchy-store', a);
  window.addEventListener('focus', a);
  return () => {
    window.removeEventListener('storage', a);
    window.removeEventListener('frenchy-store', a);
    window.removeEventListener('focus', a);
  };
}

/* ---------- cloud sync ---------- */
const sync = { role: 'site', live: false, ops: [], dirty: {}, busy: false, timer: null, known: [], meta: read(META, { v: 0, e: '' }) };
// The public site only gets public content and its own chat replies, never the order book.
const scope = () => (sync.role === 'studio' ? '' : `&scope=site&sid=${encodeURIComponent((read('frenchy-chat-local') || {}).sid || '')}`);
const saveMeta = () => { try { localStorage.setItem(META, JSON.stringify(sync.meta)); } catch (e) { /* ignore */ } };

function queue(op, key) {
  if (key) {
    sync.ops = sync.ops.filter((o) => !(o.set && o.set[0] === key));
    sync.dirty[key] = (sync.dirty[key] || 0) + 1;
  }
  sync.ops.push(op);
  clearTimeout(sync.timer);
  sync.timer = setTimeout(flush, 350);
}

function adopt(doc) {
  if (!doc || doc.same || !doc.keys) return;
  if (sync.meta.e && doc.epoch !== sync.meta.e) {
    // The demo was reset somewhere else. Start clean from the shared copy.
    try { SYNCED.concat([KEYS.incoming, SEEN]).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
    sync.meta = { v: doc.v, e: doc.epoch }; saveMeta();
    try { if (Date.now() - Number(sessionStorage.getItem('frenchy-reloaded') || 0) > 15000) { sessionStorage.setItem('frenchy-reloaded', String(Date.now())); window.location.reload(); } } catch (e) { /* ignore */ }
    return;
  }
  sync.meta = { v: doc.v, e: doc.epoch }; saveMeta();
  sync.known = Object.keys(doc.keys);
  SYNCED.forEach((k) => {
    if (sync.dirty[k] || !(k in doc.keys)) return;
    // On the site, chat replies are only this visitor's, so keep them apart from the dashboard's full list.
    if (sync.role !== 'studio' && k === KEYS.chatOut) write(KEYS.chatIn, doc.keys[k], true);
    else write(k, doc.keys[k], true);
  });
  if (sync.role === 'studio') {
    const seen = new Set(read(SEEN, []));
    const local = read(KEYS.incoming, []);
    const fresh = doc.queue.filter((x) => !seen.has(x.uid) && !local.some((y) => y.uid === x.uid));
    if (fresh.length) write(KEYS.incoming, [...local, ...fresh], true);
    const gone = doc.queue.filter((x) => seen.has(x.uid)).map((x) => x.uid);
    if (gone.length) queue({ drain: gone });
  }
}

async function flush(keepalive = false) {
  clearTimeout(sync.timer);
  if (!sync.live || sync.busy || !sync.ops.length) return;
  const ops = sync.ops; const marks = { ...sync.dirty };
  sync.ops = []; sync.busy = true;
  let failed = false;
  try {
    const r = await fetch(API + '?x=1' + scope(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ops }), keepalive });
    if (r.status === 503) { sync.live = false; return; }
    if (!r.ok) throw new Error('sync');
    Object.keys(marks).forEach((k) => { if (sync.dirty[k] === marks[k]) delete sync.dirty[k]; });
    sync.busy = false;
    adopt(await r.json());
  } catch (e) {
    failed = true;
    sync.ops = [...ops, ...sync.ops];
    sync.timer = setTimeout(flush, 4000);
  } finally {
    sync.busy = false;
    if (sync.ops.length && !failed && sync.live) sync.timer = setTimeout(flush, 350);
  }
}

async function pull(force) {
  if (sync.busy || (!force && document.hidden)) return;
  try {
    const r = await fetch(`${API}?v=${sync.meta.v}&e=${sync.meta.e}${scope()}`, { cache: 'no-store' });
    if (!r.ok) { if (r.status === 503 || r.status === 404) sync.live = false; return; }
    sync.live = true;
    adopt(await r.json());
    flush();
  } catch (e) { /* offline, try again next tick */ }
}

// Call once before the first render. Resolves after the first sync, or after 2.5s at most.
export function startSync(role) {
  sync.role = role;
  const every = role === 'studio' ? 3000 : 8000;
  setInterval(() => pull(false), every);
  window.addEventListener('focus', () => pull(true));
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(true); else pull(true); });
  const first = (async () => {
    const before = { ...sync.meta };
    await pull(true);
    if (!sync.live) return;
    // First device to connect seeds the shared copy with what it already has.
    if (role === 'studio' && !before.e && sync.meta.e) SYNCED.forEach((k) => { const v = read(k); if (v !== null && !sync.known.includes(k)) queue({ set: [k, v] }, k); });
    flush();
  })();
  return Promise.race([first, new Promise((r) => setTimeout(r, 2500))]);
}

export const syncLive = () => sync.live;

// Dashboard "Reset demo": wipe the shared copy everywhere.
export function resetAll() {
  try { SYNCED.concat([KEYS.incoming, SEEN]).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
  sync.ops = [{ reset: true }]; sync.dirty = {};
  sync.meta = { v: 0, e: '' }; saveMeta();
}

export const DEFAULT_CATALOG = [
  { id: 'c1', n: 'Tasting Box', cat: 'Tastings', p: 65, stock: 8, pos: true, online: true, home: true, img: 'tasting-box' },
  { id: 'c2', home: true, n: 'Sugar Peonies', cat: 'Sugar flowers', p: 20, stock: 14, pos: true, online: true, img: 'sugar-peonies' },
  { id: 'c3', home: true, n: 'Sugar Rose Flower', cat: 'Sugar flowers', p: 15, stock: 22, pos: true, online: true, img: 'sugar-rose' },
  { id: 'c4', home: true, n: 'Sugar Hibiscus Flower', cat: 'Sugar flowers', p: 10, stock: 18, pos: true, online: true, img: 'sugar-hibiscus' },
  { id: 'c5', home: true, n: 'Sweet Potato Pie', cat: 'Pies', p: 31.5, stock: 6, pos: true, online: true, img: 'sweet-potato-pie' },
  { id: 'c6', home: true, n: 'Peach Pie', cat: 'Pies', p: 31.5, stock: 4, pos: true, online: true, img: 'peach-pie' },
  { id: 'c7', home: true, n: 'Coconut Sweetbread', cat: 'Breads', p: 26.5, stock: 9, pos: true, online: true, img: 'coconut-sweetbread' },
  { id: 'c8', home: true, n: 'Christmas Fruit Cake', cat: 'Seasonal', p: 42, stock: 12, pos: true, online: true, img: 'christmas-fruit-cake' },
  { id: 'c9', n: 'Red Velvet Slice', cat: 'Slices', p: 7, stock: 16, pos: true, online: false, img: null },
  { id: 'c10', n: 'Rum Cake Slice', cat: 'Slices', p: 6.5, stock: 0, pos: true, online: false, img: null },
  { id: 'c11', n: 'Cupcake, any flavor', cat: 'Cupcakes', p: 4.5, stock: 30, pos: true, online: false, img: null },
  { id: 'c12', n: 'Cake Box and Board', cat: 'Extras', p: 5, stock: 40, pos: true, online: false, img: null }
];

export const SITE_DEFAULT = {
  barOn: true, bar: 'Order online, pick up in Brooklyn. Delivery and setup across NYC.',
  headline: 'Custom cakes, made by hand in Brooklyn', button: 'Design your cake', hero: 'hero-peonies',
  sections: { scratch: true, occasions: true, reviews: true, tastings: true, faq: true, marquee: true },
  about: "Frenchy's is a Brooklyn cake studio making wedding tiers, sculpted showpieces and birthday cakes from scratch, with sugar flowers shaped by hand.",
  faq: [
    ['How far ahead should I order?', 'As early as you can, especially for weddings and big sculpted designs. Short notice is often doable, so send your request anyway and Frenchy will tell you honestly.'],
    ['How does pricing work?', 'Every cake is quoted individually. Tell us your design, servings and budget, and Frenchy will send a quote within a few hours, with alternatives if you need to stay under a number.'],
    ['Do you deliver?', 'Yes, across New York City, with setup at your venue. Or pick up at the shop at 1333 Remsen Ave, Monday to Saturday, 10am to 5pm.'],
    ["Can you work around allergies?", "We offer gluten-free, dairy-free, vegan, nut-free, halal and sugar-free cakes. Tell us about severe allergies and we'll talk through what's safe."]
  ],
  address: '1333 Remsen Ave, Brooklyn, NY 11236', phone: '+1 (646) 248-1044', hours: 'Mon to Sat, 10am to 5pm', ig: '@frenchycakedesigns'
};
