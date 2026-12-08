import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { OrderForm, Website } from './FormSite.jsx';
import { Inbox, BakePlan, Board, Register, Pickups, Catalog, Payments, Reviews, Campaigns, Google, Settings } from './Ops.jsx';
import { KEYS, read, write, drain, subscribe, resetAll, syncLive, DEFAULT_CATALOG } from '../store.js';

export const CUSTOMER_COUNT = 58;

/* Sample data. Real orders would come from the quote form on the site. */

const TODAY = { m: 12, d: 7 };

const START_ORDERS = [
  { id: 101, name: 'Maria Lopez', item: 'Sugar flower garden, 30 servings', inside: 'Red velvet, cream cheese', m: 12, d: 19, time: '', total: 0, budget: '$150 to $300', suggest: 275, status: 'request', how: 'Delivery, Flatbush 11203', phone: '(347) 555-0118', email: 'maria.lopez@gmail.com', occasion: 'Sweet sixteen', received: '2 hours ago', note: 'Love the sugar flowers. Can the cake be pink instead of purple, with a gold 16 topper?', img: '/images/sugar-flower-garden.jpg' },
  { id: 102, name: 'Andre Thomas', item: 'Royal crown and sneakers, 24 servings', inside: 'Vanilla, lemon strawberry shortcake', m: 12, d: 26, time: '', total: 0, budget: '$150 to $300', suggest: 220, status: 'request', how: 'Pickup', phone: '(718) 555-0172', email: 'andre.t@gmail.com', occasion: 'Baby shower', received: '5 hours ago', note: 'Just like the photo, please, but with an A on the crown for Amara.', img: '/images/royal-crown.jpg' },
  { id: 103, name: 'Keisha Robinson', item: 'Peony and quilted silver, 3 tiers, 90 servings', inside: 'Guava, cream cheese', m: 2, d: 13, time: '', total: 0, budget: '$600 and up', suggest: 890, status: 'request', how: 'Delivery, Midwood 11230', phone: '(917) 555-0190', email: 'keisha.r@outlook.com', occasion: 'Wedding', received: 'Yesterday', note: 'This one, but three tiers instead of two, and a K on top instead of the C.', img: '/images/peony-quilted-silver.jpg' },

  { id: 1, name: 'Sumbo Okafor', item: 'Red velvet birthday, 20 servings', inside: 'Red velvet, cream cheese', m: 12, d: 7, time: '2pm', total: 180, status: 'ready', how: 'Pickup', phone: '(347) 555-0141', email: 'sumbo.o@gmail.com', note: 'Fourth year in a row for her son.', visits: 4 },
  { id: 2, name: 'Hudson & Pine', item: 'Office holiday cake, 8 inch', inside: 'Chocolate, chocolate mousse', m: 12, d: 8, time: '11am', total: 140, status: 'baking', how: 'Delivery, Midtown 10017', phone: '(212) 555-0107', email: 'office@hudsonpine.com', note: 'Ask for Jen at the front desk.' },
  { id: 3, name: 'Priya Shah', item: 'Shark birthday cake, 24 servings', inside: 'Blue velvet, vanilla', m: 12, d: 10, time: '4:30pm', total: 235, status: 'baking', how: 'Pickup', phone: '(646) 555-0129', email: 'priya.shah@gmail.com', note: 'Shark should look like the photo she sent.', img: '/images/candy-drip.jpg' },
  { id: 4, name: 'Renee Walters', item: 'Christmas fruit cake x6', inside: 'Shop order', m: 12, d: 11, time: '12pm', total: 210, status: 'quoted', how: 'Pickup', phone: '(718) 555-0155', email: 'renee.w@yahoo.com', note: 'Gifts for her church group.', img: '/images/christmas-fruit-cake.jpg' },
  { id: 5, name: 'Tomás García', item: 'Two tier anniversary, 38 servings', inside: 'Coconut, Nutella', m: 12, d: 12, time: '3pm', total: 360, status: 'baking', how: 'Delivery, Canarsie 11236', phone: '(347) 555-0163', email: 'tomas.garcia@gmail.com', note: '25 years. Gold leaf on the top tier.', img: '/images/emerald-gold.jpg' },
  { id: 6, name: 'Daniel Price', item: 'Number cake "30"', inside: 'Lemon, tiramisu', m: 12, d: 12, time: '10:30am', total: 260, status: 'quoted', how: 'Pickup', phone: '(917) 555-0136', email: 'dprice@gmail.com', note: '' },
  { id: 7, name: 'Ritsuko Brown', item: 'Photo match birthday cake', inside: 'Matcha, white chocolate', m: 12, d: 15, time: '1pm', total: 210, status: 'baking', how: 'Pickup', phone: '(646) 555-0101', email: 'ritsuko.b@gmail.com', note: 'Matching the photo she sent.', visits: 2 },
  { id: 8, name: 'Remsen Block Association', item: 'Holiday party sheet cake, 60 servings', inside: 'Vanilla, strawberry', m: 12, d: 18, time: '5pm', total: 240, status: 'quoted', how: 'Delivery, East Flatbush 11236', phone: '(718) 555-0177', email: 'remsenblock@gmail.com', note: '' },
  { id: 9, name: 'Olivia Chen', item: 'Sugar peony cake, 30 servings', inside: 'Vanilla, raspberry', m: 12, d: 19, time: '11am', total: 290, status: 'baking', how: 'Pickup', phone: '(917) 555-0148', email: 'olivia.chen@gmail.com', note: '', img: '/images/sugar-peonies.jpg' },
  { id: 10, name: 'Nadia Joseph', item: 'Yule log x2', inside: 'Chocolate, coffee mousse', m: 12, d: 23, time: '2pm', total: 120, status: 'baking', how: 'Pickup', phone: '(347) 555-0184', email: 'nadia.j@gmail.com', note: '', visits: 3 },
  { id: 11, name: 'Lina Torres', item: 'Red rose cascade, 4 tiers', inside: 'Vanilla, crème brûlée', m: 12, d: 31, time: '10am', total: 680, status: 'baking', how: 'Delivery, Bay Ridge 11209', phone: '(718) 555-0119', email: 'lina.torres@gmail.com', note: 'New Year wedding. Setup at 10am.', img: '/images/red-rose-cascade.jpg', visits: 5 },

  { id: 20, name: 'Grace Adeyemi', item: 'Baptism lace cake, 40 servings', inside: 'Vanilla, white chocolate', m: 12, d: 5, time: '1pm', total: 320, status: 'done', how: 'Delivery, Crown Heights 11213', phone: '(347) 555-0110', email: 'grace.a@gmail.com', note: '' },
  { id: 21, name: 'Victoria Bennett', item: 'Birthday cake, 20 servings', inside: 'Guava, cream cheese', m: 12, d: 4, time: '3pm', total: 175, status: 'done', how: 'Pickup', phone: '(917) 555-0193', email: 'vbennett@gmail.com', note: '', visits: 2 },
  { id: 23, name: 'Natia Davis', item: 'Butterfly cascade, 2 tiers', inside: 'Strawberry, cream cheese', m: 11, d: 28, time: '11am', total: 310, status: 'done', how: 'Pickup', phone: '(347) 555-0122', email: 'natia.d@gmail.com', note: '', via: 'Site' },
  { id: 24, name: 'Teri Ross', item: 'Birthday cake, 24 servings', inside: 'Chocolate, salted caramel', m: 11, d: 27, time: '2pm', total: 205, status: 'done', how: 'Pickup', phone: '(718) 555-0145', email: 'teri.ross@gmail.com', note: '', visits: 2 },
  { id: 25, name: 'Kingsley Events', item: 'Thanksgiving dessert table cake', inside: 'Carrot, cream cheese', m: 11, d: 25, time: '9am', total: 380, status: 'done', how: 'Delivery, Park Slope 11215', phone: '(212) 555-0170', email: 'hello@kingsleyevents.com', note: '' },
  { id: 26, name: 'Sumbo Okafor', item: 'Pie trio for Thanksgiving', inside: 'Sweet potato, peach', m: 11, d: 25, time: '12pm', total: 95, status: 'done', how: 'Pickup', phone: '(347) 555-0141', email: 'sumbo.o@gmail.com', note: '' },
  { id: 27, name: 'Lina Torres', item: 'Engagement cake, 30 servings', inside: 'Vanilla, crème brûlée', m: 11, d: 21, time: '4pm', total: 330, status: 'done', how: 'Pickup', phone: '(718) 555-0119', email: 'lina.torres@gmail.com', note: '' },
  { id: 28, name: 'Darnell Hughes', item: 'Number cake "40"', inside: 'Black velvet, cream cheese', m: 11, d: 14, time: '1pm', total: 240, status: 'done', how: 'Pickup', phone: '(917) 555-0188', email: 'darnell.h@gmail.com', note: '' },
  { id: 30, name: 'Amara Joseph', item: 'Baptism lace cake, 40 servings', inside: 'Vanilla, white chocolate', m: 1, d: 9, time: '11am', total: 330, status: 'baking', how: 'Pickup', phone: '(347) 555-0184', email: 'nadia.j@gmail.com', note: "Nadia's daughter. Booked after Christmas." },
  { id: 31, name: 'Sumbo Okafor', item: "Jayden's birthday cake", inside: 'Red velvet, cream cheese', m: 1, d: 9, time: '2pm', total: 195, status: 'quoted', how: 'Pickup', phone: '(347) 555-0141', email: 'sumbo.o@gmail.com', note: 'Same as every year.', visits: 5 },
  { id: 22, name: 'Marcus Bell', item: 'Graduation cake, 30 servings', inside: 'Chocolate, salted caramel', m: 12, d: 2, time: '12pm', total: 230, status: 'done', how: 'Pickup', phone: '(646) 555-0150', email: 'marcus.bell@gmail.com', note: '' }
];

const SEED_MAIL = {
  101: { rv: 'replied', mail: [
    { id: 'm1', ts: 1, ch: 'email', dir: 'out', subj: 'Quick question about your cake', at: 'Dec 6, 4:12pm', st: 'Replied', body: "Hi Maria,\n\nThank you for your request! Before I send your quote, one quick question about the design:\n\nDo you want the 16 topper in gold glitter or plain shiny gold?\n\nAs soon as I hear back, I'll send your quote.\n\nThank you!\nFrenchy" },
    { id: 'm2', ts: 6, ch: 'email', unread: true, dir: 'in', subj: 'Re: Quick question about your cake', at: 'Dec 7, 10:41am', st: 'New', body: 'Hi Frenchy! Gold glitter please, and the pink like the peonies in your photo. She is going to love it. Thank you!!\n\nMaria' }] },
  4: { mail: [{ id: 'm3', ts: 2, ch: 'email', dir: 'out', subj: 'Your cake quote for Fri, Dec 11', at: 'Dec 5, 2:30pm', st: 'Opened', body: "Hi Renee,\n\nThank you for thinking of me! Here is your quote:\n\n- Christmas fruit cake x6\n- Fri, Dec 11 at 12pm, pickup at the shop\n- Price: $210\n\nA 50% deposit ($105) holds your date. You can pay it here: [deposit link]\n\nThank you!\nFrenchy" }], log: [['Quote sent by text and email', 'Dec 5'], ['Deposit reminder', 'Dec 6']], depRem: true },
  1: { mail: [{ id: 'm4', ts: 0.5, ch: 'email', dir: 'out', auto: true, subj: "You're booked for Mon, Dec 7", at: 'Nov 30, 6:02pm', st: 'Delivered', body: "Hi Sumbo,\n\nGot your deposit, thank you! You're officially on my calendar.\n\n- Red velvet birthday, 20 servings\n- Deposit paid: $90\n- Left to pay at pickup: $90\n\nThank you!\nFrenchy" }, { id: 'm5', ts: 2.5, ch: 'email', dir: 'out', auto: true, subj: 'Picking up your cake Mon, Dec 7', at: 'Dec 6, 9:00am', st: 'Opened', body: 'Hi Sumbo,\n\nYour cake will be ready Mon, Dec 7 at 2pm at 1333 Remsen Ave, Brooklyn.\n\nThank you!\nFrenchy' }], log: [['Deposit paid through the link', 'Nov 30'], ['Booked email sent', 'Nov 30'], ['Pickup details sent', 'Dec 6']] },
  2: { log: [['Deposit paid through the link', 'Dec 1'], ['Booked email sent', 'Dec 1']] },
  3: { mail: [{ id: 't1', ts: 5, ch: 'text', dir: 'in', unread: true, at: 'Dec 7, 9:12am', st: 'New', body: 'Hi Frenchy! Could the shark wear a little party hat? My son just asked 😅' }] },
  5: { mail: [{ id: 'g1', ts: 4, ch: 'ig', dir: 'in', at: 'Dec 6, 8:40pm', st: 'New', body: 'Saw the gold leaf cake on your page. Can ours have the 25 in gold too?' }, { id: 'g2', ts: 4.5, ch: 'ig', dir: 'out', at: 'Dec 6, 9:02pm', st: 'Seen', body: 'Yes! I will put a gold 25 on the top tier. No extra charge.' }] },
  6: { mail: [{ id: 't2', ts: 3, ch: 'text', dir: 'in', unread: true, at: 'Dec 7, 8:05am', st: 'New', body: 'Hey, is 10:30 still ok on Saturday? Might be 15 min late.' }] },
  20: { mail: [{ id: 'm6', ts: 2.2, ch: 'email', dir: 'out', auto: true, subj: 'Thank you from Frenchy', at: 'Dec 6, 9:00am', st: 'Opened', body: 'Hi Grace,\n\nThank you for letting me make your cake! If you have a minute, a Google review helps my little shop more than anything: [Google review link]\n\nThank you!\nFrenchy' }], log: [['Delivered and set up', 'Dec 5'], ['Thank you and review note sent', 'Dec 6']] }
};

const ST = {
  request: { label: 'New request', short: 'New', color: '#B32359', step: 1, hint: 'Quote it' },
  quoted: { label: 'Quote sent', short: 'Quoted', color: '#B7791F', step: 2, hint: 'Waiting on deposit' },
  baking: { label: 'Paid, baking', short: 'Baking', color: '#2E7D4F', step: 3, hint: 'Ready to bake' },
  ready: { label: 'Ready', short: 'Ready', color: '#1D6E7A', step: 4, hint: 'Boxed, waiting' },
  done: { label: 'Picked up', short: 'Done', color: '#8C7A82', step: 4, hint: 'All done' }
};
const FLOW = ['request', 'quoted', 'baking', 'ready', 'done'];
const NEXT = { quoted: 'Mark deposit paid', baking: 'Mark ready', ready: 'Mark picked up' };

const NAV = [
  ['week', 'This week'],
  ['inbox', 'Inbox'],
  ['orders-g', 'Orders', [['requests', 'Quote requests'], ['orders', 'All orders'], ['calendar', 'Calendar']]],
  ['kitchen', 'Kitchen', [['board', 'Kitchen board'], ['bake', 'Bake plan']]],
  ['counter', 'Counter', [['register', 'Register'], ['pickups', 'Pickups'], ['catalog', 'Catalog']]],
  ['payments', 'Payments'],
  ['customers', 'Customers'],
  ['marketing', 'Marketing', [['reviews', 'Reviews'], ['campaigns', 'Campaigns'], ['seo', 'Google and search']]],
  ['money', 'Financials'],
  ['holiday', 'Holiday menu'],
  ['online', 'Website', [['site', 'Homepage'], ['form', 'Order form'], ['menu', 'Menu and hours'], ['gallery', 'Cake photos']]]
];
const ico = (d) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
// Phone bottom bar: the four places Frenchy goes all day. Everything else sits under More.
const MOB = [
  ['week', 'This week', ico(<><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M8 3v4M16 3v4M4 10h16" /></>)],
  ['inbox', 'Inbox', ico(<><path d="M4 13l2.5-7h11l2.5 7v5a1 1 0 01-1 1H5a1 1 0 01-1-1z" /><path d="M4 13h4.5a3.5 3.5 0 007 0H20" /></>)],
  ['orders-g', 'Orders', ico(<><path d="M7 4h10a1 1 0 011 1v15l-3-2-3 2-3-2-3 2V5a1 1 0 011-1z" /><path d="M9.5 9h5M9.5 12.5h5" /></>)],
  ['kitchen', 'Kitchen', ico(<><path d="M5 11h14v7a2 2 0 01-2 2H7a2 2 0 01-2-2z" /><path d="M5 11c0-3 3-4.5 7-4.5s7 1.5 7 4.5M12 6.5V4" /></>)]
];
const PAGES = NAV.flatMap(([k, l, parts]) => (parts ? parts.map(([pk, pl]) => [pk, pl, k]) : [[k, l, k]])).concat([['settings', 'Settings', 'settings']]);
const TABS = PAGES;
const groupOf = (page) => (PAGES.find((p) => p[0] === page) || [0, 0, 'week'])[2];

const WEEK = [7, 8, 9, 10, 11, 12];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const CAKES = ['Black velvet', 'Blue velvet', 'Carrot', 'Chocolate', 'Coconut', 'Guava', 'Key lime', 'Lemon', 'Mango', 'Matcha', 'Passion fruit', 'Peach', 'Pineapple', 'Red velvet', 'Strawberry', 'Vanilla', 'White velvet'];
const FILLS = ['Butter beer mousse', 'Chocolate', 'Chocolate hazelnut', 'Chocolate mousse', 'Coffee mousse', 'Cognac mousse', 'Cream cheese', 'Crème brûlée', 'Eggnog mousse', 'Lemon strawberry shortcake', 'Maple bacon', 'Matcha', 'NY cheesecake', 'Nutella', 'Salted caramel', 'Tiramisu', 'White chocolate'];

const PHOTOS = [
  ['sugar-flower-garden', 'Sugar flower garden'], ['red-rose-cascade', 'Red rose cascade'], ['peony-quilted-silver', 'Peony and quilted silver'],
  ['royal-crown', 'Royal crown and sneakers'], ['emerald-gold', 'Emerald and gold'], ['candy-drip', 'Candy drip'],
  ['sugar-peonies', 'Sugar peonies'], ['sugar-rose', 'Sugar rose'], ['sugar-hibiscus', 'Sugar hibiscus'],
  ['hero-peonies', 'Peonies and orchids'], ['tasting-box', 'Tasting box'], ['christmas-fruit-cake', 'Christmas fruit cake']
];

const PAST_MONTHS = { 9: 2410, 10: 2980, 11: 3620 };

/* helpers */
const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
const dateOf = (o) => new Date(o.m <= 6 ? 2027 : 2026, o.m - 1, o.d);
const shortDate = (o) => DOW[dateOf(o).getDay()].slice(0, 3) + ', ' + MONTHS[o.m - 1] + ' ' + o.d;
const sortKey = (o) => dateOf(o).getTime();
const first = (n) => n.split(' ')[0];
const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const isWeek = (o) => o.m === 12 && WEEK.includes(o.d);
const DAYS_OFF = ['12-25', '1-1'];
const addDays = (date, n) => { const d = new Date(date); d.setDate(d.getDate() + n); return d; };
const sameDay = (o, date) => o.m === date.getMonth() + 1 && o.d === date.getDate();
const mdLabel = (date) => `${MONTHS[date.getMonth()]} ${date.getDate()}`;
const STORE = 'frenchy-studio-v4';
const load = () => read(KEYS.studio);
const VIA = ['Site', 'Text', 'Instagram DM', 'Phone call', 'Walk-in'];
const isPast = (o) => sortKey(o) < sortKey(TODAY);

function useHashTab() {
  const readH = () => { const h = window.location.hash.slice(1); const g = NAV.find((n) => n[0] === h && n[2]); if (g) return g[2][0][0]; return TABS.some((t) => t[0] === h) ? h : 'week'; };
  const [tab, setTab] = useState(readH);
  useEffect(() => { const f = () => setTab(readH()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  useEffect(() => { const p = PAGES.find((x) => x[0] === tab); document.title = `${p ? p[1] : 'Orders'} · Frenchy's Studio`; }, [tab]);
  const go = (t) => {
    if (t === tab) return;
    const page = document.querySelector('.fd-page');
    const swap = () => { window.location.hash = t; setTab(t); window.scrollTo({ top: 0, behavior: window.scrollY > 600 ? 'auto' : 'smooth' }); };
    if (!page || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return swap();
    page.classList.add('leaving');
    clearTimeout(go.t); go.t = setTimeout(swap, 150);
  };
  return [tab, go];
}

/* ---------- Shared motion primitives ---------- */
const ease = (t) => 1 - Math.pow(1 - t, 3);
const reduced = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export function Num({ v, f = (n) => Math.round(n).toLocaleString('en-US'), dur = 700 }) {
  const [n, setN] = useState(reduced() ? v : 0);
  const from = useRef(reduced() ? v : 0);
  useEffect(() => {
    if (reduced()) { setN(v); return undefined; }
    const a = from.current, t0 = performance.now(); let raf;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); const x = a + (v - a) * ease(k); setN(x); from.current = x; if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [v]);
  return <>{f(Math.abs(n - v) < 1e-6 ? v : n)}</>;
}
export function BusyButton({ onClick, children, busyText = 'Working', className = 'fd-btn', disabled, style }) {
  const [busy, setBusy] = useState(false);
  return (
    <button type="button" className={className + (busy ? ' is-busy' : '')} disabled={disabled || busy} style={{ opacity: disabled ? 0.5 : 1, ...style }} aria-busy={busy}
      onClick={() => { if (busy) return; setBusy(true); setTimeout(() => { setBusy(false); onClick && onClick(); }, 650); }}>
      {busy ? <><span className="fd-spin" aria-hidden="true" />{busyText}</> : children}
    </button>
  );
}
export function Switch({ on, onClick, label }) {
  return (
    <button type="button" role="switch" aria-checked={!!on} aria-label={label} className="fd-switch" onClick={onClick}>
      <span className="track" style={{ background: on ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: on ? 19 : 3 }} /></span>
    </button>
  );
}
/* Lets overlays play their exit before unmounting. */
export function useExit(onClose) {
  const [out, setOut] = useState(false);
  const close = () => { if (out) return; setOut(true); setTimeout(onClose, reduced() ? 0 : 200); };
  useEffect(() => { const k = (e) => e.key === 'Escape' && close(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); });
  return [out, close];
}

function Bars({ status }) {
  const n = ST[status].step, c = status === 'done' ? '#CDBFC5' : ST[status].color;
  return (<div className="fd-bars" aria-hidden="true">{[1, 2, 3, 4].map((i) => <i key={i} style={{ background: i <= n ? c : undefined }} />)}</div>);
}
export function Dot({ status }) {
  return <span className="fd-dot" style={{ color: ST[status].color }}><i style={{ background: ST[status].color }} />{ST[status].label}</span>;
}
export function Ring({ pct, size = 120, stroke = 12, color = '#B32359', track = '#F6D6DF', children }) {
  const [shown, setShown] = useState(reduced() ? pct : 0);
  useEffect(() => { const t = setTimeout(() => setShown(pct), 60); return () => clearTimeout(t); }, [pct]);
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, shown));
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} style={{ transition: 'stroke-dasharray .9s cubic-bezier(.2,.8,.2,1)' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>{children}</div>
    </div>
  );
}

export default function Dashboard() {
  const [tab, go] = useHashTab();
  const seed = () => START_ORDERS.map((o) => ({ via: ({ 2: 'Phone call', 4: 'Walk-in', 6: 'Instagram DM', 10: 'Text', 21: 'Instagram DM', 24: 'Text', 26: 'Walk-in', 31: 'Text', 8: 'Phone call' })[o.id] || 'Site', ...o, mail: [], log: [], ...(SEED_MAIL[o.id] || {}) }));
  const saved = React.useMemo(load, []);
  const [orders, setOrders] = useState(() => saved?.orders || seed());
  const [auto, setAuto] = useState(() => saved?.auto || { quote: true, book: true, dep: true, day: true, ready: false, thx: true });
  const [holiday, setHoliday] = useState(() => saved?.holiday || HOLIDAY_START);
  const [catalog, setCatalog] = useState(() => read(KEYS.catalog) || DEFAULT_CATALOG);
  const [sales, setSales] = useState(() => saved?.sales || START_SALES);
  const [notes, setNotes] = useState(() => saved?.notes || START_NOTES);
  const [chats, setChats] = useState(() => saved?.chats || []);
  const [showNew, setShowNew] = useState(false);
  const [showAuto, setShowAuto] = useState(false);
  const [showBell, setShowBell] = useState(false);
  const [palette, setPalette] = useState(false);
  const [composeFor, setComposeFor] = useState(null);
  const [open, setOpenRaw] = useState(null);
  const [leaving, setLeaving] = useState(false);
  const [toast, setToastRaw] = useState(null);
  const [flash, setFlash] = useState(null);
  const [taking, setTaking] = useState(() => (read(KEYS.menu) || {}).taking !== false);
  const [paused, setPaused] = useState(() => saved?.paused || { Mango: true, 'Eggnog mousse': true });
  const [more, setMore] = useState(false);

  // Save every change and share it with the site and other devices. Skip the first render so a
  // fresh device never overwrites the shared order book with the starting sample data.
  const booted = useRef(false);
  useEffect(() => { if (booted.current) write(KEYS.studio, { orders, auto, paused, holiday, sales, notes, chats }); }, [orders, auto, paused, holiday, sales, notes, chats]);
  useEffect(() => { if (booted.current) write(KEYS.catalog, catalog); }, [catalog]);
  useEffect(() => { if (booted.current) write(KEYS.holiday, holiday); }, [holiday]);
  useEffect(() => { if (booted.current) write(KEYS.menu, { paused, taking }); }, [paused, taking]);
  useEffect(() => {
    // Give the site its starting menu, shop and holiday menu if nothing was shared yet.
    if (read(KEYS.catalog) === null) write(KEYS.catalog, catalog);
    if (read(KEYS.holiday) === null) write(KEYS.holiday, holiday);
    if (read(KEYS.menu) === null) write(KEYS.menu, { paused, taking });
    booted.current = true;
  }, []);
  // Changes made on another device (or another tab) flow back in here.
  useEffect(() => subscribe((k, remote) => {
    if (!remote) return;
    if (k === KEYS.studio) {
      const s = read(KEYS.studio); if (!s) return;
      if (s.orders) setOrders(s.orders); if (s.auto) setAuto(s.auto); if (s.paused) setPaused(s.paused); if (s.holiday) setHoliday(s.holiday);
      if (s.sales) setSales(s.sales); if (s.notes) setNotes(s.notes); if (s.chats) setChats(s.chats);
    }
    if (k === KEYS.catalog) { const c = read(KEYS.catalog); if (c) setCatalog(c); }
    if (k === KEYS.menu) { const m = read(KEYS.menu); if (m) setTaking(m.taking !== false); }
  }), []);

  const setToast = (t) => setToastRaw(t ? (typeof t === 'string' ? { msg: t, id: Date.now() } : { ...t, id: Date.now() }) : null);
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToastRaw(null), toast.undo || toast.act ? 5200 : 2800); return () => clearTimeout(t); }, [toast]);
  const setOpen = (id) => { if (id === null) { if (!open) return; setLeaving(true); setTimeout(() => { setOpenRaw(null); setLeaving(false); setComposeFor(null); }, reduced() ? 0 : 220); } else { setLeaving(false); setOpenRaw(id); } };
  const note = (text, page, id) => setNotes((ns) => [{ id: 'n' + Date.now() + Math.random(), text, page, oid: id, at: 'Just now', unread: true }, ...ns].slice(0, 30));

  /* Orders, preorders and shop sales placed on the public site land here. */
  useEffect(() => {
    const pull = () => {
      const inc = drain();
      if (!inc.length) return;
      inc.forEach((x) => {
        if (x.type === 'request') {
          const id = Date.now() + Math.floor(Math.random() * 1000);
          setOrders((all) => [...all, { id, status: 'request', via: 'Site', received: 'Just now', total: 0, time: '', mail: [], log: [[`Request from the ${x.form === 'scratch' ? 'build from scratch' : 'pick a design'} form`, `Dec ${TODAY.d}`]], ...x, type: undefined, at: undefined, uid: undefined }]);
          note(`New cake request from ${x.name}`, 'requests', id);
          setToast({ msg: `New request from ${first(x.name)}, ${x.occasion.toLowerCase()} on ${MONTHS[x.m - 1]} ${x.d}.`, act: ['Open', () => setOpen(id)] });
        } else if (x.type === 'shop') {
          const id = Date.now() + Math.floor(Math.random() * 1000);
          setOrders((all) => [...all, { id, shop: true, status: 'baking', via: 'Online shop', name: x.name, phone: x.phone, email: x.email, m: x.m, d: x.d, time: '', item: x.items.map(([n, q]) => `${q} ${n}`).join(', '), inside: 'Shop order', how: 'Pickup', total: x.total, paid: x.paid, note: x.paid ? 'Paid online.' : 'Pays at pickup.', mail: [], log: [[`Ordered on the site${x.paid ? ', paid by card' : ''}`, `Dec ${TODAY.d}`]] }]);
          setCatalog((c) => c.map((it) => { const l = x.items.find(([n]) => n === it.n); return l ? { ...it, stock: Math.max(0, it.stock - l[1]) } : it; }));
          note(`${x.name} ordered from the shop, ${cents(x.total)}`, 'pickups', id);
          setToast({ msg: `Shop order from ${first(x.name)}, ${cents(x.total)}${x.paid ? ', paid' : ''}.`, act: ['Open', () => setOpen(id)] });
        } else if (x.type === 'chat') {
          const msg = { id: x.uid, ts: x.at, ch: 'chat', dir: 'in', unread: true, at: new Date(x.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(' ', '').toLowerCase(), st: 'New', body: x.body };
          setChats((cs) => (cs.some((c) => c.id === x.sid) ? cs.map((c) => (c.id === x.sid ? { ...c, name: x.name || c.name, contact: x.contact || c.contact, msgs: [...c.msgs, msg] } : c)) : [...cs, { id: x.sid, name: x.name, contact: x.contact, msgs: [msg] }]));
          note(`${x.name || 'Someone'} sent a chat from the website`, 'inbox');
          setToast({ msg: `${first(x.name || 'Visitor')} on the website: "${x.body.slice(0, 48)}${x.body.length > 48 ? '...' : ''}"`, act: ['Reply', () => go('inbox')] });
        } else if (x.type === 'holiday') {
          setHoliday((h) => ({ ...h, orders: [{ id: 'h' + Date.now(), name: x.name, phone: x.phone, day: x.day, items: x.items, paid: false, picked: false, fresh: true }, ...h.orders] }));
          note(`Christmas preorder from ${x.name}`, 'holiday');
          setToast({ msg: `Christmas preorder from ${first(x.name)}.`, act: ['See it', () => go('holiday')] });
        }
      });
    };
    pull();
    return subscribe((k) => { if (!k || k === KEYS.incoming) pull(); });
  }, []);

  useEffect(() => {
    const k = (e) => {
      const typing = /input|textarea|select/i.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); return; }
      if (e.key === 'Escape') { setShowBell(false); setMore(false); return; }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '/') { e.preventDefault(); setPalette(true); }
      if (e.key === 'n') { e.preventDefault(); setShowNew(true); }
    };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);

  const update = (id, patch) => setOrders((all) => all.map((o) => (o.id === id ? { ...o, ...(typeof patch === 'function' ? patch(o) : patch) } : o)));
  const addMail = (id, m, extra = {}) => update(id, (o) => ({ mail: [...(o.mail || []), { id: 'm' + Date.now() + Math.random(), ts: Date.now(), ch: 'email', at: nowLabel(), dir: 'out', st: 'Delivered', ...m }], ...(typeof extra === 'function' ? extra(o) : extra) }));
  const logIt = (o, t) => ({ log: [...(o.log || []), [t, `Dec ${TODAY.d}`]] });
  const post = async (o, subj, body) => {
    if (!MAIL_LIVE) return true;
    try { const r = await fetch('/api/send-order-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId: o.id, to: o.email, subject: subj, text: body }) }); if (!r.ok) setToast((await r.json()).error || 'Email did not send.'); return r.ok; } catch (e) { return false; }
  };
  const pulse = (id) => { setFlash(id); setTimeout(() => setFlash((f) => (f === id ? null : f)), 1400); };
  const mail = async (o, k, subj, body) => {
    if (!body.trim()) { setToast('Write a message first.'); return; }
    const ok = await post(o, subj, body);
    const m = { k, subj: subj.trim() || TPL[k][1](o), body: body.trim(), st: ok ? 'Delivered' : 'Failed' };
    const F = first(o.name);
    if (k === 'quote' && o.status === 'request') { addMail(o.id, m, (x) => ({ status: 'quoted', total: x.total || x.suggest, rv: 'ok', ...logIt(x, 'Quote sent by text and email') })); pulse(o.id); setToast(`Quote sent to ${F}. Waiting on the deposit.`); return; }
    if (k === 'decline') { addMail(o.id, m, (x) => ({ status: 'done', declined: true, ...logIt(x, 'Request declined') })); setToast(`${F} got a kind note. Request closed.`); return; }
    if ((k === 'ask' || k === 'change') && o.status === 'request') {
      addMail(o.id, m, { rv: 'asked' }); setToast(`Sent to ${o.email}. You'll see the reply here.`);
      setTimeout(() => update(o.id, (x) => (x.rv !== 'asked' ? {} : { rv: 'replied', mail: [...x.mail.map((y, i) => (i === x.mail.length - 1 ? { ...y, st: 'Replied' } : y)), { id: 'r' + Date.now(), ts: Date.now(), ch: 'email', dir: 'in', unread: true, subj: 'Re: ' + m.subj, at: nowLabel(), st: 'New', body: SIM_REPLY(x) }] })), 6000);
      setTimeout(() => { note(`${F} replied to your question`, 'inbox', o.id); setToast({ msg: `${F} replied.`, act: ['Read it', () => setOpen(o.id)] }); }, 6050);
      return;
    }
    addMail(o.id, m, (x) => (k === 'deprem' ? { depRem: true, ...logIt(x, 'Deposit reminder sent') } : {})); setToast(`Email sent to ${o.email}.`);
  };
  const advance = (o) => {
    const prev = orders.find((x) => x.id === o.id) || o;
    const nx = FLOW[FLOW.indexOf(o.status) + 1], F = first(o.name);
    if (!nx) return;
    if (nx === 'baking') { update(o.id, (x) => logIt(x, 'Deposit paid')); if (auto.book) { addMail(o.id, { auto: true, subj: TPL.booked[1](o), body: TPL.booked[2](o) }, (x) => logIt(x, 'Booked email sent')); } }
    if (nx === 'ready') { update(o.id, { stage: 'boxed' }); if (auto.ready) addMail(o.id, { auto: true, subj: TPL.ready[1](o), body: TPL.ready[2](o) }, (x) => logIt(x, 'Ready email sent')); }
    if (nx === 'done') update(o.id, (x) => logIt(x, o.how.startsWith('Delivery') ? 'Delivered' : 'Picked up'));
    update(o.id, { status: nx });
    pulse(o.id);
    const msg = nx === 'baking' ? `${F} is booked.${auto.book ? ' Booked email sent.' : ''}` : nx === 'ready' ? `${F}'s cake is ready.${auto.ready ? ' Email sent.' : ''}` : `${F}: ${ST[nx].label.toLowerCase()}.${auto.thx ? ' Thank you note goes out tomorrow.' : ''}`;
    setToast({ msg, undo: () => { setOrders((all) => all.map((x) => (x.id === o.id ? prev : x))); setToast('Undone.'); } });
  };
  const soon = () => setToast('That part is next on the build list.');
  const requests = orders.filter((o) => o.status === 'request');
  const unread = orders.reduce((a, o) => a + (o.mail || []).filter((m) => m.dir === 'in' && m.unread).length, 0) + chats.reduce((a, c) => a + c.msgs.filter((m) => m.dir === 'in' && m.unread).length, 0);
  const bellCount = notes.filter((n) => n.unread).length;
  const current = open ? orders.find((o) => o.id === open) : null;
  const addOrder = (o) => { const id = Date.now(); setOrders((all) => [...all, { id, mail: [], log: [[`Added by hand (${o.via})`, `Dec ${TODAY.d}`]], ...o }]); setToast(`${first(o.name)}'s order is in.`); setOpen(id); };
  const ctx = { orders, update, advance, setOpen, setToast, soon, go, paused, setPaused, mail, auto, setAuto, setShowAuto, composeFor, setComposeFor, setShowNew, holiday, setHoliday, catalog, setCatalog, sales, setSales, flash, taking, setTaking, chats, setChats };
  const group = groupOf(tab);
  const parts = (NAV.find((n) => n[0] === group) || [])[2];

  /* Sliding underline under the active tab. */
  const navRef = useRef(null);
  const [ind, setInd] = useState({ l: 0, w: 0, on: false });
  useLayoutEffect(() => {
    const place = () => { const el = navRef.current && navRef.current.querySelector('[aria-current="page"]'); if (el) setInd({ l: el.offsetLeft, w: el.offsetWidth, on: true }); else setInd((i) => ({ ...i, on: false })); };
    place(); window.addEventListener('resize', place); return () => window.removeEventListener('resize', place);
  }, [group, requests.length, unread]);

  const nowNY = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
  const shopOpen = nowNY.getDay() !== 0 && nowNY.getHours() >= 10 && nowNY.getHours() < 17;
  return (
    <div className="fd">
      <header className="fd-band">
        <div className="fd-wrap">
          <div className="fd-top">
            <a href="/" className="fd-brand" aria-label="Frenchy's Studio, open the website">
              <svg className="fd-slice" width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
                <path d="M7 12.5 L39 9 L24.5 40.5 Z" fill="#F2B6C8" stroke="#E295AD" strokeWidth="1.2" strokeLinejoin="round" />
                <path d="M7 12.5 L39 9 L38 13.2 L8.6 16.4 Z" fill="#FBD9E3" />
                <path d="M14.5 22.5 L30 20.8" stroke="#E295AD" strokeWidth="1.1" strokeLinecap="round" />
                <path d="M19.6 13.8c-1.9-3.4 1.4-6.6 4.6-5.2 3 1.3 2.5 5.4-.6 5.6-2.2.1-2.9-2.5-1.1-3.3" fill="none" stroke="#B32359" strokeWidth="1.7" strokeLinecap="round" />
                <circle cx="31.5" cy="15.2" r="1.5" fill="#B32359" /><circle cx="13" cy="16.6" r="1.2" fill="#7A5CC2" /><circle cx="27" cy="29.5" r="1.1" fill="#7A5CC2" />
              </svg>
              <span className="fd-brandtext">
                <span className="fd-wordline"><span className="fd-word">FRENCHY<span className="fd-apos">’</span>S</span></span>
                <span className="fd-status fd-desk"><i className={shopOpen ? 'on' : ''} aria-hidden="true"></i>{shopOpen ? 'Open now, closes at 5' : 'Closed, opens at 10'}<span className="fd-dot">·</span>Remsen Ave</span>
              </span>
            </a>
            <div className="fd-tools">
              <button type="button" className="fd-searchbtn" onClick={() => setPalette(true)} aria-label="Search, or press Command K"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg><span>Search</span><kbd>⌘K</kbd></button>
              <div style={{ position: 'relative' }}>
                <button type="button" className="fd-iconbtn" aria-label={`Notifications, ${bellCount} new`} aria-expanded={showBell} onClick={() => setShowBell(!showBell)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 004 0" /></svg>
                  {bellCount > 0 && <span className="fd-bdot">{bellCount}</span>}
                </button>
                {showBell && <Bell notes={notes} setNotes={setNotes} go={go} setOpen={setOpen} close={() => setShowBell(false)} />}
              </div>
              <button type="button" className="fd-iconbtn fd-desk" aria-label="Settings" aria-current={tab === 'settings' ? 'page' : undefined} onClick={() => go('settings')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" /></svg>
              </button>
              <button type="button" role="switch" aria-checked={taking} onClick={() => { setTaking(!taking); setToast(taking ? 'Custom orders paused. The site now says you are booked up.' : 'Taking custom orders again.'); }} className="fd-switch">
                <span className="track" style={{ background: taking ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: taking ? 19 : 3 }} /></span>
                <span className="lbl">{taking ? 'Taking orders' : 'Orders paused'}</span>
              </button>
              <a href="/" target="_blank" rel="noreferrer" className="fd-link fd-desk">View site</a>
            </div>
          </div>
          <nav className="fd-tabs" aria-label="Sections" ref={navRef}>
            {NAV.map(([k, label, ps]) => (
              <button key={k} type="button" className="fd-tab" aria-current={group === k ? 'page' : undefined} onClick={() => go(ps ? (ps.some((p) => p[0] === tab) ? tab : ps[0][0]) : k)}>
                {label}
                {k === 'orders-g' && requests.length > 0 && <span className="fd-badge">{requests.length}</span>}
                {k === 'inbox' && unread > 0 && <span className="fd-badge">{unread}</span>}
              </button>
            ))}
            <span className="fd-ind" style={{ transform: `translateX(${ind.l}px)`, width: ind.w, opacity: ind.on ? 1 : 0 }} aria-hidden="true" />
          </nav>
        </div>
      </header>

      <nav className="fd-mnav" aria-label="Sections">
        {MOB.map(([k, label, icon]) => {
          const on = group === k && !more;
          const ps = (NAV.find((n) => n[0] === k) || [])[2];
          const badge = k === 'inbox' ? unread : k === 'orders-g' ? requests.length : 0;
          return (
            <button key={k} type="button" aria-current={on ? 'page' : undefined} onClick={() => { setMore(false); go(ps ? (ps.some((p) => p[0] === tab) ? tab : ps[0][0]) : k); }}>
              <span className="ic">{icon}{badge > 0 && <i>{badge}</i>}</span>{label}
            </button>
          );
        })}
        <button type="button" aria-expanded={more} aria-current={(!MOB.some((m) => m[0] === group) || more) ? 'page' : undefined} onClick={() => setMore(!more)}>
          <span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" /></svg></span>More
        </button>
      </nav>
      {more && (
        <div className="fd-msheet-bg" onClick={() => setMore(false)}>
          <div className="fd-msheet" role="dialog" aria-label="More sections" onClick={(e) => e.stopPropagation()}>
            <span className="grab" aria-hidden="true" />
            {NAV.filter((n) => !MOB.some((m) => m[0] === n[0])).concat([['settings', 'Settings']]).map(([k, label, ps]) => (
              <button key={k} type="button" aria-current={group === k ? 'page' : undefined} onClick={() => { setMore(false); go(ps ? ps[0][0] : k); }}>
                <b>{label}</b>{ps && <small>{ps.map((x) => x[1]).join(', ')}</small>}
              </button>
            ))}
            <a href="/" target="_blank" rel="noreferrer" onClick={() => setMore(false)}><b>View your website</b><small>Opens in a new tab</small></a>
          </div>
        </div>
      )}

      <main className="fd-wrap fd-main">
        {parts && (
          <div className="fd-parts" role="tablist" aria-label="Section pages">
            {parts.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => go(k)}>{l}{k === 'requests' && requests.length > 0 && <span className="fd-badge sm">{requests.length}</span>}</button>)}
          </div>
        )}
        <div key={tab} className="fd-page">
          {tab === 'week' && <Week {...ctx} />}
          {tab === 'inbox' && <Inbox {...ctx} />}
          {tab === 'requests' && <Requests {...ctx} />}
          {tab === 'calendar' && <Calendar {...ctx} />}
          {tab === 'orders' && <AllOrders {...ctx} />}
          {tab === 'board' && <Board {...ctx} />}
          {tab === 'bake' && <BakePlan {...ctx} />}
          {tab === 'register' && <Register {...ctx} />}
          {tab === 'pickups' && <Pickups {...ctx} />}
          {tab === 'catalog' && <Catalog {...ctx} />}
          {tab === 'payments' && <Payments {...ctx} />}
          {tab === 'customers' && <Customers {...ctx} />}
          {tab === 'reviews' && <Reviews {...ctx} />}
          {tab === 'campaigns' && <Campaigns {...ctx} />}
          {tab === 'seo' && <Google {...ctx} />}
          {tab === 'money' && <Money {...ctx} />}
          {tab === 'holiday' && <Holiday {...ctx} />}
          {tab === 'form' && <OrderForm cakes={CAKES} fills={FILLS} {...ctx} />}
          {tab === 'site' && <Website {...ctx} />}
          {tab === 'menu' && <Menu {...ctx} />}
          {tab === 'gallery' && <Gallery {...ctx} />}
          {tab === 'settings' && <Settings {...ctx} />}
        </div>
        <footer className="fd-foot">
          <span>Sample orders for this demo, not real customers. {syncLive() ? 'Changes sync live between the website and every device you sign in on.' : 'Your changes are saved in this browser.'} Press <kbd>⌘K</kbd> to search, <kbd>N</kbd> for a new order.</span>
          <button type="button" className="fd-linkbtn" onClick={() => { resetAll(); setOrders(seed()); setHoliday(HOLIDAY_START); setCatalog(DEFAULT_CATALOG); setSales(START_SALES); setNotes(START_NOTES); setChats([]); setToast('Demo reset.'); }}>Reset demo</button>
        </footer>
      </main>

      {current && <Drawer key={current.id} o={current} leaving={leaving} {...ctx} />}
      {showNew && <NewOrder close={() => setShowNew(false)} add={(o) => { addOrder(o); setShowNew(false); }} />}
      {showAuto && <AutoModal auto={auto} setAuto={setAuto} close={() => setShowAuto(false)} />}
      {palette && <Palette close={() => setPalette(false)} orders={orders} go={go} setOpen={setOpen} setShowNew={setShowNew} setShowAuto={setShowAuto} />}
      {toast && (
        <div className="fd-toast" role="status" key={toast.id}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          <span>{toast.msg}</span>
          {toast.undo && <button type="button" onClick={() => { toast.undo(); }}>Undo</button>}
          {toast.act && <button type="button" onClick={() => { toast.act[1](); setToastRaw(null); }}>{toast.act[0]}</button>}
          <i className="bar" style={{ animationDuration: toast.undo || toast.act ? '5.2s' : '2.8s' }} />
        </div>
      )}
    </div>
  );
}

/* ---------- Notifications ---------- */
const START_NOTES = [
  { id: 'n1', text: 'Maria replied to your question', page: 'inbox', oid: 101, at: '2h ago', unread: true },
  { id: 'n2', text: 'Renee opened her quote', page: 'requests', oid: 4, at: 'Yesterday', unread: true },
  { id: 'n3', text: 'New 5 star review from Grace, not on your website yet', page: 'reviews', at: '2 days ago', unread: false },
  { id: 'n4', text: '$612 paid out to Chase ending 2208', page: 'payments', at: '2 days ago', unread: false }
];
const START_SALES = [
  { id: 's1', m: 12, day: 7, at: '10:14 AM', items: [['Red Velvet Slice', 2], ['Cupcake, any flavor', 3]], total: 27.5, method: 'card', kind: 'Register' },
  { id: 's2', m: 12, day: 7, at: '11:02 AM', items: [['Sweet Potato Pie', 1]], total: 31.5, method: 'cash', kind: 'Register' },
  { id: 's3', m: 12, day: 5, at: '2:40 PM', items: [['Tasting Box', 1], ['Sugar Rose Flower', 2]], total: 95, method: 'card', kind: 'Register' },
  { id: 's4', m: 12, day: 4, at: '12:15 PM', items: [['Coconut Sweetbread', 2]], total: 53, method: 'zelle', kind: 'Register' }
];
function Bell({ notes, setNotes, go, setOpen, close }) {
  const ref = useRef(null);
  useEffect(() => { const f = (e) => { if (ref.current && !ref.current.contains(e.target) && !e.target.closest('[aria-label^="Notifications"]')) close(); }; document.addEventListener('mousedown', f); return () => document.removeEventListener('mousedown', f); }, []);
  return (
    <div className="fd-pop" ref={ref} role="dialog" aria-label="Notifications">
      <div className="fd-pophead"><b>Notifications</b><button type="button" className="fd-linkbtn" onClick={() => setNotes(notes.map((n) => ({ ...n, unread: false })))}>Mark all read</button></div>
      {notes.length === 0 && <p className="fd-note" style={{ padding: '0 14px 12px' }}>You're all caught up.</p>}
      {notes.slice(0, 8).map((n) => (
        <button key={n.id} type="button" className={'fd-nrow' + (n.unread ? ' new' : '')} onClick={() => { setNotes(notes.map((x) => (x.id === n.id ? { ...x, unread: false } : x))); close(); go(n.page); if (n.oid) setTimeout(() => setOpen(n.oid), 60); }}>
          <i aria-hidden="true" /><span>{n.text}<small>{n.at}</small></span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Command palette (Command K) ---------- */
function Palette({ close: onClose, orders, go, setOpen, setShowNew, setShowAuto }) {
  const [out, close] = useExit(onClose);
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const ql = q.trim().toLowerCase();
  const acts = [['New order', () => setShowNew(true), 'N'], ['Ring up a sale', () => go('register')], ['Automatic messages', () => { go('week'); setShowAuto(true); }], ['New campaign', () => go('campaigns')], ['Print bake sheet', () => { go('bake'); setTimeout(() => window.print(), 400); }]];
  const res = [
    ...acts.filter(([l]) => !ql || l.toLowerCase().includes(ql)).map(([l, f, k]) => ({ g: 'Do', l, k, f })),
    ...PAGES.filter(([, l]) => !ql || l.toLowerCase().includes(ql)).map(([k, l]) => ({ g: 'Go to', l, f: () => go(k) })),
    ...(ql ? orders.filter((o) => (o.name + ' ' + o.item + ' ' + o.phone).toLowerCase().includes(ql)).slice(0, 6).map((o) => ({ g: 'Orders', l: `${o.name}, ${o.item.split(',')[0]}`, k: shortDate(o), f: () => setOpen(o.id) })) : [])
  ].slice(0, 12);
  useEffect(() => setI(0), [q]);
  const run = (r) => { onClose(); setTimeout(r.f, 10); };
  return (
    <div className={'fd-overlay center top' + (out ? ' out' : '')} onClick={close}>
      <div className="fd-pal" role="dialog" aria-modal="true" aria-label="Search" onClick={(e) => e.stopPropagation()}>
        <div className="fd-palin">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input autoFocus placeholder="Search orders, customers, pages" value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setI(Math.min(res.length - 1, i + 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setI(Math.max(0, i - 1)); } if (e.key === 'Enter' && res[i]) run(res[i]); }} />
          <kbd>Esc</kbd>
        </div>
        <ul className="fd-palres" role="listbox">
          {res.map((r, n) => (
            <li key={r.g + r.l} role="option" aria-selected={n === i} onMouseEnter={() => setI(n)} onClick={() => run(r)}>
              {(n === 0 || res[n - 1].g !== r.g) && <em>{r.g}</em>}
              <span>{r.l}</span>{r.k && <kbd>{r.k}</kbd>}
            </li>
          ))}
          {res.length === 0 && <li className="none">Nothing matches "{q}".</li>}
        </ul>
        <p className="fd-palfoot"><kbd>↑</kbd><kbd>↓</kbd> to move, <kbd>Enter</kbd> to open</p>
      </div>
    </div>
  );
}

/* ---------- This week ---------- */
function Week({ orders, advance, setOpen, update, setToast, go, setShowAuto, setComposeFor, setShowNew, flash }) {
  const [filter, setFilter] = useState(null);
  const [off, setOff] = useState(0);
  const [cap, setCap] = useState({ '12-7': 2, '12-12': 4 });
  const mon = addDays(new Date(2026, 11, 7), off * 7);
  const days = [0, 1, 2, 3, 4, 5].map((i) => addDays(mon, i));
  const week = orders.filter((o) => !o.declined && days.some((d) => sameDay(o, d)));
  const requests = orders.filter((o) => o.status === 'request' && o.rv !== 'asked');
  const waiting = orders.filter((o) => o.status === 'request' && o.rv === 'asked');
  const steps = FLOW.map((k) => ({ k, n: k === 'request' ? requests.length : week.filter((o) => o.status === k).length }));
  const chase = orders.filter((o) => o.status === 'quoted' && !isPast(o)).sort((a, b) => sortKey(a) - sortKey(b));
  const deliveries = week.filter((o) => o.how.startsWith('Delivery') && o.status !== 'done' && !o.confirmed);
  const due = week.filter((o) => o.status !== 'done');
  const needCount = requests.length + waiting.length + chase.length + deliveries.length;

  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div>
          <h1 className="fd-h1">{off === 0 ? 'This week' : off === 1 ? 'Next week' : off === -1 ? 'Last week' : 'Week of'}, {mdLabel(mon)}</h1>
          <p className="fd-sub">{due.length} cake{due.length === 1 ? '' : 's'} to hand over {mdLabel(mon)} to {mdLabel(days[5])}. Pickups 10am to 5pm at 1333 Remsen Ave.{off !== 0 && <> <button type="button" className="fd-linkbtn" onClick={() => setOff(0)}>Back to this week</button></>}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="fd-round" aria-label="Last week" onClick={() => setOff(off - 1)}>‹</button>
          <button type="button" className="fd-round" aria-label="Next week" onClick={() => setOff(off + 1)}>›</button>
          <button type="button" className="fd-btn primary" onClick={() => setShowNew(true)}>New order</button>
          <button type="button" className="fd-btn" onClick={() => setShowAuto(true)}>Automatic messages</button>
        </div>
      </div>

      <div className="fd-steps">
        {steps.map(({ k, n }) => (
          <button key={k} type="button" className="fd-step" aria-pressed={filter === k} onClick={() => setFilter(filter === k ? null : k)}>
            <span className="fd-serif n" style={{ color: n ? ST[k].color : '#C9AEB8' }}><Num v={n} /></span>
            <b>{ST[k].label}</b>
            <span>{ST[k].hint}</span>
          </button>
        ))}
      </div>
      <p className="fd-note">Every order moves left to right. Tap a step to see only those orders.</p>

      <div className="fd-board">
        <div className="fd-days">
          {days.map((date) => {
            const key = `${date.getMonth() + 1}-${date.getDate()}`, d = key;
            const isToday = key === `${TODAY.m}-${TODAY.d}`;
            if (DAYS_OFF.includes(key)) return <section key={key} className="fd-day" style={{ background: '#F7F1F3' }}><h2 className="fd-serif" style={{ margin: 0, fontSize: 24 }}>{DOW[date.getDay()]}</h2><p style={{ margin: '2px 0 0', fontSize: 13, color: '#8A4459' }}>{mdLabel(date)}, day off</p></section>;
            const list = week.filter((o) => sameDay(o, date)).sort((a, b) => (a.time > b.time ? 1 : -1));
            const max = cap[key] || 3, done = list.length;
            return (
              <section key={key} className={'fd-day' + (isToday ? ' today' : '')}>
                <h2 className="fd-serif" style={{ margin: 0, fontSize: 24 }}>{isToday ? 'Today' : DOW[date.getDay()]}</h2>
                <p style={{ margin: '2px 0 0', fontSize: 13, color: '#8A4459' }}>{mdLabel(date)}</p>
                <div className="fd-cap">
                  <span><b>{done}</b> / {max} {max - done > 0 ? <span className="muted">{max - done} open</span> : <span style={{ color: '#B32359' }}>full</span>}</span>
                  <span className="fd-pm">
                    <button type="button" aria-label="One less cake this day" onClick={() => setCap({ ...cap, [d]: Math.max(done, max - 1) })}>−</button>
                    <button type="button" aria-label="One more cake this day" onClick={() => setCap({ ...cap, [d]: max + 1 })}>+</button>
                  </span>
                </div>
                <div className="fd-meter"><i style={{ width: `${Math.min(100, (done / max) * 100)}%` }} /></div>
                {list.length === 0 && <p style={{ margin: '14px 2px 4px', fontSize: 14, color: '#8A4459', lineHeight: 1.45 }}>Nothing yet. Still open on your form.</p>}
                {list.map((o) => (
                  <button key={o.id} type="button" className={'fd-card' + (o.status === 'quoted' ? ' attn' : '') + (flash === o.id ? ' flash' : '')} style={{ opacity: filter && filter !== o.status ? 0.3 : 1 }} onClick={() => setOpen(o.id)}>
                    <span className="fd-card-top"><span className="fd-serif" style={{ fontSize: 19 }}>{o.time || 'Time not set'}</span><b className="fd-serif" style={{ fontSize: 19, fontWeight: 400 }}>{o.total ? money(o.total) : 'To quote'}</b></span>
                    <span className="fd-card-name">{o.name}</span>
                    <span className="fd-card-item">{o.item}</span>
                    <Bars status={o.status} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: ST[o.status].color }}>{ST[o.status].label}</span>
                    <span className="fd-card-how">{o.how}</span>
                  </button>
                ))}
              </section>
            );
          })}
        </div>

        <aside className="fd-panel" aria-label="Needs you">
          <h2 className="fd-serif" style={{ margin: 0, fontSize: 25 }}>Needs you <span style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 13, color: '#8A4459' }}>{needCount} things</span></h2>
          {requests.length > 0 && (
            <div className="fd-group">
              <h3 style={{ color: '#B32359' }}>Quote these</h3>
              {requests.map((o) => (
                <div className="fd-row" key={o.id}>
                  <span style={{ minWidth: 0 }}><b>{first(o.name)} {o.rv === 'replied' && <span className="fd-new">Replied</span>}</b><small>{o.occasion}, {MONTHS[o.m - 1]} {o.d}. {o.received}</small></span>
                  <button type="button" className="fd-btn sm primary" onClick={() => setOpen(o.id)}>{o.rv === 'replied' ? 'Read reply' : 'Quote'}</button>
                </div>
              ))}
            </div>
          )}
          {waiting.length > 0 && (
            <div className="fd-group">
              <h3 style={{ color: '#7A3C50' }}>Waiting on their reply</h3>
              {waiting.map((o) => (
                <div className="fd-row" key={o.id}>
                  <span style={{ minWidth: 0 }}><b>{first(o.name)}</b><small>You asked a question. Quote when they answer.</small></span>
                  <button type="button" className="fd-btn sm" onClick={() => setOpen(o.id)}>Open</button>
                </div>
              ))}
            </div>
          )}
          {chase.length > 0 && (
            <div className="fd-group">
              <h3 style={{ color: '#B7791F' }}>Waiting on a deposit</h3>
              {chase.map((o) => (
                <div className="fd-row" key={o.id}>
                  <span style={{ minWidth: 0 }}><b>{first(o.name)}</b><small style={{ color: isWeek(o) ? '#B32359' : undefined }}>Due {shortDate(o)}, {money(o.total)}</small></span>
                  {o.depRem ? <button type="button" className="fd-btn sm gold" onClick={() => advance(o)}>Mark paid</button> : <button type="button" className="fd-btn sm gold" onClick={() => { setOpen(o.id); setComposeFor({ id: o.id, k: 'deprem' }); }}>Remind</button>}
                </div>
              ))}
            </div>
          )}
          {deliveries.length > 0 && (
            <div className="fd-group">
              <h3 style={{ color: '#2E7D4F' }}>Confirm delivery address</h3>
              {deliveries.map((o) => (
                <div className="fd-row" key={o.id}>
                  <span style={{ minWidth: 0 }}><b>{first(o.name)}</b><small>{shortDate(o)}, {o.how.replace('Delivery, ', '')}</small></span>
                  <button type="button" className="fd-btn sm green" onClick={() => { update(o.id, { confirmed: true }); setOpen(o.id); setComposeFor({ id: o.id, k: 'details' }); }}>Email them</button>
                </div>
              ))}
            </div>
          )}
          {needCount === 0 && <p style={{ fontSize: 14, color: '#8A4459' }}>All caught up.</p>}
          <button type="button" className="fd-more" onClick={() => go('customers')}>2 birthday texts to send ›</button>
          <button type="button" className="fd-more" onClick={() => go('customers')}>3 customers to ask for a Google review ›</button>
        </aside>
      </div>
    </div>
  );
}

/* ---------- Quote requests ---------- */
function Requests({ orders, update, setToast, mail, setOpen, setComposeFor }) {
  const [prices, setPrices] = useState({});
  const [sent, setSent] = useState({});
  const list = orders.filter((o) => o.status === 'request' || sent[o.id]);
  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div>
          <h1 className="fd-h1">Quote requests</h1>
          <p className="fd-sub">From the "Design your cake" form on your site. The site promises a quote within a few hours.</p>
        </div>
      </div>
      {list.length === 0 && <div className="fd-empty"><p className="fd-serif" style={{ fontSize: 26, margin: 0 }}>All caught up.</p><p style={{ margin: '6px 0 0', color: '#8A4459' }}>New requests from the site land here.</p></div>}
      <div style={{ display: 'grid', gap: 14, marginTop: 24 }}>
        {list.map((o) => {
          const done = sent[o.id];
          const p = prices[o.id] ?? '';
          return (
            <article key={o.id} className="fd-req">
              <img src={o.img} alt={o.item} />
              <div style={{ flex: '1 1 340px', minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'baseline' }}>
                  <h2 className="fd-serif" style={{ margin: 0, fontSize: 28 }}>{o.name} <span style={{ color: '#B32359', fontStyle: 'italic' }}>{o.occasion}</span></h2>
                  <span style={{ fontSize: 13, color: '#8A4459' }}>{o.received}</span>
                </div>
                <dl className="fd-facts">
                  <div><dt>Event</dt><dd>{shortDate(o)}</dd></div>
                  <div><dt>Design</dt><dd>{o.item}</dd></div>
                  <div><dt>Inside</dt><dd>{o.inside}</dd></div>
                  <div><dt>Budget</dt><dd>{o.budget}</dd></div>
                  <div><dt>Getting it home</dt><dd>{o.how}</dd></div>
                </dl>
                <p className="fd-quote">"{o.note}"</p>
                {o.rv === 'replied' && o.mail?.length > 0 && <p className="fd-reply"><b>{first(o.name)} replied:</b> {o.mail[o.mail.length - 1].body.split('\n')[0]}</p>}
                {o.rv === 'asked' && <p className="fd-note">You asked {first(o.name)} a question. Waiting on the reply.</p>}
                {done ? (
                  <p className="fd-sent">Quote of <b>{money(done)}</b> sent to {first(o.name)}. Moved to waiting on a deposit. Emailed with the deposit link.</p>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginTop: 16 }}>
                    <label className="fd-price"><span aria-hidden="true">$</span><span className="sr">Quote for {o.name}</span>
                      <input inputMode="numeric" value={p} placeholder={String(o.suggest)} onChange={(e) => setPrices({ ...prices, [o.id]: e.target.value.replace(/\D/g, '') })} />
                    </label>
                    <BusyButton className="fd-btn primary" busyText="Sending" onClick={() => { const v = Number(p || o.suggest); const x = { ...o, total: v }; mail(x, 'quote', TPL.quote[1](x), TPL.quote[2](x)); update(o.id, { total: v }); setSent({ ...sent, [o.id]: v }); }}>Send quote</BusyButton>
                    <button type="button" className="fd-btn" onClick={() => { setOpen(o.id); setComposeFor({ id: o.id, k: 'quote', price: Number(p || o.suggest) }); }}>Edit the email</button>
                    <button type="button" className="fd-btn" onClick={() => { setOpen(o.id); setComposeFor({ id: o.id, k: o.rv === 'replied' ? 'ask' : 'ask' }); }}>{o.rv === 'replied' ? 'Reply' : 'Ask a question'}</button>
                    <button type="button" className="fd-linkbtn" onClick={() => { setOpen(o.id); setComposeFor({ id: o.id, k: 'decline' }); }}>Can't take it</button>
                    <span style={{ flexBasis: '100%', fontSize: 12.5, color: '#8A4459' }}>Suggested from servings and design: {money(o.suggest)}. Leave it blank to use it.</span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Calendar ---------- */
function Calendar({ orders, setOpen, holiday, setToast, setShowNew }) {
  const MS = [11, 12, 1, 2];
  const MNAME = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const [mi, setMi] = useState(1);
  const [sel, setSel] = useState(TODAY.d);
  const [hide, setHide] = useState({});
  const [blocked, setBlocked] = useState({});
  const m = MS[mi], yr = m <= 6 ? 2027 : 2026, mdays = new Date(yr, m, 0).getDate();
  const offset = new Date(yr, m - 1, 1).getDay();
  const cells = Array.from({ length: Math.ceil((offset + mdays) / 7) * 7 }, (_, i) => i - offset + 1);
  const all = orders.filter((o) => o.m === m && !o.declined);
  const shown = all.filter((o) => !hide[o.status]);
  const total = all.filter((o) => o.status !== 'request').reduce((a, o) => a + o.total, 0);
  const CAP = 3;
  const isOff = (d) => new Date(yr, m - 1, d).getDay() === 0 || DAYS_OFF.includes(`${m}-${d}`) || blocked[`${m}-${d}`];
  const isPastDay = (d) => (yr === 2026 && (m < TODAY.m || (m === TODAY.m && d < TODAY.d)));
  const byDay = (d) => shown.filter((o) => o.d === d).sort((a, b) => String(a.time).localeCompare(String(b.time)));
  const counts = Array.from({ length: mdays }, (_, i) => all.filter((o) => o.d === i + 1).length);
  const busiest = counts.indexOf(Math.max(...counts)) + 1;
  const open = Array.from({ length: mdays }, (_, i) => i + 1).filter((d) => !isOff(d) && !isPastDay(d)).reduce((a, d) => a + Math.max(0, CAP - counts[d - 1]), 0);
  const holKeys = m === 12 ? Object.fromEntries((holiday?.days || []).map(([k]) => [Number(k.split('-')[1]), (holiday.orders || []).filter((o) => o.day === k).length])) : {};
  const go = (n) => { setMi(n); setSel(MS[n] === TODAY.m ? TODAY.d : 1); };
  const sd = new Date(yr, m - 1, sel);
  const selList = all.filter((o) => o.d === sel).sort((a, b) => String(a.time).localeCompare(String(b.time)));
  const selTotal = selList.reduce((a, o) => a + (o.total || 0), 0);
  const selKey = `${m}-${sel}`;
  const selOff = isOff(sel);

  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div>
          <h1 className="fd-h1">{MNAME[m]} <span className="fd-calyr">{yr}</span></h1>
          <p className="fd-sub">Tap a day to see everything on it. Sundays closed{m === 12 ? ', Dec 25 off' : m === 1 ? ', Jan 1 off' : ''}.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {(m !== TODAY.m) && <button type="button" className="fd-btn sm" onClick={() => go(1)}>Today</button>}
          <button type="button" className="fd-round" aria-label="Last month" disabled={mi === 0} style={{ opacity: mi === 0 ? 0.4 : 1 }} onClick={() => go(mi - 1)}>‹</button>
          <button type="button" className="fd-round" aria-label="Next month" disabled={mi === MS.length - 1} style={{ opacity: mi === MS.length - 1 ? 0.4 : 1 }} onClick={() => go(mi + 1)}>›</button>
        </div>
      </div>

      <div className="fd-tiles" key={'t' + m}>
        {[['#B32359', 'Cakes', <Num v={all.length} />, `${all.filter((o) => o.status === 'request').length} still to quote`], ['#2E7D4F', 'Booked', <Num v={total} f={money} />, 'Quoted and paid'], ['#B7791F', 'Busiest day', counts[busiest - 1] ? `${DOW[new Date(yr, m - 1, busiest).getDay()].slice(0, 3)} ${busiest}` : 'None yet', counts[busiest - 1] ? `${counts[busiest - 1]} cakes` : 'Wide open'], ['#1D6E7A', 'Open spots', <Num v={open} />, `Left this month, at ${CAP} a day`]].map(([c, t, v, s]) => (
          <div className="fd-tile" key={t}><span className="fd-dot" style={{ color: '#4A1F2E' }}><i style={{ background: c }} />{t}</span><span className="fd-serif" style={{ fontSize: 32, lineHeight: 1.2 }}>{v}</span><small>{s}</small></div>
        ))}
      </div>

      <div className="fd-legend fd-legend-f" role="group" aria-label="Show on the calendar">
        {['request', 'quoted', 'baking', 'ready', 'done'].map((k) => (
          <button key={k} type="button" aria-pressed={!hide[k]} onClick={() => setHide({ ...hide, [k]: !hide[k] })} style={{ '--c': ST[k].color }}>
            <i />{ST[k].label}<small>{all.filter((o) => o.status === k).length}</small>
          </button>
        ))}
      </div>

      <div className="fd-calwrap">
        <div className="fd-cal" key={'c' + m}>
          {DOW.map((d) => <div key={d} className="fd-cal-h">{d.slice(0, 3)}</div>)}
          {cells.map((d, i) => {
            const valid = d >= 1 && d <= mdays;
            if (!valid) return <div key={i} className="fd-cal-c out" aria-hidden="true" />;
            const off = isOff(d), list = byDay(d), n = counts[d - 1], past = isPastDay(d);
            const today = m === TODAY.m && d === TODAY.d && yr === 2026;
            const sum = all.filter((o) => o.d === d).reduce((a, o) => a + (o.total || 0), 0);
            return (
              <div key={i} role="button" tabIndex={0} aria-pressed={sel === d} aria-label={`${MNAME[m]} ${d}, ${n} cakes`}
                onClick={() => setSel(d)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(d); } }}
                className={'fd-cal-c' + (off ? ' closed' : '') + (today ? ' today' : '') + (past ? ' past' : '') + (sel === d ? ' sel' : '')} style={{ animationDelay: `${Math.min(i, 34) * 12}ms` }}>
                <div className="fd-cal-top">
                  <span className="num">{d}</span>
                  {today && <span className="fd-todaypill">Today</span>}
                  {!off && !past && <span className="fd-cap" title={`${n} of ${CAP} spots`}>{Array.from({ length: Math.max(CAP, n) }, (_, k) => <i key={k} className={k < n ? (n > CAP ? 'over' : 'on') : ''} />)}</span>}
                </div>
                {off && <span className="fd-closed">{blocked[`${m}-${d}`] ? 'Closed by you' : DAYS_OFF.includes(`${m}-${d}`) ? 'Day off' : 'Closed'}</span>}
                {holKeys[d] > 0 && <span className="fd-holtag" title={`${holKeys[d]} Christmas pickups`}>{holKeys[d]}<span className="lbl"> Christmas pickups</span></span>}
                {list.slice(0, 3).map((o) => (
                  <button key={o.id} type="button" className={'fd-chip2' + (o.status === 'request' ? ' req' : '') + (o.status === 'done' ? ' dn' : '')} style={{ '--c': ST[o.status].color }} onClick={(e) => { e.stopPropagation(); setOpen(o.id); }} title={`${o.name}, ${o.item}`}>
                    {o.img ? <img src={o.img} alt="" /> : <span className="av">{first(o.name)[0]}</span>}
                    <span className="nt"><span className="nm">{first(o.name)}</span><span className="tm">{o.time ? o.time.replace(':00', '') : o.status === 'request' ? 'To quote' : 'Any time'}</span></span>
                  </button>
                ))}
                {list.length > 3 && <span className="fd-more2">+{list.length - 3} more</span>}
                {sum > 0 && <span className="fd-daysum">{money(sum)}</span>}
              </div>
            );
          })}
        </div>

        <aside className="fd-dayp" key={selKey}>
          <p className="fd-dayp-k">{m === TODAY.m && sel === TODAY.d ? 'Today' : DOW[sd.getDay()]}</p>
          <h2 className="fd-serif">{MNAME[m]} {sel}</h2>
          {selOff ? <p className="fd-note" style={{ marginTop: 4 }}>{blocked[selKey] ? 'You closed this day. The order form won\'t offer it.' : 'The shop is closed.'}</p> : (
            <>
              <div className="fd-dayp-cap"><span><b>{selList.length}</b> of {CAP} spots</span><span>{selTotal ? money(selTotal) : ''}</span></div>
              <div className="fd-meter"><i style={{ width: `${Math.min(100, (selList.length / CAP) * 100)}%`, background: selList.length > CAP ? '#B32359' : '#2E7D4F' }} /></div>
            </>
          )}
          {holKeys[sel] > 0 && <p className="fd-holtag" style={{ marginTop: 12 }}>{holKeys[sel]} Christmas preorders to hand out</p>}
          <div className="fd-dayp-list">
            {selList.length === 0 && !selOff && <div className="fd-dayp-empty"><span className="fd-serif">Nothing booked</span><small>{isPastDay(sel) ? 'A quiet day.' : `${CAP} spots still open on your form.`}</small></div>}
            {selList.map((o) => (
              <button key={o.id} type="button" className="fd-dcard" onClick={() => setOpen(o.id)} style={{ '--c': ST[o.status].color }}>
                {o.img ? <img src={o.img} alt="" /> : <span className="ph">{initials(o.name)}</span>}
                <span className="tx">
                  <span className="r1"><b>{o.name}</b><em>{o.time || 'No time'}</em></span>
                  <small>{o.item}</small>
                  <span className="r2"><Dot status={o.status} /><b>{o.total ? money(o.total) : 'To quote'}</b></span>
                </span>
              </button>
            ))}
          </div>
          {!isPastDay(sel) && !(new Date(yr, m - 1, sel).getDay() === 0 || DAYS_OFF.includes(selKey)) && (
            <div className="fd-dayp-act">
              {!selOff && <button type="button" className="fd-btn sm primary" onClick={() => setShowNew(true)}>Add an order</button>}
              <button type="button" className="fd-btn sm" onClick={() => { setBlocked({ ...blocked, [selKey]: !blocked[selKey] }); setToast(blocked[selKey] ? `${MNAME[m]} ${sel} is open again.` : `${MNAME[m]} ${sel} closed. The form won't offer it.`); }}>{blocked[selKey] ? 'Open this day' : 'Close this day'}</button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

/* ---------- All orders ---------- */
function AllOrders({ orders, setOpen, setShowNew }) {
  const [view, setView] = useState('upcoming');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState({ k: 'date', dir: 1 });
  const live = orders.filter((o) => !o.declined);
  const groups = {
    upcoming: live.filter((o) => !isPast(o) && o.status !== 'done'),
    request: live.filter((o) => o.status === 'request'), quoted: live.filter((o) => o.status === 'quoted'),
    baking: live.filter((o) => o.status === 'baking'), ready: live.filter((o) => o.status === 'ready'),
    done: live.filter((o) => o.status === 'done')
  };
  const names = { upcoming: 'Upcoming', request: 'New request', quoted: 'Quote sent', baking: 'Paid, baking', ready: 'Ready', done: 'Picked up' };
  let rows = groups[view].filter((o) => (o.name + o.item + o.inside + o.phone).toLowerCase().includes(q.toLowerCase()));
  const keyf = { date: sortKey, name: (o) => o.name, total: (o) => o.total, status: (o) => FLOW.indexOf(o.status) };
  rows = [...rows].sort((a, b) => (keyf[sort.k](a) > keyf[sort.k](b) ? 1 : -1) * sort.dir);
  const sum = rows.reduce((a, o) => a + o.total, 0);
  const paid = rows.filter((o) => ['baking', 'ready', 'done'].includes(o.status)).reduce((a, o) => a + o.total, 0);
  const th = (k, label, cls) => <th className={cls} onClick={() => setSort({ k, dir: sort.k === k ? -sort.dir : 1 })} aria-sort={sort.k === k ? (sort.dir > 0 ? 'ascending' : 'descending') : undefined}>{label}{sort.k === k ? (sort.dir > 0 ? ' ▲' : ' ▼') : ''}</th>;
  const download = () => {
    const head = ['Date', 'Time', 'Customer', 'Status', 'Total', 'Phone', 'Email', 'Item', 'Inside', 'How'];
    const lines = rows.map((o) => [shortDate(o), o.time, o.name, ST[o.status].label, o.total, o.phone, o.email, o.item, o.inside, o.how].map((x) => `"${String(x).replace(/"/g, '""')}"`).join(','));
    const url = URL.createObjectURL(new Blob([[head.join(','), ...lines].join('\n')], { type: 'text/csv' }));
    const a = document.createElement('a'); a.href = url; a.download = 'frenchys-orders.csv'; a.click(); URL.revokeObjectURL(url);
  };
  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div>
          <h1 className="fd-h1">All orders</h1>
          <p className="fd-sub">Every order, sheet style. Tap a header to sort, tap a row for details.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input className="fd-search" placeholder="Search orders" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search orders" />
          <button type="button" className="fd-btn" onClick={download}>Download sheet</button>
          <button type="button" className="fd-btn primary" onClick={() => setShowNew(true)}>New order</button>
        </div>
      </div>
      <div className="fd-subtabs">
        {Object.keys(groups).map((k) => <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}>{names[k]} <span>{groups[k].length}</span></button>)}
      </div>
      <div className="fd-tablewrap">
        <table className="fd-table">
          <thead><tr><th className="n">#</th>{th('date', 'Date')}<th>Time</th>{th('name', 'Customer')}{th('status', 'Status')}{th('total', 'Total', 'r')}<th>Phone</th><th>Item</th><th>Inside</th><th>Getting it home</th><th>Came in by</th></tr></thead>
          <tbody>
            {rows.map((o, i) => (
              <tr key={o.id} onClick={() => setOpen(o.id)}>
                <td className="n">{i + 1}</td><td>{shortDate(o)}</td><td className={o.time ? '' : 'muted'}>{o.time || 'Not set'}</td>
                <td><b>{o.name}</b></td><td><Dot status={o.status} /></td><td className="r">{o.total ? money(o.total) : <span className="muted">To quote</span>}</td>
                <td>{o.phone}</td><td>{o.item}</td><td>{o.inside}</td><td>{o.how}</td><td>{o.via || 'Site'}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={11} className="muted" style={{ padding: 24 }}>No orders here.</td></tr>}
          </tbody>
          <tfoot><tr><td className="n" /><td colSpan={10}><b>{rows.length} orders, {money(sum)}</b> <span className="muted">{money(paid)} paid, {money(sum - paid)} still to collect</span></td></tr></tfoot>
        </table>
      </div>
    </div>
  );
}

/* ---------- Customers ---------- */
/* ---------- Customers and rewards ---------- */
const PAST = { 'lina.torres@gmail.com': [3, 830, 'Mar 14'], 'sumbo.o@gmail.com': [2, 450, 'Jan 9'], 'nadia.j@gmail.com': [1, 170, 'Jun 2'], 'ritsuko.b@gmail.com': [1, 210, 'Aug 20'], 'vbennett@gmail.com': [1, 175, 'May 3'], 'teri.ross@gmail.com': [1, 125, 'Jan 14'], 'natia.d@gmail.com': [2, 420, 'Jul 18'], 'grace.a@gmail.com': [1, 290, 'Apr 11'] };
const PTS_FOR = 300, REWARD = 25;
const LEVELS = [['Showpiece', 500, '#B32359', '$500 and up'], ['Two tier', 250, '#B7791F', '$250 to $499'], ['First slice', 0, '#C98FA2', 'Under $250']];
const levelOf = (spent) => LEVELS.find((l) => spent >= l[1]);

function Customers({ setToast, orders, setOpen }) {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('spent');
  const [used, setUsed] = useState(() => read(KEYS.rewards, {}) || {});
  useEffect(() => subscribe((k, remote) => { if (remote && k === KEYS.rewards) setUsed(read(KEYS.rewards, {}) || {}); }), []);
  const [prof, setProf] = useState(null);
  const [done, setDone] = useState({});
  useEffect(() => { write(KEYS.rewards, used); }, [used]);
  const people = Object.values(orders.filter((o) => !o.declined && o.email).reduce((a, o) => {
    const k = o.email; const p = PAST[k] || [0, 0];
    const c = a[k] || (a[k] = { name: o.name, email: o.email, phone: o.phone, n: p[0], spent: p[1], orders: [], last: null, via: o.via || 'Site', next: null, since: p[2] });
    c.n += 1; c.orders.push(o); if (['baking', 'ready', 'done'].includes(o.status)) c.spent += o.total;
    if ((isPast(o) || o.status === 'done') && (!c.last || sortKey(o) > sortKey(c.last))) c.last = o;
    if (!isPast(o) && o.status !== 'done' && (!c.next || sortKey(o) < sortKey(c.next))) c.next = o;
    return a;
  }, {})).map((c) => { const pts = Math.max(0, Math.floor(c.spent) - (used[c.email] || 0) * PTS_FOR); return { ...c, pts, rewards: Math.floor(pts / PTS_FOR), lvl: levelOf(c.spent) }; });
  const reps = people.filter((c) => c.n > 1);
  const total = people.reduce((a, c) => a + c.spent, 0), repSpent = reps.reduce((a, c) => a + c.spent, 0);
  const pct = total ? repSpent / total : 0;
  const ready = people.filter((c) => c.rewards > 0).sort((a, b) => b.pts - a.pts);
  const top = [...people].sort((a, b) => b.spent - a.spent).slice(0, 3);
  const SORTS = { spent: ['Top spenders', (a, b) => b.spent - a.spent], orders: ['Most orders', (a, b) => b.n - a.n], reward: ['Reward ready', (a, b) => b.pts - a.pts], name: ['A to Z', (a, b) => a.name.localeCompare(b.name)] };
  const list = people.filter((c) => (c.name + c.email + c.phone).toLowerCase().includes(q.toLowerCase())).filter((c) => sort !== 'reward' || c.rewards > 0).sort(SORTS[sort][1]);
  const send = (id, msg) => { setDone({ ...done, [id]: true }); setToast(msg); };
  const redeem = (c) => { setUsed({ ...used, [c.email]: (used[c.email] || 0) + 1 }); setToast({ msg: `$${REWARD} off used for ${first(c.name)}. Take it off their next cake.`, undo: () => { setUsed((u) => ({ ...u, [c.email]: Math.max(0, (u[c.email] || 1) - 1) })); setToast('Undone.'); } }); };
  const wins = [
    { title: 'Birthdays coming up', color: '#B32359', sub: 'Ordered a birthday cake about a year ago and nothing booked yet.', btn: 'Send text', cls: 'primary', items: [['b1', "Jayden's birthday", 'Jan 9, Sumbo Okafor', 'Sumbo'], ['b2', "Mia's birthday", 'Jan 14, Teri Ross', 'Teri']] },
    { title: `$${REWARD} off waiting`, color: '#2E7D4F', sub: 'Earned a reward and may not know it. Telling them brings them back.', btn: 'Let them know', cls: 'green', items: ready.slice(0, 3).map((c) => ['rw' + c.email, c.name, `${c.pts} points, ${c.rewards} reward${c.rewards > 1 ? 's' : ''}`, first(c.name)]) },
    { title: 'Gone quiet', color: '#B7791F', sub: 'Regulars with no order in over 4 months.', btn: 'Say hi', cls: 'gold', items: [['q1', 'Natia Davis', 'Last cake Jul 18, 3 orders', 'Natia'], ['q2', 'Maria Moreno', 'Last cake Aug 2, 2 orders', 'Maria']] }
  ];
  const pcust = prof ? people.find((c) => c.email === prof) : null;
  return (
    <div className="fd-fade">
      <div className="fd-split">
        <section className="fd-hero pink">
          <Ring pct={pct} size={150} stroke={16}><span className="fd-serif" style={{ fontSize: 36 }}><Num v={Math.round(pct * 100)} f={(n) => Math.round(n) + '%'} /></span></Ring>
          <div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#B32359' }}>Your regulars</p>
            <h1 className="fd-serif" style={{ margin: '8px 0 0', fontSize: 'clamp(30px,3.2vw,42px)', lineHeight: 1.08 }}>{Math.round(pct * 100)}% of your sales come from people who came back.</h1>
            <p style={{ margin: '14px 0 0', fontSize: 15.5, lineHeight: 1.55, color: '#7A3C50' }}>{reps.length} of your {people.length} customers ordered more than once. Every dollar they pay is a point, and {PTS_FOR} points is ${REWARD} off their next cake.</p>
          </div>
        </section>
        <section className="fd-box">
          <h2 className="fd-serif" style={{ margin: 0, fontSize: 26 }}>The levels</h2>
          <p style={{ margin: '4px 0 6px', fontSize: 14, color: '#8A4459' }}>Customers move up as they spend. Their level shows on every order.</p>
          {LEVELS.map(([n, min, c, r]) => {
            const ls = people.filter((x) => x.lvl[0] === n).sort((a, b) => b.spent - a.spent);
            return (
              <div key={n} className="fd-lv" style={{ '--lc': c }}>
                <div className="fd-lvh"><i /><b>{n}</b><small>{r}</small><em>{ls.length}</em></div>
                <div className="fd-stack">{ls.slice(0, 7).map((x) => <button key={x.email} type="button" className="fd-av sm" title={x.name} onClick={() => setProf(x.email)}>{initials(x.name)}</button>)}{ls.length > 7 && <span className="more">+{ls.length - 7}</span>}</div>
              </div>
            );
          })}
        </section>
      </div>

      <h2 className="fd-serif" style={{ margin: '36px 0 14px', fontSize: 28 }}>Easy wins this week</h2>
      <div className="fd-wins">
        {wins.map((w) => (
          <section className="fd-box" key={w.title}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'baseline', gap: 10, fontSize: 17 }}><span className="fd-serif" style={{ fontSize: 38, color: w.color, fontWeight: 400 }}>{w.items.length}</span>{w.title}</h3>
            <p style={{ margin: '4px 0 10px', fontSize: 14, color: '#8A4459', lineHeight: 1.5 }}>{w.sub}</p>
            {w.items.length === 0 && <p className="fd-note">Nothing right now.</p>}
            {w.items.map(([id, a, b, who]) => (
              <div className="fd-row" key={id}>
                <span style={{ minWidth: 0 }}><b>{a}</b><small>{b}</small></span>
                {done[id] ? <span style={{ fontSize: 13, color: '#8A4459' }}>Sent</span> : <button type="button" className={'fd-btn sm ' + w.cls} onClick={() => send(id, `Text sent to ${who}.`)}>{w.btn}</button>}
              </div>
            ))}
          </section>
        ))}
      </div>

      <h2 className="fd-serif" style={{ margin: '36px 0 14px', fontSize: 28 }}>Top fans</h2>
      <div className="fd-pods">
        {top.map((c, i) => (
          <button key={c.email} type="button" className={'fd-pod p' + (i + 1)} onClick={() => setProf(c.email)}>
            <span className="rk">{i + 1}</span>
            <span className="fd-av lg">{initials(c.name)}</span>
            <b>{c.name}</b>
            <span className="fd-lvtag" style={{ '--lc': c.lvl[2] }}>{c.lvl[0]}</span>
            <span className="st"><span><em>{money(c.spent)}</em>spent</span><span><em>{c.n}</em>cakes</span><span><em>{c.pts}</em>points</span></span>
          </button>
        ))}
      </div>

      <div id="all-customers" className="fd-head" style={{ marginTop: 40 }}>
        <h2 className="fd-serif" style={{ margin: 0, fontSize: 28 }}>All customers <span style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 14, color: '#8A4459' }}>{people.length}</span></h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input className="fd-search" placeholder="Search name, phone or email" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search customers" />
          <div className="fd-seg" style={{ flex: 'none' }}>{Object.entries(SORTS).map(([k, [l]]) => <button key={k} type="button" aria-pressed={sort === k} onClick={() => setSort(k)}>{l}{k === 'reward' && ready.length ? ` ${ready.length}` : ''}</button>)}</div>
        </div>
      </div>
      <div className="fd-tablewrap">
        <table className="fd-table">
          <thead><tr><th>Customer</th><th>Level</th><th className="r">Orders</th><th className="r">Spent</th><th>Points</th><th>Next up</th><th>Phone</th><th>Came in by</th></tr></thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.email} onClick={() => setProf(c.email)}>
                <td><span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span className="fd-av">{initials(c.name)}</span><b>{c.name}</b>{c.n > 1 && <span className="fd-new" style={{ background: '#2E7D4F' }}>Regular</span>}</span></td>
                <td><span className="fd-lvtag" style={{ '--lc': c.lvl[2] }}>{c.lvl[0]}</span></td>
                <td className="r">{c.n}</td><td className="r">{money(c.spent)}</td>
                <td><span className="fd-ptsbar"><i style={{ width: `${((c.pts % PTS_FOR) / PTS_FOR) * 100}%` }} /></span> <b>{c.pts}</b>{c.rewards > 0 && <span className="fd-new" style={{ background: '#B7791F' }}>${REWARD * c.rewards} off ready</span>}</td>
                <td>{c.next ? <><Dot status={c.next.status} /> {MONTHS[c.next.m - 1]} {c.next.d}</> : <span className="muted">Nothing booked</span>}</td>
                <td>{c.phone}</td><td>{c.via}</td>
              </tr>
            ))}
            {list.length === 0 && <tr><td colSpan={8} className="muted" style={{ padding: 24 }}>Nobody here yet.</td></tr>}
          </tbody>
        </table>
      </div>
      {pcust && <CustProfile c={pcust} close={() => setProf(null)} redeem={redeem} setOpen={setOpen} setToast={setToast} />}
    </div>
  );
}

function CustProfile({ c, close: onClose, redeem, setOpen, setToast }) {
  const [out, close] = useExit(onClose);
  const toNext = PTS_FOR - (c.pts % PTS_FOR);
  const nextLv = [...LEVELS].reverse().find((l) => l[1] > c.spent);
  return (
    <div className={'fd-overlay' + (out ? ' out' : '')} onClick={close}>
      <aside className="fd-drawer" role="dialog" aria-modal="true" aria-label={c.name} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="fd-round sm" aria-label="Close" style={{ float: 'right' }} onClick={close}>×</button>
        <span className="fd-av lg">{initials(c.name)}</span>
        <h2 className="fd-serif" style={{ margin: '12px 0 4px', fontSize: 34, lineHeight: 1.05 }}>{c.name}</h2>
        <p style={{ margin: 0, color: '#8A4459', fontSize: 14.5 }}><span className="fd-lvtag" style={{ '--lc': c.lvl[2] }}>{c.lvl[0]}</span> {c.n} cakes{c.since ? `, first one ${c.since}` : ''}</p>
        <div className="fd-ptcard">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><span className="fd-serif" style={{ fontSize: 48, lineHeight: 1 }}><Num v={c.pts} /></span><small>points</small></div>
          <div className="fd-ptsbar big"><i style={{ width: `${((c.pts % PTS_FOR) / PTS_FOR) * 100}%` }} /></div>
          <p>{c.rewards > 0 ? <><b>${REWARD * c.rewards} off ready to use.</b> {toNext} more points to the next one.</> : <>{toNext} points to ${REWARD} off.</>}{nextLv ? ` ${money(nextLv[1] - c.spent)} more to reach ${nextLv[0]}.` : ''}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {c.rewards > 0 && <button type="button" className="fd-btn sm primary" onClick={() => redeem(c)}>Use ${REWARD} off</button>}
            <button type="button" className="fd-btn sm" onClick={() => setToast(`Points texted to ${first(c.name)}.`)}>Text them their points</button>
          </div>
        </div>
        <div style={{ marginTop: 14 }}>
          <div className="fd-kv"><span>Spent with you</span><b>{money(c.spent)}</b></div>
          <div className="fd-kv"><span>Phone</span><b><a href={`tel:${c.phone.replace(/[^\d]/g, '')}`}>{c.phone}</a></b></div>
          <div className="fd-kv"><span>Email</span><b><a href={`mailto:${c.email}`}>{c.email}</a></b></div>
          <div className="fd-kv"><span>Came in by</span><b>{c.via}</b></div>
        </div>
        <h3 className="fd-dh">Orders</h3>
        <div className="fd-dayp-list" style={{ marginTop: 0 }}>
          {[...c.orders].sort((a, b) => sortKey(b) - sortKey(a)).map((o) => (
            <button key={o.id} type="button" className="fd-dcard" style={{ '--c': ST[o.status].color }} onClick={() => { close(); setTimeout(() => setOpen(o.id), 220); }}>
              {o.img ? <img src={o.img} alt="" /> : <span className="ph">{initials(o.name)}</span>}
              <span className="tx"><span className="r1"><b>{o.item.split(',')[0]}</b><em>{shortDate(o)}</em></span><small>{o.inside}</small><span className="r2"><Dot status={o.status} /><b>{o.total ? money(o.total) : 'To quote'}</b></span></span>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

/* ---------- Financials ---------- */
function Money({ orders, holiday, setOpen }) {
  const holidaySales = holiday.orders.reduce((a, o) => a + hTotal(holiday, o), 0);
  const [month, setMonth] = useState(12);
  const [goal, setGoal] = useState(5000);
  const dec = orders.filter((o) => o.m === 12 && o.status !== 'request' && !o.declined);
  const decTotal = dec.reduce((a, o) => a + o.total, 0);
  const decPaid = dec.filter((o) => o.status !== 'quoted').reduce((a, o) => a + o.total, 0);
  const total = month === 12 ? decTotal : PAST_MONTHS[month];
  const paid = month === 12 ? decPaid : PAST_MONTHS[month];
  const prev = month === 9 ? 2150 : PAST_MONTHS[month - 1];
  const delta = Math.round(((total - prev) / prev) * 100);
  const days = new Date(2026, month, 0).getDate();

  const series = useMemo(() => {
    const booked = [], paidS = [];
    let b = 0, p = 0;
    for (let d = 1; d <= days; d++) {
      if (month === 12) {
        dec.filter((o) => o.d === d).forEach((o) => { b += o.total; if (o.status !== 'quoted') p += o.total; });
      } else {
        const step = ((d * 37 + month * 11) % 7 === 0 || d % 4 === 0) ? total / (days / 3.6) : 0;
        b = Math.min(total, b + step); if (d === days) b = total; p = b;
      }
      booked.push(b); paidS.push(p);
    }
    return { booked, paidS };
  }, [month, orders]);

  const W = 700, H = 190, max = Math.max(goal, total) * 1.08;
  const x = (i) => (i / (days - 1)) * W, y = (v) => H - (v / max) * H;
  const stepPath = (arr) => arr.map((v, i) => (i === 0 ? `M0,${y(v)}` : `H${x(i)}V${y(v)}`)).join('');
  const todayX = month === 12 ? x(TODAY.d - 1) : null;
  const pct = total / goal;
  const avg = dec.length ? decTotal / dec.length : 0;
  const deliveries = dec.filter((o) => o.how.startsWith('Delivery')).length;

  const allM = orders.filter((o) => o.m === month && !o.declined && o.status !== 'request');
  const mdays = new Date(month <= 6 ? 2027 : 2026, month, 0).getDate();
  const weeks = [1, 8, 15, 22, 29].filter((d) => d <= mdays).map((d) => {
    const end = Math.min(d + 6, mdays), list = allM.filter((o) => o.d >= d && o.d <= end);
    const b = month === 12 || list.length ? list.reduce((a, o) => a + o.total, 0) : Math.round(total / 4.3);
    const p = month === 12 || list.length ? list.filter((o) => o.status !== 'quoted').reduce((a, o) => a + o.total, 0) : b;
    return { l: `${MONTHS[month - 1]} ${d} to ${end}`, b, p, n: list.length || (month === 12 ? 0 : Math.round(b / 235)), top: list[0] };
  });
  const wmax = Math.max(1, ...weeks.map((w) => w.b));
  const srcs = VIA.map((v) => { const l = orders.filter((o) => (o.via || 'Site') === v && !o.declined); return [v === 'Site' ? 'Your website' : v, l.length, l.reduce((a, o) => a + o.total, 0)]; }).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
  const srcMax = Math.max(1, ...srcs.map((x) => x[1]));
  const flav = Object.entries(orders.reduce((a, o) => { const f = (o.inside || '').split(',')[0]; if (f && !['Shop order', 'Not picked yet'].includes(f)) a[f] = (a[f] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 6);
  return (
    <div className="fd-fade">
      <div className="fd-split">
        <section className="fd-hero dark">
          <div className="fd-months">
            {[9, 10, 11, 12].map((m) => <button key={m} type="button" aria-pressed={month === m} onClick={() => setMonth(m)}>{MONTHS[m - 1]}</button>)}
          </div>
          <p style={{ margin: '22px 0 0', fontSize: 14, fontWeight: 600, color: '#F2BFD0' }}>{month === 12 ? 'Booked for December' : `${MONTHS[month - 1]} total`}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <span className="fd-serif" style={{ fontSize: 'clamp(56px,6vw,84px)', lineHeight: 1.05 }}><Num v={total} f={money} dur={900} key={month} /></span>
            <span className="fd-delta" style={{ background: delta >= 0 ? '#D6F0DE' : '#F8D9DE', color: delta >= 0 ? '#1F6B3E' : '#9E1F4E' }}>{delta >= 0 ? '▲' : '▼'} {Math.abs(delta)}% vs {MONTHS[(month + 10) % 12]}</span>
          </div>
          <p style={{ margin: '6px 0 0', fontSize: 15, color: '#F6DCE5' }}>{month === 12 ? `${dec.length} cakes so far, counted by pickup date. Holiday orders are still coming in.` : 'Counted by pickup date.'}</p>
          <svg viewBox={`-4 -22 ${W + 110} ${H + 50}`} className="fd-chart" role="img" aria-label={`${MONTHS[month - 1]} sales building up through the month`}>
            <line x1="0" x2={W} y1={y(goal)} y2={y(goal)} stroke="#E9B949" strokeDasharray="6 6" strokeWidth="1.5" />
            <text x={W + 8} y={y(goal) + 4} fill="#E9B949" fontSize="12" fontWeight="600">Goal {money(goal)}</text>
            {todayX !== null && <><line x1={todayX} x2={todayX} y1={-8} y2={H} stroke="#C98FA2" strokeOpacity=".5" /><text x={todayX} y={-12} fill="#F6DCE5" fontSize="11" textAnchor="middle" fontWeight="600">Today</text></>}
            <path key={'a' + month} className="fd-fadein" d={stepPath(series.booked) + `V${H}H0Z`} fill="#fff" fillOpacity=".07" />
            <path key={'p' + month} className="fd-draw" pathLength="1" d={stepPath(series.paidS)} fill="none" stroke="#F29BB8" strokeWidth="2" />
            <path key={'b' + month} className="fd-draw" pathLength="1" d={stepPath(series.booked)} fill="none" stroke="#fff" strokeWidth="2.5" />
            <circle cx={W} cy={y(series.booked[days - 1])} r="4" fill="#fff" />
            <text x={W + 8} y={y(series.booked[days - 1]) + 5} fill="#fff" fontSize="15" fontFamily="Instrument Serif">{money(series.booked[days - 1])}</text>
            {month === 12 && <text x={W + 8} y={y(series.paidS[days - 1]) + 18} fill="#F29BB8" fontSize="11.5" fontWeight="600">{money(series.paidS[days - 1])} paid</text>}
            {[1, 8, 15, 22, days].map((d) => <text key={d} x={x(d - 1)} y={H + 18} fill="#D9A9BA" fontSize="11" textAnchor="middle">{MONTHS[month - 1]} {d}</text>)}
          </svg>
          <div className="fd-key"><span><i style={{ background: '#fff' }} />Booked</span><span><i style={{ background: '#F29BB8' }} />Paid</span><span><i style={{ background: '#E9B949' }} />Goal</span></div>
        </section>
        <section className="fd-box" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ margin: 0, fontSize: 15, color: '#8A4459' }}>{MONTHS[month - 1]} goal</h2>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0' }}>
            <Ring pct={pct} size={150} stroke={14}><span><span className="fd-serif" style={{ display: 'block', fontSize: 34 }}>{Math.round(pct * 100)}%</span><span style={{ fontSize: 12.5, color: '#8A4459' }}>of {money(goal)}</span></span></Ring>
          </div>
          <p style={{ margin: 0, textAlign: 'center', fontSize: 14.5, lineHeight: 1.5 }}>{total >= goal ? <b>Goal hit. Nice month.</b> : <><b>{money(goal - total)} to go.</b> About {Math.ceil((goal - total) / (avg || 240))} more cakes at your {money(avg || 240)} average.</>}</p>
          <div style={{ marginTop: 14 }}>
            <div className="fd-kv"><span>Paid so far</span><b>{money(paid)}</b></div>
            <div className="fd-kv"><span>Best month</span><b>{total > 3620 ? `${MONTHS[month - 1]}, ${money(total)}` : 'Nov, $3,620'}</b></div>
            <div className="fd-kv"><span>Busiest day</span><b>Saturday</b></div>
          </div>
          <div style={{ marginTop: 'auto', paddingTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <button type="button" className="fd-round sm" aria-label="Lower goal" onClick={() => setGoal(Math.max(500, goal - 500))}>−</button>
            <b style={{ fontSize: 14.5 }}>Goal {money(goal)}</b>
            <button type="button" className="fd-round sm" aria-label="Raise goal" onClick={() => setGoal(goal + 500)}>+</button>
          </div>
        </section>
      </div>
      <div className="fd-tiles">
        {[
          ['#2E7D4F', 'Paid', money(month === 12 ? decPaid : paid), 'Deposits and full payments'],
          ['#B7791F', 'Still to collect', money(month === 12 ? decTotal - decPaid : 0), 'Quoted, no deposit yet'],
          ['#4A1F2E', 'Cakes', month === 12 ? dec.length : Math.round(total / 235), 'Custom and shop orders'],
          ['#9E1F4E', 'Average cake', money(month === 12 ? avg : 235), 'Per order'],
          ['#1D6E7A', 'Deliveries', month === 12 ? deliveries : 7, 'Across NYC'],
          ['#B32359', 'Holiday preorders', month === 12 ? cents(holidaySales) : '$0', month === 12 ? `${holiday.orders.length} orders, Dec 22 to 24` : 'None this month']
        ].map(([c, a, b, s]) => (
          <div className="fd-tile" key={a}><span className="fd-dot" style={{ color: '#4A1F2E' }}><i style={{ background: c }} />{a}</span><span className="fd-serif" style={{ fontSize: 32, lineHeight: 1.2 }}>{b}</span><small>{s}</small></div>
        ))}
      </div>
      <div className="fd-split" style={{ marginTop: 16 }}>
        <section className="fd-box">
          <h2 className="fd-serif fd-h2">Week by week <small>{MONTHS[month - 1]}, by pickup date</small></h2>
          <div className="fd-weeks">
            {weeks.map((w) => (
              <button key={w.l} type="button" className="fd-wk" onClick={() => w.top && setOpen(w.top.id)} aria-label={`${w.l}: ${money(w.b)} booked, ${money(w.p)} paid`}>
                <span className="v">{w.b ? money(w.b) : ''}</span>
                <span className="col"><i className="b" style={{ height: `${(w.b / wmax) * 100}%` }} /><i className="p" style={{ height: `${(w.p / wmax) * 100}%` }} /></span>
                <span className="l">{w.l}</span><small>{w.n} cake{w.n === 1 ? '' : 's'}</small>
              </button>
            ))}
          </div>
          <div className="fd-key" style={{ color: '#8A4459' }}><span><i style={{ background: '#4F1427' }} />Paid</span><span><i style={{ background: '#F4C6D2' }} />Booked, not paid yet</span></div>
        </section>
        <section className="fd-box">
          <h2 className="fd-serif fd-h2">Where orders come from</h2>
          {srcs.map(([k, n, t]) => (
            <div key={k} style={{ padding: '8px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14.5 }}><b>{k}</b><span>{n} order{n === 1 ? '' : 's'}, {money(t)}</span></div>
              <div className="fd-meter" style={{ marginTop: 6 }}><i style={{ width: `${(n / srcMax) * 100}%`, background: '#B32359' }} /></div>
            </div>
          ))}
          <h3 className="fd-ed-h">Pickup or delivery</h3>
          <div className="fd-kv"><span>Pickup at the shop</span><b>{allM.filter((o) => !o.how.startsWith('Delivery')).length}</b></div>
          <div className="fd-kv"><span>Delivery and setup</span><b>{allM.filter((o) => o.how.startsWith('Delivery')).length}</b></div>
          <h3 className="fd-ed-h">Most asked flavors</h3>
          <div className="fd-opts">{flav.map(([f, n]) => <span key={f} className="fd-opt" style={{ paddingRight: 13 }}>{f} <small style={{ color: '#8A4459' }}>{n}</small></span>)}</div>
        </section>
      </div>
    </div>
  );
}

/* ---------- Menu and hours ---------- */
function Menu({ setToast, paused, setPaused }) {
  const [hours, setHours] = useState({ Sun: false, Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: true });
  const [lead, setLead] = useState('1 week');
  const [off, setOff] = useState(['Dec 25', 'Jan 1']);
  const flip = (n) => { const on = !paused[n]; setPaused({ ...paused, [n]: on }); setToast(on ? `${n} hidden from the order form.` : `${n} is back on the order form.`); };
  const chips = (list) => (
    <div className="fd-chips">{list.map((n) => <button key={n} type="button" aria-pressed={!paused[n]} onClick={() => flip(n)}>{n}</button>)}</div>
  );
  return (
    <div className="fd-fade">
      <div className="fd-head"><div><h1 className="fd-h1">Menu and hours</h1><p className="fd-sub">Changes show up on your site and order form right away. Tap a flavor to pause it.</p></div></div>
      <div className="fd-split" style={{ marginTop: 24, alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 16 }}>
          <section className="fd-box"><h2 className="fd-serif fd-h2">Cake flavors <small>{CAKES.filter((n) => !paused[n]).length} of {CAKES.length} on</small></h2>{chips(CAKES)}</section>
          <section className="fd-box"><h2 className="fd-serif fd-h2">Fillings <small>{FILLS.filter((n) => !paused[n]).length} of {FILLS.length} on</small></h2>{chips(FILLS)}</section>
        </div>
        <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
          <section className="fd-box">
            <h2 className="fd-serif fd-h2">Pickup hours</h2>
            {Object.keys(hours).map((d) => (
              <div className="fd-row" key={d}>
                <span><b>{DOW.find((x) => x.startsWith(d))}</b><small>{hours[d] ? '10am to 5pm' : 'Closed'}</small></span>
                <button type="button" role="switch" aria-checked={hours[d]} aria-label={`Open on ${d}`} className="fd-switch" onClick={() => setHours({ ...hours, [d]: !hours[d] })}><span className="track" style={{ background: hours[d] ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: hours[d] ? 19 : 3 }} /></span></button>
              </div>
            ))}
          </section>
          <section className="fd-box">
            <h2 className="fd-serif fd-h2">Notice needed</h2>
            <p style={{ margin: '0 0 10px', fontSize: 13.5, color: '#8A4459' }}>The form won't offer dates sooner than this.</p>
            <div className="fd-seg">{['3 days', '1 week', '2 weeks', '3 weeks'].map((l) => <button key={l} type="button" aria-pressed={lead === l} onClick={() => setLead(l)}>{l}</button>)}</div>
          </section>
          <section className="fd-box">
            <h2 className="fd-serif fd-h2">Days off</h2>
            <div className="fd-chips">
              {off.map((d) => <button key={d} type="button" aria-pressed="true" onClick={() => setOff(off.filter((x) => x !== d))} aria-label={`Remove ${d}`}>{d} ×</button>)}
              <label className="fd-add">+ Add a day<input type="date" onChange={(e) => { const v = new Date(e.target.value + 'T12:00'); if (!isNaN(v)) setOff([...off, `${MONTHS[v.getMonth()]} ${v.getDate()}`]); }} /></label>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

/* ---------- Cake photos ---------- */
function Gallery({ setToast }) {
  const [added, setAdded] = useState([]);
  const fileRef = React.useRef(null);
  const onFiles = (e) => { const fs = [...e.target.files].filter((f) => f.type.startsWith('image/')); if (!fs.length) return; setAdded([...fs.map((f) => [URL.createObjectURL(f), f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')]), ...added]); setToast(`${fs.length} photo${fs.length > 1 ? 's' : ''} added. Give ${fs.length > 1 ? 'them' : 'it'} a name.`); e.target.value = ''; };
  const [hidden, setHidden] = useState({ 'christmas-fruit-cake': true });
  const [best, setBest] = useState({ 'sugar-flower-garden': true, 'red-rose-cascade': true, 'royal-crown': true });
  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div><h1 className="fd-h1">Cake photos</h1><p className="fd-sub">The designs customers pick from on your site. Star the ones you want up front.</p></div>
        <button type="button" className="fd-btn primary" onClick={() => fileRef.current?.click()}>Add photos</button>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={onFiles} />
      </div>
      <div className="fd-gallery">
        {added.map(([url, n], i) => (
          <figure key={url}>
            <img src={url} alt={n} />
            <figcaption>
              <span style={{ minWidth: 0, flex: 1 }}><input className="fd-qlabel" value={n} aria-label="Photo name" onChange={(e) => setAdded(added.map((x, j) => (j === i ? [x[0], e.target.value] : x)))} /><small>New, on the site</small></span>
              <button type="button" className="fd-linkbtn" onClick={() => setAdded(added.filter((_, j) => j !== i))}>Remove</button>
            </figcaption>
          </figure>
        ))}
        {PHOTOS.map(([k, n]) => (
          <figure key={k} style={{ opacity: hidden[k] ? 0.45 : 1 }}>
            <img src={`/images/${k}.jpg`} alt={n} />
            <button type="button" className="fd-star" aria-pressed={!!best[k]} aria-label={`Feature ${n}`} onClick={() => setBest({ ...best, [k]: !best[k] })}>{best[k] ? '★' : '☆'}</button>
            <figcaption>
              <span><b>{n}</b><small>{hidden[k] ? 'Hidden from site' : best[k] ? 'Featured' : 'On the site'}</small></span>
              <button type="button" className="fd-linkbtn" onClick={() => { setHidden({ ...hidden, [k]: !hidden[k] }); setToast(hidden[k] ? `${n} is back on the site.` : `${n} hidden from the site.`); }}>{hidden[k] ? 'Show' : 'Hide'}</button>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------- Email with customers ----------
   Demo: nothing leaves the browser until MAIL_LIVE is true.
   Live: POST /api/send-order-email (see api/send-order-email.js and README). */
const MAIL_LIVE = false;
const nowLabel = () => { const d = new Date(); return `Dec ${TODAY.d}, ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(' ', '').toLowerCase()}`; };
const deposit = (o) => Math.round((o.total || o.suggest || 0) / 2);
const SIG = "\n\nThank you!\nFrenchy\nFrenchy's Cake Designs, 1333 Remsen Ave, Brooklyn\n(646) 248-1044";
const specs = (o, price) => [
  `- ${o.item}`, o.inside && o.inside !== 'Shop order' && `- Inside: ${o.inside}`,
  `- ${shortDate(o)}${o.time ? ` at ${o.time}` : ''}, ${o.how.startsWith('Delivery') ? o.how.replace('Delivery, ', 'delivery to ') : 'pickup at the shop'}`,
  price && `- Price: ${money(price)}`
].filter(Boolean).join('\n');

const TPL = {
  quote: ['Send quote', (o) => `Your cake quote for ${shortDate(o)}`, (o) => { const p = o.total || o.suggest; return `Hi ${first(o.name)},\n\nThank you for thinking of me for your ${(o.occasion || 'cake').toLowerCase()}! Here is your quote:\n\n${specs(o, p)}\n\nA 50% deposit (${money(p / 2)}) holds your date. You can pay it here: [deposit link]\nThe rest is due at ${o.how.startsWith('Delivery') ? 'delivery' : 'pickup'}.\n\nWant to change anything? Just reply here or text me.${SIG}`; }],
  ask: ['Question on the design', () => 'Quick question about your cake', (o) => `Hi ${first(o.name)},\n\nThank you for your request! Before I ${o.status === 'request' ? 'send your quote' : 'start on your cake'}, one quick question about the design:\n\n\n\nAs soon as I hear back, I'll ${o.status === 'request' ? 'send your quote' : 'get going'}.${SIG}`],
  change: ['Suggest a change', () => 'One small change to your cake', (o) => `Hi ${first(o.name)},\n\nThank you for your request! I want you to love this cake, so one small change:\n\nI can't do  but I can do  instead, and I think it will look even better.\n\nDoes that work for you? Once you say yes I'll ${o.status === 'request' ? 'send your quote' : 'update your order'}.${SIG}`],
  decline: ["Can't take it", () => 'About your cake request', (o) => `Hi ${first(o.name)},\n\nThank you so much for reaching out. I'm fully booked for ${shortDate(o)} and I don't want to rush your cake.\n\nIf your date can move, I would love to make it for you another time.${SIG}`],
  deprem: ['Deposit reminder', (o) => `Holding ${shortDate(o)} for you`, (o) => `Hi ${first(o.name)},\n\nJust checking in on your quote for the ${o.item.split(',')[0].toLowerCase()}. I'm holding ${shortDate(o)} for you, but I can only keep it 2 more days without the deposit (${money(deposit(o))}).\n\nHere is the link again: [deposit link]\n\nAny questions, just reply.${SIG}`],
  booked: ["You're booked", (o) => `You're booked for ${shortDate(o)}`, (o) => `Hi ${first(o.name)},\n\nGot your deposit, thank you! You're officially on my calendar.\n\n${specs(o, o.total)}\n- Deposit paid: ${money(deposit(o))}\n- Left to pay at ${o.how.startsWith('Delivery') ? 'delivery' : 'pickup'}: ${money(o.total - deposit(o))}\n\nI'll message you the day before with the exact time.${SIG}`],
  details: [o0 => (o0.how.startsWith('Delivery') ? 'Delivery details' : 'Pickup details'), (o) => (o.how.startsWith('Delivery') ? `Your cake delivery on ${shortDate(o)}` : `Picking up your cake ${shortDate(o)}`), (o) => (o.how.startsWith('Delivery')
    ? `Hi ${first(o.name)},\n\nI'm delivering your cake on ${shortDate(o)}${o.time ? ` around ${o.time}` : ''} to ${o.how.replace('Delivery, ', '')}. Can you reply with:\n\n- The full address and apartment or venue name\n- A phone number for whoever will be there\n- Where the cake table is\n\nSetup takes about 20 minutes. The rest (${money(o.total - deposit(o))}) can be paid by card or Zelle when I arrive.${SIG}`
    : `Hi ${first(o.name)},\n\nYour cake will be ready ${shortDate(o)}${o.time ? ` at ${o.time}` : ''} at 1333 Remsen Ave, Brooklyn.\n\nPlease bring a flat spot in your car (the floor or trunk is best) and keep the AC on. The rest (${money(o.total - deposit(o))}) can be paid by card or Zelle at pickup.\n\nRunning late? Just text me.${SIG}`)],
  ready: ['Cake is ready', () => 'Your cake is ready!', (o) => `Hi ${first(o.name)},\n\nYour cake is boxed and ready${o.how.startsWith('Delivery') ? '. I\'m heading out with it soon' : `. Come by 1333 Remsen Ave any time ${o.time ? `after ${o.time}` : 'before 5pm'}`}.\n\nLeft to pay: ${money(o.total - deposit(o))}.${SIG}`],
  thanks: ['Thank you and review', () => 'Thank you from Frenchy', (o) => `Hi ${first(o.name)},\n\nThank you for letting me make your cake! I hope everyone loved it.\n\nIf you have a minute, a Google review helps my little shop more than anything: [Google review link]\n\nSee you for the next one!${SIG}`]
};
const TKEYS = { request: ['quote', 'ask', 'change', 'decline'], quoted: ['deprem', 'ask', 'change'], baking: ['details', 'booked', 'ask'], ready: ['ready', 'details'], done: ['thanks', 'ask'] };
const tplLabel = (k, o) => (typeof TPL[k][0] === 'function' ? TPL[k][0](o) : TPL[k][0]);
const SIM_REPLY = (o) => `Hi Frenchy! Thanks for checking. ${o.inside ? `Let's keep the ${o.inside.split(',')[0].toLowerCase()}` : 'Keep it simple'}, and whatever looks best to you is fine. I trust you!\n\n${first(o.name)}`;

const AU = [
  ['quote', 'Email the quote too', 'When you send a quote, they get it by text and by email, with the deposit link.'],
  ['book', 'Booked email when the deposit comes in', 'Moves the order to Paid, baking and sends what is left to pay.'],
  ['dep', 'Deposit reminder after 1 day', "A friendly nudge if there's no deposit yet. Your date hold ends after 3 days."],
  ['day', 'Pickup or delivery details the day before', 'Sent at 9am with the time, address and how to carry the cake.'],
  ['ready', 'Ready email when you mark it ready', 'Lets them know it is boxed, with the balance due.'],
  ['thx', 'Thank you and Google review after pickup', 'A short note the next morning with your review link.']
];

function AutoModal({ auto, setAuto, close: onClose }) {
  const [out, close] = useExit(onClose);
  const n = AU.filter((a) => auto[a[0]]).length;
  return (
    <div className={'fd-overlay center' + (out ? ' out' : '')} onClick={close}>
      <div className="fd-modal" role="dialog" aria-modal="true" aria-label="Automatic messages" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="fd-round sm" aria-label="Close" style={{ float: 'right' }} onClick={close}>×</button>
        <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700, color: '#B32359' }}>Runs for you</p>
        <h2 className="fd-serif" style={{ margin: '4px 0 0', fontSize: 32 }}>Automatic messages</h2>
        <p style={{ margin: '4px 0 10px', fontSize: 14, color: '#2E7D4F', fontWeight: 600 }}>{n} of {AU.length} on</p>
        {AU.map(([k, t, d]) => (
          <div className="fd-row" key={k}>
            <span><b>{t}</b><small>{d}</small></span>
            <button type="button" role="switch" aria-checked={!!auto[k]} aria-label={t} className="fd-switch" onClick={() => setAuto({ ...auto, [k]: !auto[k] })}><span className="track" style={{ background: auto[k] ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: auto[k] ? 19 : 3 }} /></span></button>
          </div>
        ))}
        <p className="fd-note">Every message still shows on the order, so you can always see what went out.</p>
      </div>
    </div>
  );
}

function Composer({ o, k0, onSend, onCancel }) {
  const [k, setK] = useState(k0);
  const [subj, setSubj] = useState(TPL[k0][1](o));
  const [body, setBody] = useState(TPL[k0][2](o));
  const pickK = (x) => { setK(x); setSubj(TPL[x][1](o)); setBody(TPL[x][2](o)); };
  const ref = React.useRef(null);
  useEffect(() => { const b = ref.current; if (!b) return; b.focus(); const i = k === 'ask' ? b.value.indexOf('design:\n\n') + 9 : k === 'change' ? b.value.indexOf("can't do ") + 9 : -1; if (i > 8) b.setSelectionRange(i, i); }, [k]);
  const primary = k === 'quote' && o.status === 'request' ? `Send quote, ${money(o.total || o.suggest)}` : k === 'decline' ? 'Send and close request' : 'Send email';
  return (
    <div className="fd-mc">
      <div className="fd-pchips" role="group" aria-label="Templates">{TKEYS[o.status].map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => pickK(x)}>{tplLabel(x, o)}</button>)}</div>
      <label className="fd-mrow"><span>To</span><input value={o.email} readOnly /></label>
      <label className="fd-mrow"><span>Subject</span><input value={subj} onChange={(e) => setSubj(e.target.value)} /></label>
      <textarea ref={ref} className="fd-in" rows={12} value={body} onChange={(e) => setBody(e.target.value)} aria-label="Message" />
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
        <BusyButton className="fd-btn primary" busyText="Sending" onClick={() => onSend(k, subj, body)}>{primary}</BusyButton>
        <button type="button" className="fd-btn" onClick={onCancel}>Cancel</button>
      </div>
      {!MAIL_LIVE && <p className="fd-note">Demo mode. Emails are saved on the order but not actually sent yet.</p>}
    </div>
  );
}

/* ---------- Order drawer ---------- */
function Drawer({ o, advance, setOpen, go, mail, auto, composeFor, setComposeFor, update, setToast, leaving, flash }) {
  const F = first(o.name);
  const [edit, setEdit] = useState(null);
  useEffect(() => { const k = (e) => { if (e.key === 'Escape' && !document.querySelector('.fd-overlay.center')) setOpen(null); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); });
  const startEdit = () => setEdit({ item: o.item, inside: o.inside, date: `${o.m <= 6 ? 2027 : 2026}-${String(o.m).padStart(2, '0')}-${String(o.d).padStart(2, '0')}`, time: o.time || '', how: o.how, total: o.total || '', note: o.note || '' });
  const saveEdit = () => { const d = new Date(edit.date + 'T12:00'); update(o.id, (x) => ({ item: edit.item, inside: edit.inside, m: d.getMonth() + 1, d: d.getDate(), time: edit.time, how: edit.how, total: Number(edit.total) || 0, note: edit.note, log: [...(x.log || []), ['Order edited', `Dec ${TODAY.d}`]] })); setEdit(null); setToast('Order updated.'); };
  const comp = composeFor && composeFor.id === o.id ? composeFor.k : null;
  const write = (k) => setComposeFor({ id: o.id, k });
  const sched = [
    o.status === 'quoted' && auto.dep && !o.depRem && ['Deposit reminder', 'tomorrow, 9am'],
    ['quoted', 'baking'].includes(o.status) && auto.day && !isPast(o) && ['Pickup or delivery details', `${MONTHS[o.m - 1]} ${o.d - 1 || 1}, 9am`],
    o.status !== 'done' && auto.thx && ['Thank you and Google review', 'after pickup']
  ].filter(Boolean);
  const reviewNote = o.status === 'request' && (o.rv === 'replied' ? <p className="fd-rv hot">{F} replied. Read it below, then send the quote or write back.</p> : o.rv === 'asked' ? <p className="fd-rv">Waiting on {F}'s reply. You can still send the quote any time.</p> : <p className="fd-rv">New request. Check the details, then send a quote or ask {F} a question first.</p>);
  return (
    <div className={'fd-overlay' + (leaving ? ' out' : '')} onClick={() => setOpen(null)}>
      <aside className="fd-drawer" role="dialog" aria-modal="true" aria-label={`Order for ${o.name}`} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="fd-round sm" aria-label="Close" style={{ float: 'right' }} onClick={() => setOpen(null)}>×</button>
        <Dot status={o.status} />
        <h2 className="fd-serif" style={{ margin: '8px 0 0', fontSize: 34, lineHeight: 1.05 }}>{o.name}</h2>
        <p style={{ margin: '6px 0 0', fontSize: 15, color: '#8A4459' }}>{o.occasion ? `${o.occasion}, ` : ''}{shortDate(o)}{o.time ? `, ${o.time}` : ''} · {o.how}</p>
        {o.visits && <p style={{ margin: '2px 0 0', fontSize: 14, color: '#8A4459' }}>{o.visits === 2 ? '2nd' : o.visits === 3 ? '3rd' : `${o.visits}th`} order with you</p>}
        <div className={'fd-big' + (flash === o.id ? ' moved' : '')}>{(o.shop ? ['Ordered', 'Packing', 'Ready', 'Picked up'] : ['Request', 'Quoted', 'Paid, baking', 'Ready', 'Picked up']).map((l, i) => <div key={l} className={i <= (o.shop ? ({ baking: 1, ready: 2, done: 3 })[o.status] || 0 : FLOW.indexOf(o.status)) ? 'on' : ''} style={{ '--c': ST[o.status].color, transitionDelay: `${i * 60}ms` }}><i />{l}</div>)}</div>

        <div className="fd-acts">
          {reviewNote}
          {o.status === 'request' && <><button type="button" className="fd-btn primary" onClick={() => write('quote')}>Send quote</button><button type="button" className="fd-btn" onClick={() => write('ask')}>{o.rv === 'replied' ? 'Reply' : 'Ask a question'}</button><button type="button" className="fd-linkbtn" onClick={() => { setOpen(null); go('requests'); }}>Open in Quote requests</button></>}
          {o.status === 'quoted' && <><button type="button" className="fd-btn primary" onClick={() => advance(o)}>Mark deposit paid</button><button type="button" className="fd-btn" onClick={() => write('deprem')}>Send deposit reminder</button><p className="fd-note" style={{ flexBasis: '100%', margin: 0 }}>{auto.book ? `Moves to Paid, baking by itself when ${F} pays through the link.` : 'Moves this to Paid, baking.'}</p></>}
          {o.status === 'baking' && <><button type="button" className="fd-btn primary" onClick={() => advance(o)}>Mark ready</button><button type="button" className="fd-btn" onClick={() => write('details')}>Send {o.how.startsWith('Delivery') ? 'delivery' : 'pickup'} details</button></>}
          {o.status === 'ready' && <><button type="button" className="fd-btn primary" onClick={() => advance(o)}>{o.how.startsWith('Delivery') ? 'Mark delivered' : 'Mark picked up'}</button>{o.email && <button type="button" className="fd-btn" onClick={() => write('ready')}>Email {F}</button>}</>}
          {o.status === 'done' && (o.declined ? <p className="fd-rv">Declined. {F} got a kind note.</p> : <p className="fd-rv">Picked up. This order is complete.</p>)}
          <a className="fd-btn" href={`sms:${o.phone.replace(/[^\d]/g, '')}`}>Text {F}</a>
        </div>

        {o.img && <img src={o.img} alt={o.item} style={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 14, marginTop: 16 }} />}
        <h3 className="fd-dh" style={{ justifyContent: 'space-between' }}>Order details {!edit && o.status !== 'done' && <button type="button" className="fd-linkbtn" onClick={startEdit}>Edit</button>}</h3>
        {edit ? (
          <div className="fd-form2" style={{ marginTop: 0 }}>
            <label className="span2">Cake<input className="fd-in" value={edit.item} onChange={(e) => setEdit({ ...edit, item: e.target.value })} /></label>
            <label className="span2">Inside<input className="fd-in" value={edit.inside} onChange={(e) => setEdit({ ...edit, inside: e.target.value })} /></label>
            <label>Date<input className="fd-in" type="date" value={edit.date} onChange={(e) => setEdit({ ...edit, date: e.target.value })} /></label>
            <label>Time<input className="fd-in" value={edit.time} placeholder="2pm" onChange={(e) => setEdit({ ...edit, time: e.target.value })} /></label>
            <label className="span2">Pickup or delivery<input className="fd-in" value={edit.how} onChange={(e) => setEdit({ ...edit, how: e.target.value })} /></label>
            <label>Price<input className="fd-in" inputMode="numeric" value={edit.total} onChange={(e) => setEdit({ ...edit, total: e.target.value.replace(/\D/g, '') })} /></label>
            <label className="span2">Notes from the customer<textarea className="fd-in" rows={2} value={edit.note} onChange={(e) => setEdit({ ...edit, note: e.target.value })} /></label>
            <div className="span2" style={{ display: 'flex', gap: 10 }}><button type="button" className="fd-btn primary" onClick={saveEdit}>Save changes</button><button type="button" className="fd-btn" onClick={() => setEdit(null)}>Cancel</button></div>
          </div>
        ) : <div>
          <div className="fd-kv"><span>Cake</span><b>{o.item}</b></div>
          <div className="fd-kv"><span>Inside</span><b>{o.inside}</b></div>
          <div className="fd-kv"><span>{o.total ? 'Total' : 'Budget'}</span><b>{o.total ? money(o.total) : o.budget}</b></div>
          {o.shop && <div className="fd-kv"><span>Payment</span><b>{o.paid || o.balPaid ? 'Paid in full' : `${cents(o.total)} due at pickup`}</b></div>}
          {!o.shop && o.total > 0 && ['baking', 'ready'].includes(o.status) && <div className="fd-kv"><span>Deposit paid</span><b>{money(deposit(o))}, {money(o.total - deposit(o))} due at {o.how.startsWith('Delivery') ? 'delivery' : 'pickup'}</b></div>}
          <div className="fd-kv"><span>Phone</span><b><a href={`tel:${o.phone.replace(/[^\d]/g, '')}`}>{o.phone}</a></b></div>
          <div className="fd-kv"><span>Email</span><b>{o.email ? <a href={`mailto:${o.email}`}>{o.email}</a> : 'Not given'}</b></div>
          <div className="fd-kv"><span>Came in by</span><b>{o.via || 'Site'}</b></div>
        </div>}
        {o.note && !edit && <p className="fd-quote" style={{ marginTop: 14 }}>"{o.note}"</p>}
        <h3 className="fd-dh">Your notes <small style={{ background: 'none', color: '#8A4459', padding: 0 }}>only you see these</small></h3>
        <textarea className="fd-in" rows={2} value={o.mine || ''} placeholder="Board size, who's picking up, what to remember" onChange={(e) => update(o.id, { mine: e.target.value })} />

        <h3 className="fd-dh">Emails with {F} {o.mail?.length > 0 && <small>{o.mail.length}</small>}</h3>
        {o.mail?.length ? (
          <ol className="fd-thr">
            {o.mail.map((m, i) => (
              <li key={m.id} className={m.dir}>
                <details open={i === o.mail.length - 1}>
                  <summary><b>{m.dir === 'in' ? F : m.auto ? 'Sent for you' : 'You'}</b><span>{m.subj}</span><em>{m.at}</em></summary>
                  <p>{m.body}</p>
                </details>
                <span className={'fd-mst ' + m.st.toLowerCase()}>{m.dir === 'in' ? 'Received' : m.st}</span>
              </li>
            ))}
          </ol>
        ) : <p className="fd-note" style={{ marginTop: 0 }}>No emails with {F} yet. Everything you send from here is saved on this order.</p>}
        {comp ? <Composer key={comp} o={composeFor.price ? { ...o, total: composeFor.price } : o} k0={comp} onCancel={() => setComposeFor(null)} onSend={(k, subj, body) => { mail(composeFor.price ? { ...o, total: composeFor.price } : o, k, subj, body); setComposeFor(null); }} />
          : o.email ? <button type="button" className="fd-btn" style={{ marginTop: 4 }} onClick={() => write(TKEYS[o.status][0])}>Write to {F}</button> : <p className="fd-note" style={{ marginTop: 0 }}>No email on file. Text {F} instead.</p>}

        {(o.log?.length > 0 || sched.length > 0) && (
          <>
            <h3 className="fd-dh">Automatic updates</h3>
            <ul className="fd-log">
              {(o.log || []).map((x, i) => <li key={i}><i className="ok" /><span>{x[0]}</span><em>{x[1]}</em></li>)}
              {sched.map(([t, w]) => <li key={t} className="sch"><i /><span>{t}</span><em>{w}</em></li>)}
            </ul>
          </>
        )}
      </aside>
    </div>
  );
}

/* ---------- Holiday menu (Christmas preorders) ---------- */
const HOLIDAY_START = {
  open: true, cutoff: 'Fri, Dec 18',
  items: [
    { n: 'Christmas Fruit Cake', p: 42, cap: 40, on: true, img: 'christmas-fruit-cake' },
    { n: 'Sweet Potato Pie', p: 31.5, cap: 30, on: true, img: 'sweet-potato-pie' },
    { n: 'Peach Pie', p: 31.5, cap: 20, on: true, img: 'peach-pie' },
    { n: 'Coconut Sweetbread', p: 26.5, cap: 25, on: true, img: 'coconut-sweetbread' },
    { n: 'Tasting Box', p: 65, cap: 15, on: true, img: 'tasting-box' },
    { n: 'Rum Cake', p: 38, cap: 20, on: false, img: null }
  ],
  days: [['12-22', 'Tue, Dec 22', true], ['12-23', 'Wed, Dec 23', true], ['12-24', 'Thu, Dec 24 (until 2pm)', true]],
  orders: [
    { id: 'h1', name: 'Renee Walters', phone: '(718) 555-0155', day: '12-23', items: { 'Christmas Fruit Cake': 2, 'Sweet Potato Pie': 1 }, paid: true, picked: false },
    { id: 'h2', name: 'Paulette Grant', phone: '(347) 555-0131', day: '12-24', items: { 'Christmas Fruit Cake': 3 }, paid: true, picked: false },
    { id: 'h3', name: 'Marcus Bell', phone: '(646) 555-0150', day: '12-22', items: { 'Peach Pie': 1, 'Sweet Potato Pie': 1 }, paid: false, picked: false },
    { id: 'h4', name: 'Grace Adeyemi', phone: '(347) 555-0110', day: '12-23', items: { 'Coconut Sweetbread': 2, 'Christmas Fruit Cake': 1 }, paid: true, picked: false },
    { id: 'h5', name: 'Desmond Clarke', phone: '(718) 555-0102', day: '12-24', items: { 'Christmas Fruit Cake': 4, 'Coconut Sweetbread': 2 }, paid: false, picked: false },
    { id: 'h6', name: 'Sumbo Okafor', phone: '(347) 555-0141', day: '12-23', items: { 'Sweet Potato Pie': 2 }, paid: true, picked: false },
    { id: 'h7', name: 'Hudson & Pine', phone: '(212) 555-0107', day: '12-22', items: { 'Tasting Box': 3 }, paid: true, picked: false },
    { id: 'h8', name: 'Carol Williams', phone: '(917) 555-0109', day: '12-24', items: { 'Christmas Fruit Cake': 1, 'Peach Pie': 1 }, paid: false, picked: false },
    { id: 'h9', name: 'Olivia Chen', phone: '(917) 555-0148', day: '12-23', items: { 'Tasting Box': 1 }, paid: true, picked: false },
    { id: 'h10', name: 'Pastor Edwards', phone: '(718) 555-0166', day: '12-22', items: { 'Christmas Fruit Cake': 6 }, paid: true, picked: false }
  ]
};
const hTotal = (h, o) => Object.entries(o.items).reduce((a, [n, q]) => a + q * ((h.items.find((i) => i.n === n) || { p: 0 }).p), 0);
const hSold = (h, n) => h.orders.reduce((a, o) => a + (o.items[n] || 0), 0);
const cents = (n) => '$' + (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

function Holiday({ holiday: h, setHoliday, setToast }) {
  const [view, setView] = useState('all');
  const [adding, setAdding] = useState(false);
  const [nw, setNw] = useState({ name: '', phone: '', day: '12-23', items: {} });
  const set = (patch) => setHoliday({ ...h, ...patch });
  const setO = (id, patch) => set({ orders: h.orders.map((o) => (o.id === id ? { ...o, ...patch } : o)) });
  const revenue = h.orders.reduce((a, o) => a + hTotal(h, o), 0);
  const unpaid = h.orders.filter((o) => !o.paid);
  const pieces = h.orders.reduce((a, o) => a + Object.values(o.items).reduce((x, y) => x + y, 0), 0);
  const rows = h.orders.filter((o) => (view === 'all' ? true : view === 'unpaid' ? !o.paid : o.day === view));
  const dayName = (k) => (h.days.find((d) => d[0] === k) || [0, k])[1];
  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div>
          <h1 className="fd-h1">Holiday menu</h1>
          <p className="fd-sub">Christmas preorders for fruit cakes, pies and sweetbread. Pickup Dec 22 to 24 at the shop. Orders close {h.cutoff}.</p>
        </div>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <button type="button" role="switch" aria-checked={h.open} className="fd-switch" onClick={() => { set({ open: !h.open }); setToast(h.open ? 'Holiday preorders closed on the site.' : 'Holiday preorders open again.'); }}>
            <span className="track" style={{ background: h.open ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: h.open ? 19 : 3 }} /></span><span>{h.open ? 'Taking preorders' : 'Preorders closed'}</span>
          </button>
          <button type="button" className="fd-btn" onClick={() => { navigator.clipboard?.writeText(window.location.origin + '/#holiday'); setToast('Holiday menu link copied.'); }}>Copy menu link</button>
          <button type="button" className="fd-btn primary" onClick={() => setAdding(!adding)}>Add preorder</button>
        </div>
      </div>

      <div className="fd-tiles">
        {[['#B32359', 'Preorders', h.orders.length, `${pieces} pieces`], ['#2E7D4F', 'Sales', cents(revenue), 'Counted in Financials'], ['#B7791F', 'Unpaid', unpaid.length, cents(unpaid.reduce((a, o) => a + hTotal(h, o), 0)) + ' to collect'], ['#1D6E7A', 'Picked up', h.orders.filter((o) => o.picked).length, `of ${h.orders.length}`]].map(([c, a, b, sm]) => (
          <div className="fd-tile" key={a}><span className="fd-dot" style={{ color: '#4A1F2E' }}><i style={{ background: c }} />{a}</span><span className="fd-serif" style={{ fontSize: 32, lineHeight: 1.2 }}>{b}</span><small>{sm}</small></div>
        ))}
      </div>

      {adding && (
        <section className="fd-box" style={{ marginTop: 16 }}>
          <h2 className="fd-serif fd-h2">New preorder <small>Phone, text or walk-in</small></h2>
          <div className="fd-form2">
            <label>Name<input className="fd-in" value={nw.name} onChange={(e) => setNw({ ...nw, name: e.target.value })} /></label>
            <label>Phone<input className="fd-in" value={nw.phone} onChange={(e) => setNw({ ...nw, phone: e.target.value })} /></label>
            <label>Pickup day<select className="fd-in" value={nw.day} onChange={(e) => setNw({ ...nw, day: e.target.value })}>{h.days.filter((d) => d[2]).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
          </div>
          <div className="fd-qty">
            {h.items.filter((i) => i.on).map((i) => (
              <div key={i.n}><span>{i.n} <small>{cents(i.p)}</small></span>
                <span className="fd-pm"><button type="button" aria-label={`Less ${i.n}`} onClick={() => setNw({ ...nw, items: { ...nw.items, [i.n]: Math.max(0, (nw.items[i.n] || 0) - 1) } })}>−</button><b style={{ minWidth: 26, textAlign: 'center', fontSize: 14, alignSelf: 'center' }}>{nw.items[i.n] || 0}</b><button type="button" aria-label={`More ${i.n}`} onClick={() => setNw({ ...nw, items: { ...nw.items, [i.n]: (nw.items[i.n] || 0) + 1 } })}>+</button></span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="fd-btn primary" onClick={() => {
              const items = Object.fromEntries(Object.entries(nw.items).filter(([, q]) => q > 0));
              if (!nw.name.trim() || !Object.keys(items).length) { setToast('Add a name and at least one item.'); return; }
              set({ orders: [{ id: 'h' + Date.now(), name: nw.name.trim(), phone: nw.phone, day: nw.day, items, paid: false, picked: false }, ...h.orders] });
              setNw({ name: '', phone: '', day: nw.day, items: {} }); setAdding(false); setToast('Preorder added. Payment link texted.');
            }}>Add, {cents(hTotal(h, { items: nw.items }))}</button>
            <button type="button" className="fd-btn" onClick={() => setAdding(false)}>Cancel</button>
          </div>
        </section>
      )}

      <div className="fd-split" style={{ marginTop: 16, alignItems: 'start' }}>
        <section className="fd-box">
          <h2 className="fd-serif fd-h2">On the menu <small>Price and how many you'll make</small></h2>
          {h.items.map((i, k) => {
            const sold = hSold(h, i.n);
            return (
              <div className="fd-row" key={i.n} style={{ opacity: i.on ? 1 : 0.5 }}>
                <span style={{ display: 'flex', gap: 12, alignItems: 'center', minWidth: 0, flex: 1 }}>
                  {i.img ? <img src={`/images/${i.img}.jpg`} alt="" style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover', flex: 'none' }} /> : <span className="fd-av" style={{ width: 44, height: 44, borderRadius: 10 }}>{initials(i.n)}</span>}
                  <span style={{ flex: 1, minWidth: 0 }}><b>{i.n}</b>
                    <span className="fd-meter" style={{ marginTop: 6 }}><i style={{ width: `${Math.min(100, (sold / i.cap) * 100)}%`, background: sold >= i.cap ? '#B32359' : '#2E7D4F' }} /></span>
                    <small>{sold} of {i.cap} sold{sold >= i.cap ? ', sold out' : ''}</small></span>
                </span>
                <span style={{ display: 'flex', gap: 8, alignItems: 'center', flex: 'none' }}>
                  <label className="fd-mini">$<input value={i.p} aria-label={`Price for ${i.n}`} onChange={(e) => set({ items: h.items.map((x, j) => (j === k ? { ...x, p: Number(e.target.value.replace(/[^\d.]/g, '')) || 0 } : x)) })} /></label>
                  <label className="fd-mini">make<input value={i.cap} style={{ width: 30 }} aria-label={`How many ${i.n}`} onChange={(e) => set({ items: h.items.map((x, j) => (j === k ? { ...x, cap: Number(e.target.value.replace(/\D/g, '')) || 0 } : x)) })} /></label>
                  <button type="button" role="switch" aria-checked={i.on} aria-label={`Sell ${i.n}`} className="fd-switch" onClick={() => set({ items: h.items.map((x, j) => (j === k ? { ...x, on: !x.on } : x)) })}><span className="track" style={{ background: i.on ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: i.on ? 19 : 3 }} /></span></button>
                </span>
              </div>
            );
          })}
        </section>
        <section className="fd-box">
          <h2 className="fd-serif fd-h2">Pickup days</h2>
          {h.days.map(([k, l, on], j) => {
            const list = h.orders.filter((o) => o.day === k);
            return (
              <div className="fd-row" key={k}>
                <span><b>{l}</b><small>{list.length} orders, {list.reduce((a, o) => a + Object.values(o.items).reduce((x, y) => x + y, 0), 0)} pieces</small></span>
                <button type="button" role="switch" aria-checked={on} aria-label={`Offer ${l}`} className="fd-switch" onClick={() => set({ days: h.days.map((d, i) => (i === j ? [d[0], d[1], !d[2]] : d)) })}><span className="track" style={{ background: on ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: on ? 19 : 3 }} /></span></button>
              </div>
            );
          })}
          <h3 className="fd-ed-h">Orders close</h3>
          <div className="fd-seg">{['Wed, Dec 16', 'Fri, Dec 18', 'Sat, Dec 19'].map((d) => <button key={d} type="button" aria-pressed={h.cutoff === d} onClick={() => set({ cutoff: d })}>{d.split(', ')[1]}</button>)}</div>
          <button type="button" className="fd-btn" style={{ marginTop: 16, width: '100%' }} onClick={() => setToast(`Bake list for ${h.days.map((d) => d[1].split(' (')[0]).join(', ')} sent to your email.`)}>Email me the bake list</button>
        </section>
      </div>

      <div className="fd-head" style={{ marginTop: 32 }}>
        <h2 className="fd-serif" style={{ margin: 0, fontSize: 28 }}>Preorders</h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          {unpaid.length > 0 && <button type="button" className="fd-btn gold" onClick={() => setToast(`Payment reminder texted to ${unpaid.length} people.`)}>Remind {unpaid.length} unpaid</button>}
        </div>
      </div>
      <div className="fd-subtabs">
        {[['all', 'All'], ['unpaid', 'Unpaid'], ...h.days.map((d) => [d[0], d[1].split(' (')[0]])].map(([k, l]) => <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}>{l} <span>{k === 'all' ? h.orders.length : k === 'unpaid' ? unpaid.length : h.orders.filter((o) => o.day === k).length}</span></button>)}
      </div>
      <div className="fd-tablewrap">
        <table className="fd-table">
          <thead><tr><th>Customer</th><th>Pickup</th><th>Items</th><th className="r">Total</th><th>Paid</th><th>Picked up</th></tr></thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id} style={{ cursor: 'default', opacity: o.picked ? 0.55 : 1 }}>
                <td><b>{o.name}</b><br /><span className="muted">{o.phone}</span></td>
                <td>{dayName(o.day).split(' (')[0]}</td>
                <td style={{ whiteSpace: 'normal', minWidth: 220 }}>{Object.entries(o.items).map(([n, q]) => `${q} ${n}`).join(', ')}</td>
                <td className="r">{cents(hTotal(h, o))}</td>
                <td>{o.paid ? <span className="fd-dot" style={{ color: '#2E7D4F' }}><i style={{ background: '#2E7D4F' }} />Paid</span> : <button type="button" className="fd-btn sm gold" onClick={() => { setO(o.id, { paid: true }); setToast(`${first(o.name)} marked paid.`); }}>Mark paid</button>}</td>
                <td><button type="button" role="switch" aria-checked={o.picked} aria-label={`${o.name} picked up`} className="fd-switch" onClick={() => setO(o.id, { picked: !o.picked })}><span className="track" style={{ background: o.picked ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: o.picked ? 19 : 3 }} /></span></button></td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><td colSpan={6}><b>{rows.length} preorders, {cents(rows.reduce((a, o) => a + hTotal(h, o), 0))}</b> <span className="muted">{rows.filter((o) => !o.paid).length} unpaid</span></td></tr></tfoot>
        </table>
      </div>
    </div>
  );
}

/* ---------- New order (came in by text, DM, call or walk-in) ---------- */
function NewOrder({ close: onClose, add }) {
  const [out, close] = useExit(onClose);
  const [f, setF] = useState({ name: '', phone: '', email: '', via: 'Text', item: '', inside: '', date: '2026-12-19', time: '', how: 'Pickup', area: '', total: '', status: 'quoted', note: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = () => {
    if (!f.name.trim() || !f.item.trim() || !f.date) return;
    const d = new Date(f.date + 'T12:00');
    add({ name: f.name.trim(), phone: f.phone || 'No phone yet', email: f.email || '', via: f.via, item: f.item.trim(), inside: f.inside || 'Not picked yet', m: d.getMonth() + 1, d: d.getDate(), time: f.time, how: f.how === 'Pickup' ? 'Pickup' : `Delivery, ${f.area || 'address to confirm'}`, total: Number(f.total) || 0, suggest: 200, budget: 'Not given', status: Number(f.total) ? f.status : 'request', occasion: '', received: 'Just now', note: f.note, rv: 'ok' });
  };
  const ok = f.name.trim() && f.item.trim() && f.date;
  return (
    <div className={'fd-overlay center' + (out ? ' out' : '')} onClick={close}>
      <div className="fd-modal wide" role="dialog" aria-modal="true" aria-label="New order" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="fd-round sm" aria-label="Close" style={{ float: 'right' }} onClick={close}>×</button>
        <h2 className="fd-serif" style={{ margin: 0, fontSize: 32 }}>New order</h2>
        <p className="fd-note" style={{ marginTop: 4 }}>For orders that came in by text, Instagram, a call or at the shop. Leave the price blank to quote it later.</p>
        <div className="fd-form2">
          <label>Name *<input className="fd-in" value={f.name} onChange={set('name')} autoFocus /></label>
          <label>Phone<input className="fd-in" value={f.phone} onChange={set('phone')} inputMode="tel" /></label>
          <label>Email<input className="fd-in" value={f.email} onChange={set('email')} type="email" /></label>
          <label>Came in by<select className="fd-in" value={f.via} onChange={set('via')}>{VIA.filter((v) => v !== 'Site').map((v) => <option key={v}>{v}</option>)}</select></label>
          <label className="span2">Cake *<input className="fd-in" value={f.item} onChange={set('item')} placeholder="Two tier birthday, 40 servings" /></label>
          <label>Cake and filling<input className="fd-in" value={f.inside} onChange={set('inside')} placeholder="Red velvet, cream cheese" /></label>
          <label>Date *<input className="fd-in" type="date" value={f.date} onChange={set('date')} /></label>
          <label>Time<input className="fd-in" value={f.time} onChange={set('time')} placeholder="2pm" /></label>
          <label>Pickup or delivery<select className="fd-in" value={f.how} onChange={set('how')}><option>Pickup</option><option>Delivery</option></select></label>
          {f.how === 'Delivery' && <label>Neighborhood and ZIP<input className="fd-in" value={f.area} onChange={set('area')} placeholder="Canarsie 11236" /></label>}
          <label>Price<input className="fd-in" value={f.total} onChange={(e) => setF({ ...f, total: e.target.value.replace(/\D/g, '') })} inputMode="numeric" placeholder="$" /></label>
          {Number(f.total) > 0 && <label>Deposit<select className="fd-in" value={f.status} onChange={set('status')}><option value="quoted">Not paid yet</option><option value="baking">Deposit paid</option></select></label>}
          <label className="span2">Notes<textarea className="fd-in" rows={2} value={f.note} onChange={set('note')} placeholder="Colors, theme, photo they sent" /></label>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button type="button" className="fd-btn primary" disabled={!ok} style={{ opacity: ok ? 1 : 0.5 }} onClick={save}>Add order</button>
          <button type="button" className="fd-btn" onClick={close}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export { money, cents, first, initials, ST, FLOW, shortDate, MONTHS, DOW, TODAY, isPast, sortKey, deposit, mdLabel, addDays, sameDay };
