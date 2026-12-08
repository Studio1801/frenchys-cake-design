// Google reviews, shared by the homepage review wall and the dashboard's Reviews page.
// The owner picks which ones show on the site, which one leads, and writes the replies.
import { KEYS, read, write } from './store.js';

export const GOOGLE_REVIEWS = [
  { id: 'grace', name: 'Grace A.', stars: 5, when: '2 days ago', tag: 'Baptism cake', text: 'The baptism cake was even prettier than the picture. Delivery and setup were perfect.', isNew: true },
  { id: 'marcus', name: 'Marcus B.', stars: 5, when: '1 week ago', tag: 'Graduation cake', text: 'Ordered a graduation cake on short notice and it was perfect. Will be back.', isNew: true },
  { id: 'darnell', name: 'Darnell H.', stars: 4, when: '3 weeks ago', tag: 'Number cake', text: 'Beautiful number cake and great taste. Pickup took a few minutes longer than planned.', isNew: true },
  { id: 'natia', name: 'Natia D.', stars: 5, when: '1 month ago', tag: 'Custom birthday cake', text: "I ordered a custom birthday cake for my daughter's 4th birthday party and the entire experience was 5+ stars. For a busy mom, it was so convenient to be able to order online within a few minutes. The service was incredible and I'm so happy to have found Frenchys Cake Designs! My daughter and all guests loved the cake. The design was beautiful and it was also delicious. I will be highly recommending to all friends and family. Thank you for this wonderful experience" },
  { id: 'victoria', name: 'Victoria B.', stars: 5, when: '2 months ago', tag: 'Custom cake', text: "From the time of the order to receiving it, everything was just an amazing experience. The taste of the cake was out of this world.. Customer service was very professional..I am ready to place another order and am definitely recommending anyone who needs a good tasting cake. Do not hesitate to contact Frenchy's Cake." },
  { id: 'sarah', name: 'Sarah B.', stars: 5, when: '2 months ago', tag: 'Pickup', text: 'Frenchy makes beautiful and delicious cakes! I live in Colorado and needed a cake for my kiddo who lives in nyc\u2026 the ordering and pickup was seamless. I highly recommend Frenchy - a pleasure to deal with.' },
  { id: 'teri', name: 'Teri R.', stars: 5, when: '3 months ago', tag: 'Custom birthday cake', text: 'Very pleased with the entire experience! I ordered a custom birthday cake from them! The attention to detail from the beginning of the order process to the actual cake was exemplary! Additionally the cake was really yummy! So happy we went with Frenchys! They are wonderful to deal with. Will definitely be back!' },
  { id: 'lindell', name: 'lindell Q.', stars: 5, when: '4 months ago', tag: 'Milestone birthday', text: 'When I needed a milestone birthday cake I gave him my colors and left the rest to him. He came up with this fabulous tall 8 tier cake to match my decor. I still get compliments on that cake. I will trust no one else to make my cakes.' },
  { id: 'sumbo', name: 'Sumbo O.', stars: 5, when: '5 months ago', tag: 'Red velvet', text: 'I have now ordered birthday cakes from Frenchy for my son\u2019s birthday for 4 years in a row. And every year, more than one guest comments it\u2019s the best red velvet they ever had. Definitely worth ordering' },
  { id: 'ritsuko', name: 'Ritsuko B.', stars: 5, when: '6 months ago', tag: 'Made from a photo', text: 'I ordered a custom-made cake for my daughter\u2019s birthday. They made the cake exactly as I had hoped, based on the photo I provided.I\u2019m very happy with the result! Ordering, payment, and communication through the website were smooth and convenient. They also offer a wide variety of cake flavors.' },
  { id: 'lina', name: 'Lina T.', stars: 5, when: '7 months ago', tag: 'Repeat customer', text: 'Unbelievable cake - perfectly designed and incredibly delicious. Have used Frenchy for all of my kids birthday cakes for years, they are masterpieces' },
  { id: 'maria', name: 'Maria M.', stars: 5, when: '8 months ago', tag: 'Delivery', text: 'Birthday girl LOVED it! Incredibly cute shark cake that looked exactly like the picture I sent in. She was very prompt with her responses and made sure every step of the delivery went well. Great experience.' },
  { id: 'marianne', name: 'Marianne Z.', stars: 5, when: '9 months ago', tag: 'Delivery', text: 'The design was amazing, and what I loved the most was the communication process. The shop owner is always there, which I could text and call at any time. We had some trouble setting the delivery address and received lots of help from the shop.' },
];

const DEFAULT_STATE = {
  hidden: ['grace', 'marcus', 'darnell'],
  pinned: 'natia',
  replies: {
    victoria: 'Thank you Victoria! It was a joy to make, and we cannot wait for the next one.',
    darnell: 'Thank you Darnell, and sorry about the wait. Next time it will be boxed and ready.',
    sumbo: 'Four years in a row! Thank you Sumbo, see you for year five.'
  },
  showReplies: true
};

export function reviewState() {
  const s = read(KEYS.reviews) || {};
  return { ...DEFAULT_STATE, ...s, replies: { ...DEFAULT_STATE.replies, ...(s.replies || {}) } };
}
export const saveReviews = (next) => write(KEYS.reviews, next);

// What the homepage shows: visible reviews, the pinned one first, with replies if turned on.
export function siteReviews() {
  const st = reviewState();
  const list = GOOGLE_REVIEWS.filter((r) => !st.hidden.includes(r.id));
  list.sort((a, b) => (b.id === st.pinned) - (a.id === st.pinned));
  return list.map((r) => ({ ...r, reply: st.showReplies && st.replies[r.id] ? st.replies[r.id] : null }));
}
