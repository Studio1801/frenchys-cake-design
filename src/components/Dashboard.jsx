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
  ['form', 'Order form'], ['site', 'Website'], ['customers', 'Customers'], ['money', 'Financials'], ['menu', 'Menu and hours'], ['gallery', 'Cake photos']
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
  const read = () => { const h = window.location.hash.slice(1); return TABS.some((t) => t[0] === h) ? h : 'week'; };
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
  const [orders, setOrders] = useState(START_ORDERS);
  const [open, setOpen] = useState(null);
  const [toast, setToast] = useState('');
  const [taking, setTaking] = useState(true);
  const [paused, setPaused] = useState({ Mango: true, 'Eggnog mousse': true });

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t); }, [toast]);
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);

  const update = (id, patch) => setOrders((all) => all.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  const advance = (o) => { const nx = FLOW[FLOW.indexOf(o.status) + 1]; update(o.id, { status: nx }); setToast(`${first(o.name)}: ${ST[nx].label.toLowerCase()}. They got a text.`); };
  const soon = () => setToast('That part is next on the build list.');
  const requests = orders.filter((o) => o.status === 'request');
  const current = open ? orders.find((o) => o.id === open) : null;
  const ctx = { orders, update, advance, setOpen, setToast, soon, go, paused, setPaused };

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
        {tab === 'site' && <Website {...ctx} />}
        {tab === 'menu' && <Menu {...ctx} />}
        {tab === 'gallery' && <Gallery {...ctx} />}
        <footer className="fd-foot">
          <span>Sample orders for this demo, not real customers. Real requests would come straight from your quote form.</span>
          <button type="button" className="fd-linkbtn" onClick={() => { setOrders(START_ORDERS); setToast('Demo reset.'); }}>Reset demo</button>
        </footer>
      </main>

      {current && <Drawer o={current} {...ctx} />}
      {toast && <div className="fd-toast" role="status">{toast}</div>}
    </div>
  );
}

/* ---------- This week ---------- */
function Week({ orders, advance, setOpen, update, setToast, go, soon }) {
  const [filter, setFilter] = useState(null);
  const [cap, setCap] = useState({ 7: 2, 8: 3, 9: 3, 10: 3, 11: 3, 12: 4 });
  const week = orders.filter(isWeek);
  const requests = orders.filter((o) => o.status === 'request');
  const steps = FLOW.map((k) => ({ k, n: k === 'request' ? requests.length : week.filter((o) => o.status === k).length }));
  const chase = orders.filter((o) => o.status === 'quoted' && !isPast(o)).sort((a, b) => sortKey(a) - sortKey(b));
  const deliveries = week.filter((o) => o.how.startsWith('Delivery') && o.status !== 'done' && !o.confirmed);
  const due = week.filter((o) => o.status !== 'done');
  const needCount = requests.length + chase.length + deliveries.length;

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
          <button type="button" className="fd-btn" onClick={soon}>Automatic texts</button>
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
                  <span style={{ minWidth: 0 }}><b>{first(o.name)}</b><small>{o.occasion}, {MONTHS[o.m - 1]} {o.d}. {o.received}</small></span>
                  <button type="button" className="fd-btn sm primary" onClick={() => go('requests')}>Quote</button>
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
                  <button type="button" className="fd-btn sm gold" onClick={() => advance(o)}>Mark paid</button>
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
                  <button type="button" className="fd-btn sm green" onClick={() => { update(o.id, { confirmed: true }); setToast(`Sent ${first(o.name)} a text to confirm the address.`); }}>Text them</button>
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
function Requests({ orders, update, setToast }) {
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
                {done ? (
                  <p className="fd-sent">Quote of <b>{money(done)}</b> sent to {first(o.name)}. Moved to waiting on a deposit.</p>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginTop: 16 }}>
                    <label className="fd-price"><span aria-hidden="true">$</span><span className="sr">Quote for {o.name}</span>
                      <input inputMode="numeric" value={p} placeholder={String(o.suggest)} onChange={(e) => setPrices({ ...prices, [o.id]: e.target.value.replace(/\D/g, '') })} />
                    </label>
                    <button type="button" className="fd-btn primary" onClick={() => { const v = Number(p || o.suggest); update(o.id, { status: 'quoted', total: v, time: '' }); setSent({ ...sent, [o.id]: v }); setToast(`Quote sent to ${first(o.name)} by text and email.`); }}>Send quote</button>
                    <a className="fd-btn" href={`sms:${o.phone.replace(/[^\d]/g, '')}`}>Text {first(o.name)}</a>
                    <button type="button" className="fd-linkbtn" onClick={() => { update(o.id, { status: 'done', declined: true }); setToast(`${first(o.name)} got a kind note that you're booked.`); }}>Can't take it</button>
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

/* ---------- Order drawer ---------- */
function Drawer({ o, advance, setOpen, go }) {
  return (
    <div className="fd-overlay" onClick={() => setOpen(null)}>
      <aside className="fd-drawer" role="dialog" aria-modal="true" aria-label={`Order for ${o.name}`} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="fd-round sm" aria-label="Close" style={{ float: 'right' }} onClick={() => setOpen(null)}>×</button>
        <Dot status={o.status} />
        <h2 className="fd-serif" style={{ margin: '8px 0 0', fontSize: 34, lineHeight: 1.05 }}>{o.name}</h2>
        <p style={{ margin: '6px 0 0', fontSize: 15, color: '#8A4459' }}>{shortDate(o)}{o.time ? `, ${o.time}` : ''} · {o.how}</p>
        <Bars status={o.status} />
        {o.img && <img src={o.img} alt={o.item} style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 14, marginTop: 14 }} />}
        <div style={{ marginTop: 16 }}>
          <div className="fd-kv"><span>Cake</span><b>{o.item}</b></div>
          <div className="fd-kv"><span>Inside</span><b>{o.inside}</b></div>
          <div className="fd-kv"><span>Total</span><b>{o.total ? money(o.total) : `Budget ${o.budget}`}</b></div>
          <div className="fd-kv"><span>Phone</span><b><a href={`tel:${o.phone.replace(/[^\d]/g, '')}`}>{o.phone}</a></b></div>
          <div className="fd-kv"><span>Email</span><b><a href={`mailto:${o.email}`}>{o.email}</a></b></div>
          {o.visits && <div className="fd-kv"><span>With you</span><b>{o.visits} orders</b></div>}
        </div>
        {o.note && <p className="fd-quote" style={{ marginTop: 16 }}>{o.note}</p>}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
          {o.status === 'request' && <button type="button" className="fd-btn primary" onClick={() => { setOpen(null); go('requests'); }}>Send a quote</button>}
          {NEXT[o.status] && <button type="button" className="fd-btn primary" onClick={() => advance(o)}>{NEXT[o.status]}</button>}
          <a className="fd-btn" href={`sms:${o.phone.replace(/[^\d]/g, '')}`}>Text {first(o.name)}</a>
        </div>
      </aside>
    </div>
  );
}
