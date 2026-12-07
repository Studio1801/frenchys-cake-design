import React, { useEffect, useMemo, useState } from 'react';
import { OrderForm, Website } from './FormSite.jsx';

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
  { id: 22, name: 'Marcus Bell', item: 'Graduation cake, 30 servings', inside: 'Chocolate, salted caramel', m: 12, d: 2, time: '12pm', total: 230, status: 'done', how: 'Pickup', phone: '(646) 555-0150', email: 'marcus.bell@gmail.com', note: '' }
];

const SEED_MAIL = {
  101: { rv: 'replied', mail: [
    { id: 'm1', dir: 'out', subj: 'Quick question about your cake', at: 'Dec 6, 4:12pm', st: 'Replied', body: "Hi Maria,\n\nThank you for your request! Before I send your quote, one quick question about the design:\n\nDo you want the 16 topper in gold glitter or plain shiny gold?\n\nAs soon as I hear back, I'll send your quote.\n\nThank you!\nFrenchy" },
    { id: 'm2', dir: 'in', subj: 'Re: Quick question about your cake', at: 'Dec 7, 10:41am', st: 'New', body: 'Hi Frenchy! Gold glitter please, and the pink like the peonies in your photo. She is going to love it. Thank you!!\n\nMaria' }] },
  4: { mail: [{ id: 'm3', dir: 'out', subj: 'Your cake quote for Fri, Dec 11', at: 'Dec 5, 2:30pm', st: 'Opened', body: "Hi Renee,\n\nThank you for thinking of me! Here is your quote:\n\n- Christmas fruit cake x6\n- Fri, Dec 11 at 12pm, pickup at the shop\n- Price: $210\n\nA 50% deposit ($105) holds your date. You can pay it here: [deposit link]\n\nThank you!\nFrenchy" }], log: [['Quote sent by text and email', 'Dec 5'], ['Deposit reminder', 'Dec 6']], depRem: true },
  1: { mail: [{ id: 'm4', dir: 'out', auto: true, subj: "You're booked for Mon, Dec 7", at: 'Nov 30, 6:02pm', st: 'Delivered', body: "Hi Sumbo,\n\nGot your deposit, thank you! You're officially on my calendar.\n\n- Red velvet birthday, 20 servings\n- Deposit paid: $90\n- Left to pay at pickup: $90\n\nThank you!\nFrenchy" }, { id: 'm5', dir: 'out', auto: true, subj: 'Picking up your cake Mon, Dec 7', at: 'Dec 6, 9:00am', st: 'Opened', body: 'Hi Sumbo,\n\nYour cake will be ready Mon, Dec 7 at 2pm at 1333 Remsen Ave, Brooklyn.\n\nThank you!\nFrenchy' }], log: [['Deposit paid through the link', 'Nov 30'], ['Booked email sent', 'Nov 30'], ['Pickup details sent', 'Dec 6']] },
  2: { log: [['Deposit paid through the link', 'Dec 1'], ['Booked email sent', 'Dec 1']] },
  20: { mail: [{ id: 'm6', dir: 'out', auto: true, subj: 'Thank you from Frenchy', at: 'Dec 6, 9:00am', st: 'Opened', body: 'Hi Grace,\n\nThank you for letting me make your cake! If you have a minute, a Google review helps my little shop more than anything: [Google review link]\n\nThank you!\nFrenchy' }], log: [['Delivered and set up', 'Dec 5'], ['Thank you and review note sent', 'Dec 6']] }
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

const TABS = [
  ['week', 'This week'], ['requests', 'Quote requests'], ['calendar', 'Calendar'], ['orders', 'All orders'],
  ['form', 'Order form'], ['site', 'Website'], ['customers', 'Customers'], ['money', 'Financials']
];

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
const isPast = (o) => sortKey(o) < sortKey(TODAY);

function useHashTab() {
  const read = () => { const h = window.location.hash.slice(1); if (h === 'menu' || h === 'gallery') return 'site'; return TABS.some((t) => t[0] === h) ? h : 'week'; };
  const [tab, setTab] = useState(read);
  useEffect(() => { const f = () => setTab(read()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  const go = (t) => { window.location.hash = t; setTab(t); window.scrollTo({ top: 0 }); };
  return [tab, go];
}

function Bars({ status }) {
  const n = ST[status].step, c = status === 'done' ? '#CDBFC5' : ST[status].color;
  return (<div className="fd-bars" aria-hidden="true">{[1, 2, 3, 4].map((i) => <i key={i} style={{ background: i <= n ? c : undefined }} />)}</div>);
}
function Dot({ status }) {
  return <span className="fd-dot" style={{ color: ST[status].color }}><i style={{ background: ST[status].color }} />{ST[status].label}</span>;
}
function Ring({ pct, size = 120, stroke = 12, color = '#B32359', track = '#F6D6DF', children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} style={{ transition: 'stroke-dasharray .5s ease' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>{children}</div>
    </div>
  );
}

export default function Dashboard() {
  const [tab, go] = useHashTab();
  const seed = () => START_ORDERS.map((o) => ({ ...o, mail: [], log: [], ...(SEED_MAIL[o.id] || {}) }));
  const [orders, setOrders] = useState(seed);
  const [auto, setAuto] = useState({ quote: true, book: true, dep: true, day: true, ready: false, thx: true });
  const [showAuto, setShowAuto] = useState(false);
  const [composeFor, setComposeFor] = useState(null);
  const [open, setOpen] = useState(null);
  const [toast, setToast] = useState('');
  const [taking, setTaking] = useState(true);
  const [paused, setPaused] = useState({ Mango: true, 'Eggnog mousse': true });

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t); }, [toast]);
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') { setOpen(null); setShowAuto(false); } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);

  const update = (id, patch) => setOrders((all) => all.map((o) => (o.id === id ? { ...o, ...(typeof patch === 'function' ? patch(o) : patch) } : o)));
  const addMail = (id, m, extra = {}) => update(id, (o) => ({ mail: [...(o.mail || []), { id: 'm' + Date.now() + Math.random(), at: nowLabel(), dir: 'out', st: 'Delivered', ...m }], ...(typeof extra === 'function' ? extra(o) : extra) }));
  const logIt = (o, t) => ({ log: [...(o.log || []), [t, `Dec ${TODAY.d}`]] });
  const post = async (o, subj, body) => {
    if (!MAIL_LIVE) return true;
    try { const r = await fetch('/api/send-order-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId: o.id, to: o.email, subject: subj, text: body }) }); if (!r.ok) setToast((await r.json()).error || 'Email did not send.'); return r.ok; } catch (e) { return false; }
  };
  const mail = async (o, k, subj, body) => {
    if (!body.trim()) { setToast('Write a message first.'); return; }
    const ok = await post(o, subj, body);
    const m = { k, subj: subj.trim() || TPL[k][1](o), body: body.trim(), st: ok ? 'Delivered' : 'Failed' };
    const F = first(o.name);
    if (k === 'quote' && o.status === 'request') { addMail(o.id, m, (x) => ({ status: 'quoted', total: x.total || x.suggest, rv: 'ok', ...logIt(x, 'Quote sent by text and email') })); setToast(`Quote sent to ${F}. Waiting on the deposit.`); return; }
    if (k === 'decline') { addMail(o.id, m, (x) => ({ status: 'done', declined: true, ...logIt(x, 'Request declined') })); setToast(`${F} got a kind note. Request closed.`); return; }
    if ((k === 'ask' || k === 'change') && o.status === 'request') {
      addMail(o.id, m, { rv: 'asked' }); setToast(`Sent to ${o.email}. You'll see the reply here.`);
      setTimeout(() => update(o.id, (x) => (x.rv !== 'asked' ? {} : { rv: 'replied', mail: [...x.mail.map((y, i) => (i === x.mail.length - 1 ? { ...y, st: 'Replied' } : y)), { id: 'r' + Date.now(), dir: 'in', subj: 'Re: ' + m.subj, at: nowLabel(), st: 'New', body: SIM_REPLY(x) }] })), 6000);
      setTimeout(() => setToast(`${F} replied. Open the order to read it.`), 6050);
      return;
    }
    addMail(o.id, m, (x) => (k === 'deprem' ? { depRem: true, ...logIt(x, 'Deposit reminder sent') } : {})); setToast(`Email sent to ${o.email}.`);
  };
  const advance = (o) => {
    const nx = FLOW[FLOW.indexOf(o.status) + 1], F = first(o.name);
    if (nx === 'baking') { update(o.id, (x) => logIt(x, 'Deposit paid')); if (auto.book) { addMail(o.id, { auto: true, subj: TPL.booked[1](o), body: TPL.booked[2](o) }, (x) => logIt(x, 'Booked email sent')); } }
    if (nx === 'ready' && auto.ready) addMail(o.id, { auto: true, subj: TPL.ready[1](o), body: TPL.ready[2](o) }, (x) => logIt(x, 'Ready email sent'));
    if (nx === 'done') update(o.id, (x) => logIt(x, o.how.startsWith('Delivery') ? 'Delivered' : 'Picked up'));
    update(o.id, { status: nx });
    setToast(nx === 'baking' ? `${F} is booked.${auto.book ? ' Booked email sent.' : ''}` : nx === 'ready' ? `${F}'s cake is ready.${auto.ready ? ' Email sent.' : ''}` : `${F}: ${ST[nx].label.toLowerCase()}.${auto.thx ? ' Thank you note goes out tomorrow.' : ''}`);
  };
  const soon = () => setToast('That part is next on the build list.');
  const requests = orders.filter((o) => o.status === 'request');
  const current = open ? orders.find((o) => o.id === open) : null;
  const ctx = { orders, update, advance, setOpen, setToast, soon, go, paused, setPaused, mail, auto, setShowAuto, composeFor, setComposeFor };

  return (
    <div className="fd">
      <header className="fd-band">
        <div className="fd-wrap">
          <div className="fd-top">
            <div className="fd-brand">
              <span className="fd-logo" aria-hidden="true">F</span>
              <div>
                <p className="fd-serif" style={{ margin: 0, fontSize: 22, lineHeight: 1.1 }}>Frenchy's Cake Designs</p>
                <p style={{ margin: '3px 0 0', fontSize: 13.5, color: '#8A4459' }}>Order book for Frenchy</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <button type="button" role="switch" aria-checked={taking} onClick={() => { setTaking(!taking); setToast(taking ? 'Custom orders paused on the site.' : 'Taking custom orders again.'); }} className="fd-switch">
                <span className="track" style={{ background: taking ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: taking ? 19 : 3 }} /></span>
                <span>{taking ? 'Taking orders' : 'Orders paused'}</span>
              </button>
              <a href="/" className="fd-link">View site</a>
            </div>
          </div>
          <nav className="fd-tabs" aria-label="Sections">
            {TABS.map(([k, label]) => (
              <button key={k} type="button" className="fd-tab" aria-current={tab === k ? 'page' : undefined} onClick={() => go(k)}>
                {label}{k === 'requests' && requests.length > 0 && <span className="fd-badge">{requests.length}</span>}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="fd-wrap fd-main" key={tab}>
        {tab === 'week' && <Week {...ctx} />}
        {tab === 'requests' && <Requests {...ctx} />}
        {tab === 'calendar' && <Calendar {...ctx} />}
        {tab === 'orders' && <AllOrders {...ctx} />}
        {tab === 'customers' && <Customers {...ctx} />}
        {tab === 'money' && <Money {...ctx} />}
        {tab === 'form' && <OrderForm cakes={CAKES} fills={FILLS} {...ctx} />}
        {tab === 'site' && <SiteTab {...ctx} />}
        <footer className="fd-foot">
          <span>Sample orders for this demo, not real customers. Real requests would come straight from your quote form.</span>
          <button type="button" className="fd-linkbtn" onClick={() => { setOrders(seed()); setToast('Demo reset.'); }}>Reset demo</button>
        </footer>
      </main>

      {current && <Drawer o={current} {...ctx} />}
      {showAuto && <AutoModal auto={auto} setAuto={setAuto} close={() => setShowAuto(false)} />}
      {toast && <div className="fd-toast" role="status">{toast}</div>}
    </div>
  );
}

/* ---------- This week ---------- */
function Week({ orders, advance, setOpen, update, setToast, go, soon, setShowAuto, setComposeFor }) {
  const [filter, setFilter] = useState(null);
  const [cap, setCap] = useState({ 7: 2, 8: 3, 9: 3, 10: 3, 11: 3, 12: 4 });
  const week = orders.filter(isWeek);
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
          <h1 className="fd-h1">This week, Dec 7</h1>
          <p className="fd-sub">{due.length} cakes to hand over Dec 7 to Dec 12. Pickups 10am to 5pm at 1333 Remsen Ave.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button type="button" className="fd-round" aria-label="Last week" onClick={soon}>‹</button>
          <button type="button" className="fd-round" aria-label="Next week" onClick={soon}>›</button>
          <button type="button" className="fd-btn" onClick={() => setShowAuto(true)}>Automatic messages</button>
        </div>
      </div>

      <div className="fd-steps">
        {steps.map(({ k, n }) => (
          <button key={k} type="button" className="fd-step" aria-pressed={filter === k} onClick={() => setFilter(filter === k ? null : k)}>
            <span className="fd-serif n" style={{ color: n ? ST[k].color : '#C9AEB8' }}>{n}</span>
            <b>{ST[k].label}</b>
            <span>{ST[k].hint}</span>
          </button>
        ))}
      </div>
      <p className="fd-note">Every order moves left to right. Tap a step to see only those orders.</p>

      <div className="fd-board">
        <div className="fd-days">
          {WEEK.map((d) => {
            const list = week.filter((o) => o.d === d).sort((a, b) => (a.time > b.time ? 1 : -1));
            const date = new Date(2026, 11, d), max = cap[d], done = list.length;
            return (
              <section key={d} className={'fd-day' + (d === TODAY.d ? ' today' : '')}>
                <h2 className="fd-serif" style={{ margin: 0, fontSize: 24 }}>{d === TODAY.d ? 'Today' : DOW[date.getDay()]}</h2>
                <p style={{ margin: '2px 0 0', fontSize: 13, color: '#8A4459' }}>Dec {d}</p>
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
                  <button key={o.id} type="button" className={'fd-card' + (o.status === 'quoted' ? ' attn' : '')} style={{ opacity: filter && filter !== o.status ? 0.3 : 1 }} onClick={() => setOpen(o.id)}>
                    <span className="fd-card-top"><span className="fd-serif" style={{ fontSize: 19 }}>{o.time || 'Time not set'}</span><b className="fd-serif" style={{ fontSize: 19, fontWeight: 400 }}>{money(o.total)}</b></span>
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
                    <button type="button" className="fd-btn primary" onClick={() => { const v = Number(p || o.suggest); const x = { ...o, total: v }; mail(x, 'quote', TPL.quote[1](x), TPL.quote[2](x)); update(o.id, { total: v }); setSent({ ...sent, [o.id]: v }); }}>Send quote</button>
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
function Calendar({ orders, setOpen, soon }) {
  const offset = new Date(2026, 11, 1).getDay();
  const cells = Array.from({ length: 35 }, (_, i) => i - offset + 1);
  const dec = orders.filter((o) => o.m === 12 && !o.declined);
  const total = dec.filter((o) => o.status !== 'request').reduce((a, o) => a + o.total, 0);
  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div>
          <h1 className="fd-h1">December</h1>
          <p className="fd-sub">{dec.length} cakes this month, {money(total)} booked. Sundays closed. Dec 25 off.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" className="fd-round" aria-label="November" onClick={soon}>‹</button>
          <button type="button" className="fd-round" aria-label="January" onClick={soon}>›</button>
        </div>
      </div>
      <div className="fd-legend">{['request', 'quoted', 'baking', 'ready', 'done'].map((k) => <Dot key={k} status={k} />)}</div>
      <div className="fd-cal">
        {DOW.map((d) => <div key={d} className="fd-cal-h">{d.slice(0, 3)}</div>)}
        {cells.map((d, i) => {
          const valid = d >= 1 && d <= 31, sun = i % 7 === 0, off = d === 25;
          const list = valid ? dec.filter((o) => o.d === d) : [];
          return (
            <div key={i} className={'fd-cal-c' + (!valid ? ' out' : '') + (valid && (sun || off) ? ' closed' : '') + (d === TODAY.d ? ' today' : '')}>
              {valid && <span className="num">{d}</span>}
              {valid && (sun || off) && <span className="fd-closed">{off ? 'Day off' : 'Closed'}</span>}
              {list.map((o) => (
                <button key={o.id} type="button" className="fd-chip" style={{ '--c': ST[o.status].color }} onClick={() => setOpen(o.id)}>{first(o.name)}{o.time ? ` ${o.time}` : ''}</button>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- All orders ---------- */
function AllOrders({ orders, setOpen }) {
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
        </div>
      </div>
      <div className="fd-subtabs">
        {Object.keys(groups).map((k) => <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}>{names[k]} <span>{groups[k].length}</span></button>)}
      </div>
      <div className="fd-tablewrap">
        <table className="fd-table">
          <thead><tr><th className="n">#</th>{th('date', 'Date')}<th>Time</th>{th('name', 'Customer')}{th('status', 'Status')}{th('total', 'Total', 'r')}<th>Phone</th><th>Item</th><th>Inside</th><th>Getting it home</th></tr></thead>
          <tbody>
            {rows.map((o, i) => (
              <tr key={o.id} onClick={() => setOpen(o.id)}>
                <td className="n">{i + 1}</td><td>{shortDate(o)}</td><td className={o.time ? '' : 'muted'}>{o.time || 'Not set'}</td>
                <td><b>{o.name}</b></td><td><Dot status={o.status} /></td><td className="r">{o.total ? money(o.total) : <span className="muted">To quote</span>}</td>
                <td>{o.phone}</td><td>{o.item}</td><td>{o.inside}</td><td>{o.how}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={10} className="muted" style={{ padding: 24 }}>No orders here.</td></tr>}
          </tbody>
          <tfoot><tr><td className="n" /><td colSpan={9}><b>{rows.length} orders, {money(sum)}</b> <span className="muted">{money(paid)} paid, {money(sum - paid)} still to collect</span></td></tr></tfoot>
        </table>
      </div>
    </div>
  );
}

/* ---------- Customers ---------- */
function Customers({ setToast, soon }) {
  const [done, setDone] = useState({});
  const send = (id, msg) => { setDone({ ...done, [id]: true }); setToast(msg); };
  const regulars = [['Lina Torres', 5, 1840], ['Sumbo Okafor', 4, 720], ['Nadia Joseph', 3, 410], ['Ritsuko Brown', 2, 420], ['Victoria Bennett', 2, 350], ['Teri Ross', 2, 330]];
  const wins = [
    { title: 'Birthdays coming up', n: 2, color: '#B32359', sub: 'Ordered a birthday cake about a year ago and nothing booked yet.', btn: 'Send text', cls: 'primary', items: [['b1', "Jayden's birthday", 'Jan 9, Sumbo Okafor'], ['b2', "Mia's birthday", 'Jan 14, Teri Ross']] },
    { title: 'Ask for a Google review', n: 3, color: '#2E7D4F', sub: 'Picked up in the last week. Reviews are what new customers read first.', btn: 'Ask', cls: 'green', items: [['r1', 'Grace Adeyemi', 'Baptism cake, Dec 5'], ['r2', 'Victoria Bennett', 'Birthday cake, Dec 4'], ['r3', 'Marcus Bell', 'Graduation cake, Dec 2']] },
    { title: 'Gone quiet', n: 2, color: '#B7791F', sub: 'Regulars with no order in over 4 months.', btn: 'Say hi', cls: 'gold', items: [['q1', 'Natia Davis', 'Last cake Jul 18, 3 orders'], ['q2', 'Maria Moreno', 'Last cake Aug 2, 2 orders']] }
  ];
  return (
    <div className="fd-fade">
      <div className="fd-split">
        <section className="fd-hero pink">
          <Ring pct={0.61} size={150} stroke={16}><span className="fd-serif" style={{ fontSize: 36 }}>61%</span></Ring>
          <div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#B32359' }}>Your regulars</p>
            <h1 className="fd-serif" style={{ margin: '8px 0 0', fontSize: 'clamp(30px,3.2vw,42px)', lineHeight: 1.08 }}>61% of your sales come from people who came back.</h1>
            <p style={{ margin: '14px 0 0', fontSize: 15.5, lineHeight: 1.55, color: '#7A3C50' }}>22 of your 58 customers this year ordered more than once. A small thank you after each pickup keeps that number going up.</p>
          </div>
        </section>
        <section className="fd-box">
          <h2 className="fd-serif" style={{ margin: 0, fontSize: 26 }}>Top regulars</h2>
          <p style={{ margin: '4px 0 12px', fontSize: 14, color: '#8A4459' }}>This year, by money spent.</p>
          {regulars.map(([n, c, t]) => (
            <div className="fd-row" key={n}>
              <span style={{ display: 'flex', gap: 10, alignItems: 'center', minWidth: 0 }}><span className="fd-av">{initials(n)}</span><span><b>{n}</b><small>{c} cakes</small></span></span>
              <span className="fd-serif" style={{ fontSize: 19 }}>{money(t)}</span>
            </div>
          ))}
          <button type="button" className="fd-more" onClick={soon}>See all 58 customers ›</button>
        </section>
      </div>
      <h2 className="fd-serif" style={{ margin: '36px 0 14px', fontSize: 28 }}>Easy wins this week</h2>
      <div className="fd-wins">
        {wins.map((w) => (
          <section className="fd-box" key={w.title}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'baseline', gap: 10, fontSize: 17 }}><span className="fd-serif" style={{ fontSize: 38, color: w.color, fontWeight: 400 }}>{w.n}</span>{w.title}</h3>
            <p style={{ margin: '4px 0 10px', fontSize: 14, color: '#8A4459', lineHeight: 1.5 }}>{w.sub}</p>
            {w.items.map(([id, a, b]) => (
              <div className="fd-row" key={id}>
                <span style={{ minWidth: 0 }}><b>{a}</b><small>{b}</small></span>
                {done[id] ? <span style={{ fontSize: 13, color: '#8A4459' }}>Sent</span> : <button type="button" className={'fd-btn sm ' + w.cls} onClick={() => send(id, `Text sent to ${b.includes(',') && w.title.startsWith('Birth') ? b.split(', ')[1] : a}.`)}>{w.btn}</button>}
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

/* ---------- Financials ---------- */
function Money({ orders }) {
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

  return (
    <div className="fd-fade">
      <div className="fd-split">
        <section className="fd-hero dark">
          <div className="fd-months">
            {[9, 10, 11, 12].map((m) => <button key={m} type="button" aria-pressed={month === m} onClick={() => setMonth(m)}>{MONTHS[m - 1]}</button>)}
          </div>
          <p style={{ margin: '22px 0 0', fontSize: 14, fontWeight: 600, color: '#F2BFD0' }}>{month === 12 ? 'Booked for December' : `${MONTHS[month - 1]} total`}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <span className="fd-serif" style={{ fontSize: 'clamp(56px,6vw,84px)', lineHeight: 1.05 }}>{money(total)}</span>
            <span className="fd-delta" style={{ background: delta >= 0 ? '#D6F0DE' : '#F8D9DE', color: delta >= 0 ? '#1F6B3E' : '#9E1F4E' }}>{delta >= 0 ? '▲' : '▼'} {Math.abs(delta)}% vs {MONTHS[(month + 10) % 12]}</span>
          </div>
          <p style={{ margin: '6px 0 0', fontSize: 15, color: '#F6DCE5' }}>{month === 12 ? `${dec.length} cakes so far, counted by pickup date. Holiday orders are still coming in.` : 'Counted by pickup date.'}</p>
          <svg viewBox={`-4 -22 ${W + 110} ${H + 50}`} className="fd-chart" role="img" aria-label={`${MONTHS[month - 1]} sales building up through the month`}>
            <line x1="0" x2={W} y1={y(goal)} y2={y(goal)} stroke="#E9B949" strokeDasharray="6 6" strokeWidth="1.5" />
            <text x={W + 8} y={y(goal) + 4} fill="#E9B949" fontSize="12" fontWeight="600">Goal {money(goal)}</text>
            {todayX !== null && <><line x1={todayX} x2={todayX} y1={-8} y2={H} stroke="#C98FA2" strokeOpacity=".5" /><text x={todayX} y={-12} fill="#F6DCE5" fontSize="11" textAnchor="middle" fontWeight="600">Today</text></>}
            <path d={stepPath(series.booked) + `V${H}H0Z`} fill="#fff" fillOpacity=".07" />
            <path d={stepPath(series.paidS)} fill="none" stroke="#F29BB8" strokeWidth="2" />
            <path d={stepPath(series.booked)} fill="none" stroke="#fff" strokeWidth="2.5" />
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
          ['#B32359', 'Tasting boxes', month === 12 ? '$390' : '$325', '6 boxes at $65']
        ].map(([c, a, b, s]) => (
          <div className="fd-tile" key={a}><span className="fd-dot" style={{ color: '#4A1F2E' }}><i style={{ background: c }} />{a}</span><span className="fd-serif" style={{ fontSize: 32, lineHeight: 1.2 }}>{b}</span><small>{s}</small></div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Website tab: homepage, menu and hours, cake photos ---------- */
function SiteTab(props) {
  const h = window.location.hash.slice(1);
  const [part, setPart] = useState(h === 'menu' ? 'menu' : h === 'gallery' ? 'photos' : 'home');
  return (
    <div>
      <div className="fd-parts" role="tablist" aria-label="Website sections">
        {[['home', 'Homepage'], ['menu', 'Menu and hours'], ['photos', 'Cake photos']].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={part === k} onClick={() => setPart(k)}>{l}</button>)}
      </div>
      {part === 'home' && <Website {...props} />}
      {part === 'menu' && <Menu {...props} />}
      {part === 'photos' && <Gallery {...props} />}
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
function Gallery({ soon, setToast }) {
  const [hidden, setHidden] = useState({ 'christmas-fruit-cake': true });
  const [best, setBest] = useState({ 'sugar-flower-garden': true, 'red-rose-cascade': true, 'royal-crown': true });
  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div><h1 className="fd-h1">Cake photos</h1><p className="fd-sub">The designs customers pick from on your site. Star the ones you want up front.</p></div>
        <button type="button" className="fd-btn primary" onClick={soon}>Add photos</button>
      </div>
      <div className="fd-gallery">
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
const KEYS = { request: ['quote', 'ask', 'change', 'decline'], quoted: ['deprem', 'ask', 'change'], baking: ['details', 'booked', 'ask'], ready: ['ready', 'details'], done: ['thanks', 'ask'] };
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

function AutoModal({ auto, setAuto, close }) {
  const n = AU.filter((a) => auto[a[0]]).length;
  return (
    <div className="fd-overlay center" onClick={close}>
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
      <div className="fd-pchips" role="group" aria-label="Templates">{KEYS[o.status].map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => pickK(x)}>{tplLabel(x, o)}</button>)}</div>
      <label className="fd-mrow"><span>To</span><input value={o.email} readOnly /></label>
      <label className="fd-mrow"><span>Subject</span><input value={subj} onChange={(e) => setSubj(e.target.value)} /></label>
      <textarea ref={ref} className="fd-in" rows={12} value={body} onChange={(e) => setBody(e.target.value)} aria-label="Message" />
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
        <button type="button" className="fd-btn primary" onClick={() => onSend(k, subj, body)}>{primary}</button>
        <button type="button" className="fd-btn" onClick={onCancel}>Cancel</button>
      </div>
      {!MAIL_LIVE && <p className="fd-note">Demo mode. Emails are saved on the order but not actually sent yet.</p>}
    </div>
  );
}

/* ---------- Order drawer ---------- */
function Drawer({ o, advance, setOpen, go, mail, auto, composeFor, setComposeFor }) {
  const F = first(o.name);
  const comp = composeFor && composeFor.id === o.id ? composeFor.k : null;
  const write = (k) => setComposeFor({ id: o.id, k });
  const sched = [
    o.status === 'quoted' && auto.dep && !o.depRem && ['Deposit reminder', 'tomorrow, 9am'],
    ['quoted', 'baking'].includes(o.status) && auto.day && !isPast(o) && ['Pickup or delivery details', `${MONTHS[o.m - 1]} ${o.d - 1 || 1}, 9am`],
    o.status !== 'done' && auto.thx && ['Thank you and Google review', 'after pickup']
  ].filter(Boolean);
  const reviewNote = o.status === 'request' && (o.rv === 'replied' ? <p className="fd-rv hot">{F} replied. Read it below, then send the quote or write back.</p> : o.rv === 'asked' ? <p className="fd-rv">Waiting on {F}'s reply. You can still send the quote any time.</p> : <p className="fd-rv">New request. Check the details, then send a quote or ask {F} a question first.</p>);
  return (
    <div className="fd-overlay" onClick={() => setOpen(null)}>
      <aside className="fd-drawer" role="dialog" aria-modal="true" aria-label={`Order for ${o.name}`} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="fd-round sm" aria-label="Close" style={{ float: 'right' }} onClick={() => setOpen(null)}>×</button>
        <Dot status={o.status} />
        <h2 className="fd-serif" style={{ margin: '8px 0 0', fontSize: 34, lineHeight: 1.05 }}>{o.name}</h2>
        <p style={{ margin: '6px 0 0', fontSize: 15, color: '#8A4459' }}>{o.occasion ? `${o.occasion}, ` : ''}{shortDate(o)}{o.time ? `, ${o.time}` : ''} · {o.how}</p>
        {o.visits && <p style={{ margin: '2px 0 0', fontSize: 14, color: '#8A4459' }}>{o.visits === 2 ? '2nd' : o.visits === 3 ? '3rd' : `${o.visits}th`} order with you</p>}
        <div className="fd-big">{['Request', 'Quoted', 'Paid, baking', 'Ready', 'Picked up'].map((l, i) => <div key={l} className={i <= FLOW.indexOf(o.status) ? 'on' : ''} style={{ '--c': ST[o.status].color }}><i />{l}</div>)}</div>

        <div className="fd-acts">
          {reviewNote}
          {o.status === 'request' && <><button type="button" className="fd-btn primary" onClick={() => write('quote')}>Send quote</button><button type="button" className="fd-btn" onClick={() => write('ask')}>{o.rv === 'replied' ? 'Reply' : 'Ask a question'}</button><button type="button" className="fd-linkbtn" onClick={() => { setOpen(null); go('requests'); }}>Open in Quote requests</button></>}
          {o.status === 'quoted' && <><button type="button" className="fd-btn primary" onClick={() => advance(o)}>Mark deposit paid</button><button type="button" className="fd-btn" onClick={() => write('deprem')}>Send deposit reminder</button><p className="fd-note" style={{ flexBasis: '100%', margin: 0 }}>{auto.book ? `Moves to Paid, baking by itself when ${F} pays through the link.` : 'Moves this to Paid, baking.'}</p></>}
          {o.status === 'baking' && <><button type="button" className="fd-btn primary" onClick={() => advance(o)}>Mark ready</button><button type="button" className="fd-btn" onClick={() => write('details')}>Send {o.how.startsWith('Delivery') ? 'delivery' : 'pickup'} details</button></>}
          {o.status === 'ready' && <><button type="button" className="fd-btn primary" onClick={() => advance(o)}>{o.how.startsWith('Delivery') ? 'Mark delivered' : 'Mark picked up'}</button><button type="button" className="fd-btn" onClick={() => write('ready')}>Email {F}</button></>}
          {o.status === 'done' && (o.declined ? <p className="fd-rv">Declined. {F} got a kind note.</p> : <p className="fd-rv">Picked up. This order is complete.</p>)}
          <a className="fd-btn" href={`sms:${o.phone.replace(/[^\d]/g, '')}`}>Text {F}</a>
        </div>

        {o.img && <img src={o.img} alt={o.item} style={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 14, marginTop: 16 }} />}
        <div style={{ marginTop: 14 }}>
          <div className="fd-kv"><span>Cake</span><b>{o.item}</b></div>
          <div className="fd-kv"><span>Inside</span><b>{o.inside}</b></div>
          <div className="fd-kv"><span>{o.total ? 'Total' : 'Budget'}</span><b>{o.total ? money(o.total) : o.budget}</b></div>
          {o.total > 0 && ['baking', 'ready'].includes(o.status) && <div className="fd-kv"><span>Deposit paid</span><b>{money(deposit(o))}, {money(o.total - deposit(o))} due at {o.how.startsWith('Delivery') ? 'delivery' : 'pickup'}</b></div>}
          <div className="fd-kv"><span>Phone</span><b><a href={`tel:${o.phone.replace(/[^\d]/g, '')}`}>{o.phone}</a></b></div>
          <div className="fd-kv"><span>Email</span><b><a href={`mailto:${o.email}`}>{o.email}</a></b></div>
        </div>
        {o.note && <p className="fd-quote" style={{ marginTop: 14 }}>"{o.note}"</p>}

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
          : <button type="button" className="fd-btn" style={{ marginTop: 4 }} onClick={() => write(KEYS[o.status][0])}>Write to {F}</button>}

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
