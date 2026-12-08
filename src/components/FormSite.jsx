import React, { useState } from 'react';
import { KEYS, read, write, SITE_DEFAULT } from '../store.js';
import { BusyButton } from './Dashboard.jsx';

/* Order form editor and website editor for the owner dashboard.
   Demo only: changes live in this page. */

const STEPS = [['design', 'Design'], ['customize', 'Customize'], ['event', 'Event'], ['contact', 'Contact']];

const START_Q = [
  { id: 'design', step: 'design', label: 'Pick a design', type: 'designs', req: true, show: true, locked: true },
  { id: 'upload', step: 'design', label: 'Or send a photo of a cake you love', type: 'upload', req: false, show: true },
  { id: 'occasion', step: 'design', label: "What's the occasion?", type: 'chips', src: 'occasions', req: false, show: true },
  { id: 'servings', step: 'customize', label: 'How many people?', type: 'number', req: true, show: true, locked: true },
  { id: 'flavor', step: 'customize', label: 'Cake flavor', type: 'chips', src: 'cakes', req: true, show: true },
  { id: 'filling', step: 'customize', label: 'Filling', type: 'chips', src: 'fills', req: true, show: true },
  { id: 'finish', step: 'customize', label: 'Finish', type: 'priced', src: 'finishes', req: false, show: true },
  { id: 'colors', step: 'customize', label: 'Colors', type: 'swatches', src: 'colors', req: false, show: true },
  { id: 'extras', step: 'customize', label: 'Extras', type: 'priced', src: 'extras', req: false, show: true },
  { id: 'message', step: 'customize', label: 'Message on the cake', type: 'text', req: false, show: true },
  { id: 'diet', step: 'customize', label: 'Dietary needs', type: 'priced', src: 'diets', req: false, show: true },
  { id: 'budget', step: 'customize', label: 'Your budget', type: 'chips', src: 'budgets', req: true, show: true },
  { id: 'date', step: 'event', label: 'Event date', type: 'date', req: true, show: true, locked: true },
  { id: 'how', step: 'event', label: 'Pickup or delivery', type: 'how', req: true, show: true, locked: true },
  { id: 'notes', step: 'event', label: 'Anything else Frenchy should know?', type: 'textarea', req: false, show: true },
  { id: 'name', step: 'contact', label: 'Your name', type: 'text', req: true, show: true, locked: true },
  { id: 'phone', step: 'contact', label: 'Phone (Frenchy texts the quote)', type: 'text', req: true, show: true, locked: true },
  { id: 'email', step: 'contact', label: 'Email', type: 'text', req: true, show: true, locked: true },
  { id: 'heard', step: 'contact', label: 'How did you find us?', type: 'chips', src: 'heard', req: false, show: false }
];

const DESIGNS = [
  ['sugar-flower-garden', 'Sugar flower garden', 'Birthday'], ['red-rose-cascade', 'Red rose cascade', 'Wedding'], ['peony-quilted-silver', 'Peony and quilted silver', 'Wedding'],
  ['emerald-gold', 'Emerald and gold', 'Birthday'], ['candy-drip', 'Candy drip', 'Birthday'], ['royal-crown', 'Royal crown and sneakers', 'Baby shower']
];

const START_OPTS = {
  occasions: [['Birthday', 0], ['Wedding', 0], ['Baby shower', 0], ['Sweet sixteen', 0], ['Baptism', 0], ['Graduation', 0], ['Anniversary', 0]],
  budgets: [['Under $150', 0], ['$150 to $300', 0], ['$300 to $600', 0], ['$600 and up', 0]],
  finishes: [['Smooth buttercream', 0], ['Fondant', 40], ['Semi-naked', 0], ['Textured buttercream', 10]],
  extras: [['Handmade sugar flowers', 35], ['Gold leaf', 20], ['Fresh berries', 15], ['Custom topper', 15], ['Edible photo', 12]],
  diets: [['Gluten-free', 20], ['Dairy-free', 15], ['Vegan', 25], ['Nut-free', 0], ['Eggless', 15], ['Halal', 0]],
  colors: [['Frenchy pink', '#E36A93'], ['Blush', '#F4C6D2'], ['Ivory', '#F6EEDD'], ['Lavender', '#C8B5E6'], ['Sage', '#A9BFA0'], ['Sky blue', '#9CC3E8'], ['Butter yellow', '#F3DE8A'], ['Gold', '#C9A13B'], ['Black', '#1F1A1C']],
  heard: [['Instagram', 0], ['Google', 0], ['A friend', 0], ['Saw a cake at a party', 0]]
};
const SRC_NAMES = { occasions: 'Occasions', finishes: 'Finishes', extras: 'Extras', diets: 'Dietary needs', budgets: 'Budgets', colors: 'Colors', heard: 'How they found you' };

const ZONES = [['Pickup at 1333 Remsen Ave', 0], ['Brooklyn delivery', 25], ['Manhattan delivery', 45], ['Queens delivery', 45], ['Bronx or Staten Island', 60]];

function Switch({ on, onClick, label }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className="fd-switch" onClick={onClick}>
      <span className="track" style={{ background: on ? '#2E7D4F' : '#D9B8C3' }}><span className="knob" style={{ left: on ? 19 : 3 }} /></span>
    </button>
  );
}

/* ================= Order form ================= */
const SCRATCH_STEPS = [['build', 'Build'], ['event', 'Event'], ['contact', 'Contact']];
const START_SQ = [
  { id: 's_size', step: 'build', label: 'Size', type: 'sizes', req: true, show: true, locked: true },
  { id: 's_occasion', step: 'build', label: 'Occasion', type: 'chips', src: 'occasions', req: false, show: true },
  { id: 's_cake', step: 'build', label: 'Cake', type: 'chips', src: 'cakes', req: true, show: true },
  { id: 's_filling', step: 'build', label: 'Filling', type: 'chips', src: 'fills', req: true, show: true },
  { id: 's_finish', step: 'build', label: 'Finish', type: 'priced', src: 'finishes', req: true, show: true },
  { id: 's_color', step: 'build', label: 'Color', type: 'swatch1', src: 'colors', req: false, show: true },
  { id: 's_extras', step: 'build', label: 'Extras', type: 'priced', src: 'extras', req: false, show: true },
  { id: 's_diet', step: 'build', label: 'Dietary needs', type: 'priced', src: 'diets', req: false, show: false },
  { id: 's_top', step: 'build', label: 'On top', type: 'text', req: false, show: true }
];
const START_SIZES = [['6 inch', 95, 14, 1], ['8 inch', 130, 24, 1], ['10 inch', 175, 38, 1], ['Two tier', 260, 38, 2], ['Three tier', 420, 75, 3], ['Four tier', 620, 125, 4]];
const SINGLE = ['finish', 's_finish'];

function CakeDraw({ size, color, flowers, berries, gold }) {
  const tiers = size ? size[3] : 1;
  const base = size && size[3] === 1 ? 70 + START_SIZES.findIndex((x) => x[0] === size[0]) * 14 : 96;
  const fill = color || '#F4C6D2';
  return (
    <div className="fd-cake" aria-hidden="true">
      {Array.from({ length: tiers }, (_, i) => tiers - 1 - i).map((i) => (
        <span key={i} className="tier" style={{ width: base + i * 34 - (tiers - 1) * 6, height: 46, background: fill, boxShadow: gold ? 'inset 0 -6px 0 #C9A13B' : undefined }} />
      ))}
      <span className="plate" />
      {flowers && <span className="fl" style={{ bottom: 48 + tiers * 46 - 16 }}>✿</span>}
      {berries && <span className="br" style={{ bottom: 48 + tiers * 46 - 8 }}>●●●</span>}
    </div>
  );
}

export function OrderForm({ cakes, fills, paused, setToast }) {
  const [mode, setMode] = useState('edit');
  const [form, setForm] = useState('design');
  const [sub, setSub] = useState('questions');
  const [qs, setQs] = useState(START_Q);
  const [sqs, setSqs] = useState(START_SQ);
  const [sizes, setSizes] = useState(START_SIZES);
  const [opts, setOpts] = useState(START_OPTS);
  const [designOn, setDesignOn] = useState({});
  const [zones, setZones] = useState(ZONES.map((z) => [...z, true]));
  const [rules, setRules] = useState({ deposit: 50, perDay: 3, reply: 'within a few hours', minServings: 10 });
  const [intro, setIntro] = useState({ design: 'Pick a design, make it yours, and Frenchy will text you a quote within a few hours.', scratch: 'Choose every layer, watch it come together, then send it for a quote.' });
  const [thanks, setThanks] = useState("Got it! Frenchy will text you a quote within a few hours. Nothing is charged until you say yes.");
  const [step, setStep] = useState('design');
  const [pick, setPick] = useState({});
  const [changes, setChanges] = useState(0);
  const bump = (e) => { if (e.type === 'change' || e.target.closest('[role=switch], .fd-tag, .fd-opt button, .fd-pm button, .fd-round, .fd-btn.sm')) setChanges((c) => c + 1); };

  const steps = form === 'design' ? STEPS : SCRATCH_STEPS;
  const shared = qs.filter((q) => q.step === 'event' || q.step === 'contact');
  const all = form === 'design' ? qs : [...sqs, ...shared];
  const setQ = (id, patch) => (id.startsWith('s_') ? setSqs(sqs.map((q) => (q.id === id ? { ...q, ...patch } : q))) : setQs(qs.map((q) => (q.id === id ? { ...q, ...patch } : q))));
  const switchForm = (f) => { setForm(f); setStep(f === 'design' ? 'design' : 'build'); if (sub === 'designs' || sub === 'sizes') setSub(f === 'design' ? 'designs' : 'sizes'); };
  const shown = all.filter((q) => q.show);
  const priced = ['finishes', 'extras', 'diets'].reduce((a, k) => a + opts[k].filter((o) => o[1] > 0).length, 0) + zones.filter((z) => z[1] > 0 && z[2]).length + (form === 'scratch' ? sizes.length : 0);
  const list = (src) => (src === 'cakes' ? cakes.filter((n) => !paused[n]).map((n) => [n, 0]) : src === 'fills' ? fills.filter((n) => !paused[n]).map((n) => [n, 0]) : opts[src]);
  const toggle = (id, v) => setPick({ ...pick, [id]: pick[id] === v ? null : v });
  const multi = (id, v) => { const cur = pick[id] || []; setPick({ ...pick, [id]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] }); };
  const size = sizes.find((s) => s[0] === pick.s_size);
  const addOns = shown.filter((q) => q.type === 'priced').reduce((a, q) => {
    const v = pick[q.id]; if (!v) return a;
    return a + (Array.isArray(v) ? v : [v]).reduce((s, n) => s + ((opts[q.src].find((o) => o[0] === n) || [0, 0])[1]), 0);
  }, 0) + ((zones.find((z) => z[0] === pick.how) || [0, 0])[1]);
  const total = form === 'scratch' ? (size ? size[1] : 0) + addOns : addOns;
  const colorHex = (opts.colors.find((c) => c[0] === pick.s_color) || [])[1];
  const ex = pick.s_extras || [];

  const preview = (
    <div className="fd-prev">
      <div className="fd-prev-bar">
        <span className="fd-dot" style={{ color: '#2E7D4F' }}><i style={{ background: '#2E7D4F' }} />{form === 'design' ? 'Pick a design form' : 'Build from scratch form'}</span>
        <a href={form === 'design' ? '/#build' : '/#scratch'} target="_blank" rel="noreferrer" className="fd-link" style={{ fontSize: 13.5 }}>Open the live form ↗</a>
      </div>
      <div className="fd-prev-steps">
        {steps.map(([k, l], i) => <button key={k} type="button" aria-pressed={step === k} onClick={() => setStep(k)}>{i + 1}. {l}</button>)}
      </div>
      <div className="fd-prev-body">
        {step === steps[0][0] && <p className="fd-prev-intro">{intro[form]}</p>}
        {step === 'build' && (
          <div className="fd-cakebox">
            <CakeDraw size={size} color={colorHex} flowers={ex.includes('Handmade sugar flowers')} berries={ex.includes('Fresh berries')} gold={ex.includes('Gold leaf')} />
            <span className="serves">{size ? `serves ${size[2]}` : 'pick a size'}</span>
            {pick.s_top && <span className="msg">{pick.s_top}</span>}
          </div>
        )}
        {shown.filter((q) => q.step === step).map((q) => (
          <div className="fd-pq" key={q.id}>
            <p className="fd-pq-l">{q.label}{q.req && <span style={{ color: '#B32359' }}> *</span>}
              {q.id === 'servings' && <small> Minimum {rules.minServings}</small>}
              {q.id.includes('extras') && <small> Priced per cake</small>}
            </p>
            {q.type === 'designs' && (
              <div className="fd-pdesigns">
                {DESIGNS.filter((d) => designOn[d[0]] !== false).map(([k, n]) => (
                  <button key={k} type="button" aria-pressed={pick.design === k} onClick={() => toggle('design', k)}><img src={`/images/${k}.jpg`} alt="" /><span>{n}</span></button>
                ))}
              </div>
            )}
            {q.type === 'sizes' && (
              <div className="fd-pchips">
                {sizes.map(([n, p, sv]) => <button key={n} type="button" aria-pressed={pick.s_size === n} onClick={() => toggle('s_size', n)}>{n}<small> from ${p}, serves {sv}</small></button>)}
              </div>
            )}
            {q.type === 'upload' && <div className="fd-pupload">Tap to add a photo</div>}
            {(q.type === 'chips' || q.type === 'priced') && (
              <div className="fd-pchips">
                {list(q.src).map(([n, p]) => {
                  const m = q.type === 'priced' && !SINGLE.includes(q.id);
                  const on = m ? (pick[q.id] || []).includes(n) : pick[q.id] === n;
                  return <button key={n} type="button" aria-pressed={on} onClick={() => (m ? multi(q.id, n) : toggle(q.id, n))}>{n}{p > 0 && <small> +${p}</small>}</button>;
                })}
              </div>
            )}
            {q.type === 'swatches' && (
              <div className="fd-pchips">
                {opts.colors.map(([n, c]) => <button key={n} type="button" aria-pressed={(pick.colors || []).includes(n)} onClick={() => multi('colors', n)}><i className="sw" style={{ background: c }} />{n}</button>)}
              </div>
            )}
            {q.type === 'swatch1' && (
              <div className="fd-swatches">
                {opts.colors.map(([n, c]) => <button key={n} type="button" aria-label={n} title={n} aria-pressed={pick.s_color === n} onClick={() => toggle('s_color', n)} style={{ background: c }} />)}
                {pick.s_color && <span className="fd-serif" style={{ fontSize: 18, fontStyle: 'italic' }}>{pick.s_color}</span>}
              </div>
            )}
            {q.type === 'how' && (
              <div className="fd-pchips">
                {zones.filter((z) => z[2]).map(([n, p]) => <button key={n} type="button" aria-pressed={pick.how === n} onClick={() => toggle('how', n)}>{n}{p > 0 && <small> +${p}</small>}</button>)}
              </div>
            )}
            {['text', 'number', 'date'].includes(q.type) && <input className="fd-in" type={q.type} value={q.id === 's_top' ? pick.s_top || '' : undefined} onChange={q.id === 's_top' ? (e) => setPick({ ...pick, s_top: e.target.value }) : undefined} placeholder={q.id.includes('top') || q.id === 'message' ? 'Happy 30th, Nadia' : ''} />}
            {q.type === 'textarea' && <textarea className="fd-in" rows={3} placeholder="Colors, theme, allergies, a photo you love" />}
          </div>
        ))}
        {step === 'contact' && <p className="fd-prev-intro" style={{ marginTop: 6 }}>After they send it: "{thanks}"</p>}
      </div>
      <div className="fd-prev-foot">
        <span><small>{form === 'scratch' ? 'Starting price' : 'Add-ons so far'}</small><b className="fd-serif" style={{ fontSize: 22, fontWeight: 400 }}>{total ? `${form === 'scratch' ? '' : '+'}$${total}` : '$0'}</b></span>
        <button type="button" className="fd-btn primary sm" onClick={() => { const i = steps.findIndex((s) => s[0] === step); if (i < steps.length - 1) setStep(steps[i + 1][0]); else setToast('Preview only. Real requests land in Quote requests.'); }}>{step === 'contact' ? 'Send for a quote' : 'Next'}</button>
      </div>
    </div>
  );

  const formSwitch = (
    <div className="fd-forms" role="tablist" aria-label="Which form">
      {[['design', 'Pick a design', 'Customer starts from one of your cakes, then tweaks it.', '/images/sugar-flower-garden.jpg'], ['scratch', 'Build from scratch', 'Customer picks size, cake, filling, finish, color and extras.', null]].map(([k, t, d, img]) => (
        <button key={k} type="button" role="tab" aria-selected={form === k} onClick={() => switchForm(k)}>
          {img ? <img src={img} alt="" /> : <span className="mini"><CakeDraw size={START_SIZES[3]} color="#F4C6D2" flowers /></span>}
          <span><b>{t}</b><small>{d}</small></span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div>
          <h1 className="fd-h1">Order form</h1>
          <p className="fd-sub">Your site has two ways to order. Change a question, a price or a flavor and the preview updates right away.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="fd-seg" style={{ flex: 'none' }}>{[['edit', 'Edit form'], ['view', 'Customer view']].map(([k, l]) => <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)}>{l}</button>)}</div>
          <button type="button" className="fd-btn" onClick={() => { navigator.clipboard?.writeText(window.location.origin + (form === 'design' ? '/#build' : '/#scratch')); setToast('Form link copied. Paste it in your Instagram bio.'); }}>Copy form link</button>
          {changes ? <BusyButton className="fd-btn primary" busyText="Publishing" onClick={() => { setChanges(0); setToast('Published. Customers see the new form now.'); }}>{`Publish ${changes} change${changes > 1 ? 's' : ''}`}</BusyButton> : <button type="button" className="fd-btn" disabled style={{ opacity: 0.6 }}>All changes live</button>}
        </div>
      </div>
      {formSwitch}

      {mode === 'view' ? <div style={{ maxWidth: 620, margin: '20px auto 0' }}>{preview}</div> : (
        <div className="fd-split" style={{ marginTop: 16, alignItems: 'start' }}>
          <section className="fd-box" style={{ padding: 0, overflow: 'hidden' }} onChangeCapture={bump} onClickCapture={bump}>
            {changes > 0 && <div className="fd-draft">Draft. {changes} change{changes > 1 ? 's' : ''} not live yet. <button type="button" className="fd-linkbtn" onClick={() => { setChanges(0); setQs(START_Q); setSqs(START_SQ); setSizes(START_SIZES); setOpts(START_OPTS); setDesignOn({}); setZones(ZONES.map((z) => [...z, true])); setToast('Changes thrown away.'); }}>Throw away</button></div>}
            <div className="fd-stats">
              <div><b className="fd-serif">{shown.length}</b><small>questions</small></div>
              <div><b className="fd-serif">{shown.filter((q) => q.req).length}</b><small>required</small></div>
              <div><b className="fd-serif">{priced}</b><small>priced options</small></div>
              <div><b className="fd-serif">~{Math.max(2, Math.round(shown.length / 5))} min</b><small>to fill out</small></div>
            </div>
            <div className="fd-ed-tabs">
              {[['questions', 'Questions'], form === 'design' ? ['designs', 'Designs'] : ['sizes', 'Sizes and prices'], ['options', 'Options'], ['rules', 'Rules'], ['words', 'Wording']].map(([k, l]) => <button key={k} type="button" aria-pressed={sub === k} onClick={() => setSub(k)}>{l}</button>)}
            </div>
            <div style={{ padding: '6px 20px 20px' }}>
              {sub === 'questions' && steps.map(([k, l], i) => (
                <div key={k} style={{ marginTop: 16 }}>
                  <h2 className="fd-serif" style={{ margin: 0, fontSize: 23 }}>Step {i + 1}. {l}</h2>
                  {(k === 'event' || k === 'contact') && <p className="fd-note" style={{ margin: '2px 0 0' }}>Same on both forms.</p>}
                  {all.filter((q) => q.step === k).map((q) => (
                    <div className="fd-qrow" key={q.id} style={{ opacity: q.show ? 1 : 0.5 }}>
                      <input className="fd-qlabel" value={q.label} aria-label="Question" onChange={(e) => setQ(q.id, { label: e.target.value })} />
                      {q.locked ? <span className="fd-tag">Always asked</span> : (
                        <>
                          <button type="button" className="fd-tag" aria-pressed={q.req} onClick={() => setQ(q.id, { req: !q.req })}>{q.req ? 'Required' : 'Optional'}</button>
                          <Switch on={q.show} label={`Show ${q.label}`} onClick={() => setQ(q.id, { show: !q.show })} />
                        </>
                      )}
                    </div>
                  ))}
                </div>
              ))}

              {sub === 'designs' && (
                <>
                  <p className="fd-note">The cakes customers pick from in step 1. Turn one off when you can't make it right now.</p>
                  {DESIGNS.map(([k, n, o]) => (
                    <div className="fd-row" key={k}>
                      <span style={{ display: 'flex', gap: 12, alignItems: 'center' }}><img src={`/images/${k}.jpg`} alt="" style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover' }} /><span><b>{n}</b><small>{o}</small></span></span>
                      <Switch on={designOn[k] !== false} label={`Show ${n}`} onClick={() => setDesignOn({ ...designOn, [k]: designOn[k] === false })} />
                    </div>
                  ))}
                  <p className="fd-note">Add or swap photos in Website, Cake photos.</p>
                </>
              )}

              {sub === 'sizes' && (
                <>
                  <p className="fd-note">The starting price customers see for each size. Finish, extras and delivery add on top.</p>
                  {sizes.map(([n, p, sv, t], i) => (
                    <div className="fd-row" key={i}>
                      <input className="fd-qlabel" value={n} aria-label="Size name" onChange={(e) => setSizes(sizes.map((x, j) => (j === i ? [e.target.value, x[1], x[2], x[3]] : x)))} />
                      <span style={{ display: 'flex', gap: 8, alignItems: 'center', flex: 'none' }}>
                        <label className="fd-mini">serves<input inputMode="numeric" value={sv} style={{ width: 34 }} onChange={(e) => setSizes(sizes.map((x, j) => (j === i ? [x[0], x[1], Number(e.target.value.replace(/\D/g, '')), x[3]] : x)))} /></label>
                        <label className="fd-mini">from $<input inputMode="numeric" value={p} onChange={(e) => setSizes(sizes.map((x, j) => (j === i ? [x[0], Number(e.target.value.replace(/\D/g, '')), x[2], x[3]] : x)))} /></label>
                        <button type="button" className="fd-round sm" aria-label={`Remove ${n}`} onClick={() => setSizes(sizes.filter((_, j) => j !== i))}>×</button>
                      </span>
                    </div>
                  ))}
                  <button type="button" className="fd-btn sm" style={{ marginTop: 12 }} onClick={() => setSizes([...sizes, ['New size', 150, 20, 1]])}>Add a size</button>
                </>
              )}

              {sub === 'options' && (
                <>
                  <p className="fd-note">Shared by both forms. Flavors and fillings come from Website, Menu and hours. Set a price to charge extra, or leave it at $0.</p>
                  {['finishes', 'extras', 'diets', 'colors', 'occasions', 'budgets', 'heard'].map((src) => (
                    <OptList key={src} title={SRC_NAMES[src]} items={opts[src]} priced={['finishes', 'extras', 'diets'].includes(src)} color={src === 'colors'}
                      onChange={(items) => setOpts({ ...opts, [src]: items })} />
                  ))}
                </>
              )}

              {sub === 'rules' && (
                <>
                  <h3 className="fd-ed-h">Pickup and delivery</h3>
                  {zones.map(([n, p, on], i) => (
                    <div className="fd-row" key={n}>
                      <span><b>{n}</b></span>
                      <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        {i > 0 && <label className="fd-mini">$<input inputMode="numeric" value={p} onChange={(e) => setZones(zones.map((z, j) => (j === i ? [z[0], Number(e.target.value.replace(/\D/g, '')), z[2]] : z)))} /></label>}
                        <Switch on={on} label={`Offer ${n}`} onClick={() => setZones(zones.map((z, j) => (j === i ? [z[0], z[1], !z[2]] : z)))} />
                      </span>
                    </div>
                  ))}
                  <h3 className="fd-ed-h">Limits</h3>
                  {[['perDay', 'Custom cakes per day', ''], ['minServings', 'Smallest order', ' servings'], ['deposit', 'Deposit to book', '%']].map(([k, l, u]) => (
                    <div className="fd-row" key={k}>
                      <span><b>{l}</b></span>
                      <span className="fd-pm" style={{ alignItems: 'center' }}>
                        <button type="button" aria-label={`Less ${l}`} onClick={() => setRules({ ...rules, [k]: Math.max(1, rules[k] - (k === 'deposit' ? 10 : 1)) })}>−</button>
                        <b style={{ minWidth: 70, textAlign: 'center', fontSize: 14 }}>{rules[k]}{u}</b>
                        <button type="button" aria-label={`More ${l}`} onClick={() => setRules({ ...rules, [k]: Math.min(k === 'deposit' ? 100 : 999, rules[k] + (k === 'deposit' ? 10 : 1)) })}>+</button>
                      </span>
                    </div>
                  ))}
                  <p className="fd-note">Both forms follow these. Notice needed and days off are set in Website, Menu and hours.</p>
                </>
              )}

              {sub === 'words' && (
                <>
                  <h3 className="fd-ed-h">Top of the {form === 'design' ? 'pick a design' : 'build from scratch'} form</h3>
                  <textarea className="fd-in" rows={3} value={intro[form]} onChange={(e) => setIntro({ ...intro, [form]: e.target.value })} />
                  <h3 className="fd-ed-h">After they send it</h3>
                  <textarea className="fd-in" rows={3} value={thanks} onChange={(e) => setThanks(e.target.value)} />
                  <h3 className="fd-ed-h">Text they get with your quote</h3>
                  <textarea className="fd-in" rows={4} defaultValue={`Hi {name}, it's Frenchy! Your {cake} for {date} comes to {price}. A ${rules.deposit}% deposit holds your date. Want me to send the link?`} />
                  <p className="fd-note">Words in curly brackets fill in by themselves.</p>
                </>
              )}
            </div>
          </section>
          <div style={{ position: 'sticky', top: 16 }}>{preview}</div>
        </div>
      )}
    </div>
  );
}

function OptList({ title, items, priced, color, onChange }) {
  const [add, setAdd] = useState('');
  return (
    <div style={{ marginTop: 18 }}>
      <h3 className="fd-ed-h" style={{ marginTop: 0 }}>{title} <small>{items.length}</small></h3>
      <div className="fd-opts">
        {items.map(([n, v], i) => (
          <span className="fd-opt" key={n}>
            {color && <i className="sw" style={{ background: v }} />}
            {n}
            {priced && <label className="fd-mini">+$<input inputMode="numeric" value={v} aria-label={`Price for ${n}`} onChange={(e) => onChange(items.map((x, j) => (j === i ? [x[0], Number(e.target.value.replace(/\D/g, ''))] : x)))} /></label>}
            <button type="button" aria-label={`Remove ${n}`} onClick={() => onChange(items.filter((_, j) => j !== i))}>×</button>
          </span>
        ))}
        <form onSubmit={(e) => { e.preventDefault(); if (add.trim()) { onChange([...items, [add.trim(), color ? '#E8B4C3' : 0]]); setAdd(''); } }} className="fd-opt add">
          <input value={add} onChange={(e) => setAdd(e.target.value)} placeholder="Add one" aria-label={`Add to ${title}`} />
        </form>
      </div>
    </div>
  );
}

/* ================= Website ================= */
const START_SITE = {
  barOn: true, bar: 'Order online, pick up in Brooklyn. Delivery and setup across NYC.',
  headline: 'Custom cakes, made by hand in Brooklyn', button: 'Design your cake', hero: 'hero-peonies',
  best: [['tasting-box', 'Tasting Box', '65', true], ['sugar-peonies', 'Sugar Peonies', '20', true], ['sugar-rose', 'Sugar Rose Flower', '15', true], ['sweet-potato-pie', 'Sweet Potato Pie', '31.50', true], ['coconut-sweetbread', 'Coconut Sweetbread', '26.50', true], ['christmas-fruit-cake', 'Christmas Fruit Cake', '42', true], ['peach-pie', 'Peach Pie', '31.50', false]],
  sections: { scratch: true, occasions: true, reviews: true, tastings: true, faq: true, marquee: true },
  about: "Frenchy's is a Brooklyn cake studio making wedding tiers, sculpted showpieces and birthday cakes from scratch, with sugar flowers shaped by hand.",
  faq: [['How far ahead should I order?', 'As early as you can, especially for weddings. Short notice is often doable, so send your request anyway.'], ['How does pricing work?', 'Every cake is quoted on its own. Tell us your design, servings and budget, and Frenchy will text a quote.'], ['Do you deliver?', 'Yes, across New York City, with setup at your venue.'], ['Can you work around allergies?', 'We offer gluten-free, dairy-free, vegan, nut-free, halal and sugar-free cakes.']],
  address: '1333 Remsen Ave, Brooklyn, NY 11236', phone: '+1 (646) 248-1044', hours: 'Mon to Sat, 10am to 5pm', ig: '@frenchycakedesigns'
};
const SECTION_NAMES = { scratch: 'Build from scratch', occasions: 'Cakes for every occasion', reviews: 'Google reviews', tastings: 'Tastings', faq: 'Good to know (FAQ)', marquee: 'Scrolling banner' };
const HEROES = ['hero-peonies', 'sugar-flower-garden', 'red-rose-cascade', 'emerald-gold'];

export function Website({ setToast, catalog, setCatalog }) {
  const [s, setS] = useState(() => ({ ...START_SITE, ...SITE_DEFAULT, ...(read(KEYS.site) || {}) }));
  const [sub, setSub] = useState('top');
  const [changes, setChanges] = useState(0);
  const [device, setDevice] = useState(() => (window.innerWidth < 760 ? 'phone' : window.innerWidth < 1100 ? 'tablet' : 'desktop'));
  const set = (patch) => { setS({ ...s, ...patch }); setChanges((c) => c + 1); };
  const shopItems = (catalog || []).filter((c) => c.online);
  const best = shopItems.filter((c) => c.home).slice(0, 4).map((c) => [c.img || 'tasting-box', c.n, Number.isInteger(c.p) ? String(c.p) : c.p.toFixed(2)]);
  const setItem = (id, patch) => setCatalog(catalog.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  const publish = () => { const { best: _b, ...rest } = s; write(KEYS.site, rest); setChanges(0); setToast({ msg: 'Published. Your homepage is updated.', act: ['View site', () => window.open('/', '_blank')] }); };

  return (
    <div className="fd-fade">
      <div className="fd-head">
        <div>
          <h1 className="fd-h1">Website</h1>
          <p className="fd-sub">Change words, photos, prices and sections on frenchycakes.com. Nothing goes live until you hit publish.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <a className="fd-btn" href="/" target="_blank" rel="noreferrer">Open site ↗</a>
          {changes ? <BusyButton className="fd-btn primary" busyText="Publishing" onClick={publish}>{`Publish ${changes} change${changes > 1 ? 's' : ''}`}</BusyButton> : <button type="button" className="fd-btn" disabled style={{ opacity: 0.6 }}>All changes live</button>}
        </div>
      </div>

      <div className="fd-split" style={{ marginTop: 24, alignItems: 'start', gridTemplateColumns: 'minmax(300px,1fr) minmax(0,1.35fr)' }}>
        <section className="fd-box" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="fd-ed-tabs">
            {[['top', 'Top of page'], ['best', 'Bestsellers'], ['sections', 'Sections'], ['faq', 'FAQ'], ['shop', 'Shop info']].map(([k, l]) => <button key={k} type="button" aria-pressed={sub === k} onClick={() => setSub(k)}>{l}</button>)}
          </div>
          <div style={{ padding: '6px 20px 20px' }}>
            {sub === 'top' && (
              <>
                <h3 className="fd-ed-h" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>Announcement bar <Switch on={s.barOn} label="Show announcement bar" onClick={() => set({ barOn: !s.barOn })} /></h3>
                <input className="fd-in" value={s.bar} onChange={(e) => set({ bar: e.target.value })} disabled={!s.barOn} />
                <h3 className="fd-ed-h">Big headline</h3>
                <input className="fd-in" value={s.headline} onChange={(e) => set({ headline: e.target.value })} />
                <h3 className="fd-ed-h">Button</h3>
                <input className="fd-in" value={s.button} onChange={(e) => set({ button: e.target.value })} />
                <h3 className="fd-ed-h">Main photo</h3>
                <div className="fd-heroes">
                  {HEROES.map((h) => <button key={h} type="button" aria-pressed={s.hero === h} onClick={() => set({ hero: h })}><img src={`/images/${h}.jpg`} alt={h.replace(/-/g, ' ')} /></button>)}
                </div>
                <h3 className="fd-ed-h">About line</h3>
                <textarea className="fd-in" rows={3} value={s.about} onChange={(e) => set({ about: e.target.value })} />
              </>
            )}
            {sub === 'best' && (
              <>
                <p className="fd-note">Straight from your catalog. The first 4 switched on show on the homepage, and customers can add them to their order. Price changes go live right away.</p>
                {shopItems.map((c) => (
                  <div className="fd-row" key={c.id} style={{ opacity: c.home ? 1 : 0.5 }}>
                    <span style={{ display: 'flex', gap: 12, alignItems: 'center', minWidth: 0 }}>
                      {c.img ? <img src={`/images/${c.img}.jpg`} alt="" style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover', flex: 'none' }} /> : <span className="fd-av" style={{ width: 44, height: 44, borderRadius: 10 }}>{c.n[0]}</span>}
                      <input className="fd-qlabel" value={c.n} aria-label="Name" onChange={(e) => setItem(c.id, { n: e.target.value })} />
                    </span>
                    <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <label className="fd-mini">$<input value={c.p} aria-label={`Price for ${c.n}`} onChange={(e) => setItem(c.id, { p: Number(e.target.value.replace(/[^\d.]/g, '')) || 0 })} /></label>
                      <Switch on={!!c.home} label={`Show ${c.n} on the homepage`} onClick={() => setItem(c.id, { home: !c.home })} />
                    </span>
                  </div>
                ))}
              </>
            )}
            {sub === 'sections' && (
              <>
                <p className="fd-note">Hide a section without deleting it.</p>
                {Object.keys(SECTION_NAMES).map((k) => (
                  <div className="fd-row" key={k}><span><b>{SECTION_NAMES[k]}</b></span><Switch on={s.sections[k]} label={`Show ${SECTION_NAMES[k]}`} onClick={() => set({ sections: { ...s.sections, [k]: !s.sections[k] } })} /></div>
                ))}
              </>
            )}
            {sub === 'faq' && (
              <>
                {s.faq.map(([q, a], i) => (
                  <div key={i} style={{ padding: '12px 0', borderTop: i ? '1px solid #F6DDE4' : 0 }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input className="fd-in" style={{ fontWeight: 600 }} value={q} onChange={(e) => set({ faq: s.faq.map((f, j) => (j === i ? [e.target.value, f[1]] : f)) })} />
                      <button type="button" className="fd-round sm" aria-label="Remove question" onClick={() => set({ faq: s.faq.filter((_, j) => j !== i) })}>×</button>
                    </div>
                    <textarea className="fd-in" rows={2} style={{ marginTop: 6 }} value={a} onChange={(e) => set({ faq: s.faq.map((f, j) => (j === i ? [f[0], e.target.value] : f)) })} />
                  </div>
                ))}
                <button type="button" className="fd-btn sm" onClick={() => set({ faq: [...s.faq, ['New question', 'Your answer']] })}>Add a question</button>
              </>
            )}
            {sub === 'shop' && [['address', 'Address'], ['phone', 'Phone'], ['hours', 'Hours'], ['ig', 'Instagram']].map(([k, l]) => (
              <div key={k}><h3 className="fd-ed-h">{l}</h3><input className="fd-in" value={s[k]} onChange={(e) => set({ [k]: e.target.value })} /></div>
            ))}
          </div>
        </section>

        <div style={{ position: 'sticky', top: 16 }}>
          <div className="fd-prev-bar" style={{ marginBottom: 10, padding: 0 }}>
            <span style={{ fontSize: 13.5, color: '#8A4459' }}>Preview{changes ? ', not published yet' : ''}</span>
            <div className="fd-seg" style={{ flex: 'none' }}>{[['desktop', 'Computer'], ['tablet', 'iPad'], ['phone', 'Phone']].map(([k, l]) => <button key={k} type="button" aria-pressed={device === k} onClick={() => setDevice(k)}>{l}</button>)}</div>
          </div>
          <div className={'fd-site ' + device}>
            <div className="fd-site-in">
              {s.barOn && <div className="fs-bar">{s.bar}</div>}
              <div className="fs-head"><span className="fs-logo">FRENCHY<span className="fd-apos">’</span>S</span>{device !== 'phone' && <span className="fs-nav">Shop cakes · Build a cake · Weddings · Tastings · FAQ</span>}</div>
              <div className="fs-hero"><img src={`/images/${s.hero}.jpg`} alt="" /><div><h2>{s.headline}</h2><span className="fs-cta">{s.button}</span></div></div>
              <h3 className="fs-h">Bestsellers</h3>
              <div className="fs-best">{best.map(([img, n, p]) => <div key={img}><img src={`/images/${img}.jpg`} alt="" /><b>{n}</b><small>${p}</small></div>)}</div>
              {s.sections.scratch && <div className="fs-block">Build it from scratch</div>}
              <p className="fs-about">{s.about}</p>
              {s.sections.marquee && <div className="fs-marquee">MADE FROM SCRATCH · SUGAR FLOWERS BY HAND · DELIVERED ACROSS NYC</div>}
              {s.sections.occasions && <><h3 className="fs-h">Cakes for every occasion</h3><div className="fs-occ">{['red-rose-cascade', 'royal-crown', 'candy-drip'].map((k) => <img key={k} src={`/images/${k}.jpg`} alt="" />)}</div></>}
              {s.sections.reviews && <><h3 className="fs-h">Loved on Google</h3><div className="fs-rev">★★★★★ "Every year, more than one guest says it's the best red velvet they ever had."</div></>}
              {s.sections.tastings && <div className="fs-block">Taste it before you book it</div>}
              {s.sections.faq && <><h3 className="fs-h">Good to know</h3>{s.faq.map(([q]) => <div key={q} className="fs-faq">{q}</div>)}</>}
              <div className="fs-foot"><b>{s.address}</b><span>{s.phone} · {s.hours}</span><span>{s.ig}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
