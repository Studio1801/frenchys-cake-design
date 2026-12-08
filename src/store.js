// Tiny bridge between the public site and the owner dashboard.
// Demo build: both sides talk through localStorage in the same browser.
// Production: swap these for API calls (Supabase or similar) without touching the UI.

export const KEYS = {
  incoming: 'frenchy-incoming', // requests and orders placed on the site, waiting for the dashboard
  site: 'frenchy-site', // homepage content published from the Website tab
  menu: 'frenchy-menu', // paused flavors and fillings, taking orders on or off
  catalog: 'frenchy-catalog', // shop items, shared by the register and the online shop
  holiday: 'frenchy-holiday', // holiday menu, shared with the site
  chatOut: 'frenchy-chat-out' // replies from the Inbox to website chat visitors
};

export function read(key, fallback = null) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (e) {
    return fallback;
  }
}

export function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('frenchy-store', { detail: { key } }));
  } catch (e) {
    /* storage off */
  }
}

// Site side: drop a new request, shop order or holiday preorder for the dashboard.
export function push(item) {
  const list = read(KEYS.incoming, []);
  list.push({ ...item, at: Date.now(), uid: 'w' + Date.now() + Math.random().toString(36).slice(2, 6) });
  write(KEYS.incoming, list);
}

// Dashboard side: take everything that arrived since last time.
export function drain() {
  const list = read(KEYS.incoming, []);
  if (list.length) write(KEYS.incoming, []);
  return list;
}

// Re-render when the other side (or another tab) changes something.
export function subscribe(fn) {
  const a = (e) => fn(e.key || (e.detail && e.detail.key));
  window.addEventListener('storage', a);
  window.addEventListener('frenchy-store', a);
  window.addEventListener('focus', a);
  return () => {
    window.removeEventListener('storage', a);
    window.removeEventListener('frenchy-store', a);
    window.removeEventListener('focus', a);
  };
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
