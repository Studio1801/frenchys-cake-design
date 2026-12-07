import React, { useEffect, useState } from 'react';
import { push } from '../store.js';

const price = (n) => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOWS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* Next pickup days: skip Sundays and days off. */
function pickupDays(n = 6) {
  const out = [], d = new Date(2026, 11, 8);
  while (out.length < n) {
    const key = `${d.getMonth() + 1}-${d.getDate()}`;
    if (d.getDay() !== 0 && key !== '12-25' && key !== '1-1') out.push({ key, m: d.getMonth() + 1, d: d.getDate(), label: `${DOWS[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}` });
    d.setDate(d.getDate() + 1);
  }
  return out;
}

/* Slide-over that closes with its own exit motion. */
function useClosable(onClose) {
  const [leaving, setLeaving] = useState(false);
  const close = () => { setLeaving(true); setTimeout(onClose, 220); };
  useEffect(() => { const k = (e) => e.key === 'Escape' && close(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  return [leaving, close];
}

export function CartDrawer({ cart, setCart, shop, onClose }) {
  const [leaving, close] = useClosable(onClose);
  const [step, setStep] = useState('cart');
  const [f, setF] = useState({ name: '', phone: '', email: '', day: pickupDays()[0].key, pay: 'now', card: '' });
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState('');
  const days = pickupDays();
  const total = cart.reduce((a, c) => a + c.p * c.q, 0);
  const qty = (id, dq) => setCart(cart.map((c) => (c.id === id ? { ...c, q: c.q + dq } : c)).filter((c) => c.q > 0));
  const add = (it) => setCart(cart.some((c) => c.id === it.id) ? cart.map((c) => (c.id === it.id ? { ...c, q: c.q + 1 } : c)) : [...cart, { id: it.id, n: it.n, p: it.p, img: it.img, q: 1 }]);
  const ok = f.name.trim() && /\d{7,}/.test(f.phone.replace(/\D/g, '')) && (f.pay === 'later' || f.card.replace(/\D/g, '').length >= 12);
  const place = () => {
    if (!ok || busy) return;
    setBusy(true);
    setTimeout(() => {
      const d = days.find((x) => x.key === f.day);
      push({ type: 'shop', name: f.name.trim(), phone: f.phone, email: f.email, m: d.m, d: d.d, items: cart.map((c) => [c.n, c.q, c.p]), total, paid: f.pay === 'now' });
      setRef('No. ' + String(Date.now()).slice(-4));
      setCart([]); setBusy(false); setStep('done');
    }, 900);
  };
  const extras = shop.filter((it) => !cart.some((c) => c.id === it.id) && it.stock > 0).slice(0, 4);

  return (
    <div className={'sx-overlay' + (leaving ? ' out' : '')} onClick={close}>
      <aside className="sx-drawer" role="dialog" aria-modal="true" aria-label="Your order" onClick={(e) => e.stopPropagation()}>
        <div className="sx-dtop">
          <h2>{step === 'done' ? 'Order placed' : step === 'checkout' ? 'Checkout' : 'Your order'}</h2>
          <button type="button" className="sx-x" aria-label="Close" onClick={close}>×</button>
        </div>

        {step === 'cart' && (
          <>
            {cart.length === 0 ? <p className="sx-empty">Nothing here yet. Add a pie, a tasting box or some sugar flowers below, or <a href="#build" onClick={close}>design a custom cake</a>.</p> : (
              <ul className="sx-lines">
                {cart.map((c) => (
                  <li key={c.id}>
                    {c.img ? <img src={`/images/${c.img}.jpg`} alt="" /> : <span className="sx-ph" />}
                    <span className="sx-ln"><b>{c.n}</b><small>{price(c.p)} each</small></span>
                    <span className="sx-q"><button type="button" aria-label={`One less ${c.n}`} onClick={() => qty(c.id, -1)}>−</button><b>{c.q}</b><button type="button" aria-label={`One more ${c.n}`} onClick={() => qty(c.id, 1)}>+</button></span>
                  </li>
                ))}
              </ul>
            )}
            {extras.length > 0 && (
              <>
                <h3 className="sx-h3">From the shop</h3>
                <div className="sx-more">
                  {extras.map((it) => (
                    <button key={it.id} type="button" onClick={() => add(it)}>
                      {it.img ? <img src={`/images/${it.img}.jpg`} alt="" /> : <span className="sx-ph" />}
                      <span>{it.n}</span><small>{price(it.p)}</small><i aria-hidden="true">+</i>
                    </button>
                  ))}
                </div>
              </>
            )}
            {cart.length > 0 && (
              <div className="sx-foot">
                <span><small>Total</small><b>{price(total)}</b></span>
                <button type="button" className="sx-cta" onClick={() => setStep('checkout')}>Checkout</button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <>
            <button type="button" className="sx-back" onClick={() => setStep('cart')}>‹ Back to your order</button>
            <div className="sx-form">
              <label>Name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
              <label>Mobile<input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} inputMode="tel" autoComplete="tel" placeholder="We text when it's ready" /></label>
              <label>Email<input value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} type="email" autoComplete="email" placeholder="For your receipt" /></label>
            </div>
            <h3 className="sx-h3">Pickup at 1333 Remsen Ave</h3>
            <div className="sx-days">{days.map((d) => <button key={d.key} type="button" aria-pressed={f.day === d.key} onClick={() => setF({ ...f, day: d.key })}>{d.label}</button>)}</div>
            <h3 className="sx-h3">Payment</h3>
            <div className="sx-days">
              <button type="button" aria-pressed={f.pay === 'now'} onClick={() => setF({ ...f, pay: 'now' })}>Pay now</button>
              <button type="button" aria-pressed={f.pay === 'later'} onClick={() => setF({ ...f, pay: 'later' })}>Pay at pickup</button>
            </div>
            {f.pay === 'now' && (
              <div className="sx-card">
                <label>Card number<input value={f.card} inputMode="numeric" placeholder="4242 4242 4242 4242" onChange={(e) => setF({ ...f, card: e.target.value.replace(/[^\d ]/g, '').slice(0, 19) })} /></label>
                <p>Demo checkout. No card is charged. Secure card payments through Stripe are switched on during setup.</p>
              </div>
            )}
            <div className="sx-foot">
              <span><small>{f.pay === 'now' ? 'Pay now' : 'Due at pickup'}</small><b>{price(total)}</b></span>
              <button type="button" className={'sx-cta' + (busy ? ' busy' : '')} disabled={!ok} onClick={place}>{busy ? 'Placing order' : 'Place order'}</button>
            </div>
          </>
        )}

        {step === 'done' && (
          <div className="sx-done">
            <svg viewBox="0 0 52 52" className="sx-check" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>
            <p className="sx-big">Thank you, {f.name.split(' ')[0]}!</p>
            <p>Your order {ref} is in. Pick it up {days.find((x) => x.key === f.day).label} between 10am and 5pm. We'll text {f.phone} when it's boxed.</p>
            <button type="button" className="sx-cta" onClick={close}>Done</button>
          </div>
        )}
      </aside>
    </div>
  );
}

export function HolidaySection({ h }) {
  const [q, setQ] = useState({});
  const [f, setF] = useState({ name: '', phone: '', day: (h.days.find((d) => d[2]) || ['12-23'])[0] });
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const items = h.items.filter((i) => i.on);
  const sold = (n) => h.orders.reduce((a, o) => a + (o.items[n] || 0), 0);
  const total = items.reduce((a, i) => a + (q[i.n] || 0) * i.p, 0);
  const ok = total > 0 && f.name.trim() && f.phone.replace(/\D/g, '').length >= 7;
  const send = () => {
    if (!ok || busy) return; setBusy(true);
    setTimeout(() => {
      push({ type: 'holiday', name: f.name.trim(), phone: f.phone, day: f.day, items: Object.fromEntries(Object.entries(q).filter(([, n]) => n > 0)) });
      setBusy(false); setDone(true);
    }, 800);
  };
  return (
    <section id="holiday" className="sx-hol reveal">
      <div className="sx-hol-head">
        <h2>Christmas preorders</h2>
        <p>Fruit cakes, pies and sweetbread, baked for pickup Dec 22 to 24. Orders close {h.cutoff}.</p>
      </div>
      {done ? (
        <div className="sx-done" style={{ padding: '36px 0' }}>
          <svg viewBox="0 0 52 52" className="sx-check" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>
          <p className="sx-big">You're on the list, {f.name.split(' ')[0]}.</p>
          <p>Frenchy will text a payment link to {f.phone}. Pickup {(h.days.find((d) => d[0] === f.day) || [0, ''])[1]}.</p>
        </div>
      ) : (
        <div className="sx-hol-grid">
          <div className="sx-hol-items">
            {items.map((i) => {
              const left = i.cap - sold(i.n), out = left <= 0;
              return (
                <div key={i.n} className={'sx-hi' + (out ? ' out' : '')}>
                  {i.img ? <img src={`/images/${i.img}.jpg`} alt={i.n} /> : <span className="sx-ph" />}
                  <span className="sx-ln"><b>{i.n}</b><small>{price(i.p)}{out ? ', sold out' : left <= 5 ? `, only ${left} left` : ''}</small></span>
                  {!out && <span className="sx-q"><button type="button" aria-label={`One less ${i.n}`} onClick={() => setQ({ ...q, [i.n]: Math.max(0, (q[i.n] || 0) - 1) })}>−</button><b>{q[i.n] || 0}</b><button type="button" aria-label={`One more ${i.n}`} onClick={() => setQ({ ...q, [i.n]: Math.min(left, (q[i.n] || 0) + 1) })}>+</button></span>}
                </div>
              );
            })}
          </div>
          <div className="sx-hol-form">
            <div className="sx-form">
              <label>Name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
              <label>Mobile<input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} inputMode="tel" autoComplete="tel" /></label>
            </div>
            <h3 className="sx-h3">Pickup day</h3>
            <div className="sx-days">{h.days.filter((d) => d[2]).map(([k, l]) => <button key={k} type="button" aria-pressed={f.day === k} onClick={() => setF({ ...f, day: k })}>{l}</button>)}</div>
            <div className="sx-foot" style={{ borderTop: 0, paddingTop: 18 }}>
              <span><small>Total</small><b>{price(total)}</b></span>
              <button type="button" className={'sx-cta' + (busy ? ' busy' : '')} disabled={!ok} onClick={send}>{busy ? 'Sending' : 'Preorder'}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function Legal({ which, onClose }) {
  const [leaving, close] = useClosable(onClose);
  return (
    <div className={'sx-overlay center' + (leaving ? ' out' : '')} onClick={close}>
      <div className="sx-modal" role="dialog" aria-modal="true" aria-label={which === 'privacy' ? 'Privacy policy' : 'Terms'} onClick={(e) => e.stopPropagation()}>
        <div className="sx-dtop"><h2>{which === 'privacy' ? 'Privacy' : 'Terms of ordering'}</h2><button type="button" className="sx-x" aria-label="Close" onClick={close}>×</button></div>
        {which === 'privacy' ? (
          <div className="sx-legal">
            <p>We collect your name, phone, email and the details of your cake so we can quote, bake and hand it over. We never sell your information.</p>
            <p>Texts and emails are only about your order, plus the occasional note if you opt in. Reply STOP to any text to opt out.</p>
            <p>Card payments are handled by our payment provider. We never see or store your full card number.</p>
            <p>Want your details deleted? Email the studio and we'll remove them within 30 days.</p>
          </div>
        ) : (
          <div className="sx-legal">
            <p>Custom cakes are booked once the 50% deposit is paid. The rest is due at pickup or delivery.</p>
            <p>Changes are welcome up to 7 days before your date. Deposits can move to a new date once, with 7 days notice.</p>
            <p>Please tell us about allergies before you book. Our kitchen handles nuts, dairy, eggs and gluten.</p>
            <p>Once a cake leaves the shop, please keep it flat, cool and out of the sun.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* Reveal on scroll, with each group choosing its own motion and timing (see .reveal rules in styles.css). */
export function watchReveal() {
  const els = document.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('in')); return () => {}; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach((e) => io.observe(e));
  return () => io.disconnect();
}
