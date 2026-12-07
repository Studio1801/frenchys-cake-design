# Frenchy's Cake Designs — website concept

A redesign concept for [Frenchy's Cake Designs](https://www.frenchycakes.com), a custom cake studio in Brooklyn, by Studio 1801.

- **`/`** — homepage with the four-step quote builder (design → customize → event → contact), Google reviews, and shop info.
- **`/studio`** — owner dashboard concept: incoming quote requests, this week's cakes, order status, menu and hours.

This is a front-end prototype. The site and the dashboard talk to each other in the same browser (see `src/store.js`): a cake request, shop order or Christmas preorder placed on the site shows up in the dashboard right away, and changes published from the dashboard (homepage text, prices, paused flavors, taking orders) show on the site. Swapping `store.js` for a real backend is the next step.

### Dashboard areas

This week, Inbox (email, text, Instagram), Orders (quote requests, all orders, calendar), Kitchen (kitchen board, bake plan), Counter (register, pickups, catalog), Payments (balances, payment links, refunds, payouts), Customers, Marketing (reviews, campaigns, Google), Financials, Holiday menu, Website (homepage, order form, menu and hours, cake photos) and Settings (connected apps, team, notifications). Press Command K to search, N for a new order.

Parts that need an outside account (Stripe, Instagram, Uber Direct, QuickBooks, Google Business, sending email) are shown working with demo data and marked as set up during onboarding.

## Run it

```bash
npm install
npm run dev
```

## Deploy

Import the repo in Vercel. It's detected as a Vite project — no settings needed (build: `npm run build`, output: `dist`).

## Still to do

- More cake photos (gallery designs marked "Photo coming", bestsellers, tasting box).
- Real prices and policies from Frenchy.
- Connect the quote form and dashboard to BakeStreet or a backend.

## Emailing customers from an order

Every order in `/studio` has an **Emails with [name]** section. Templates follow how Frenchy works:

| Stage | Templates |
| --- | --- |
| New request | Send quote (with the 50% deposit link), Question on the design, Suggest a change, Can't take it |
| Quote sent | Deposit reminder, Question, Suggest a change |
| Paid, baking | Pickup or delivery details, You're booked |
| Ready | Cake is ready, Pickup or delivery details |
| Picked up | Thank you and Google review |

1. A request comes in from the site and shows under **Needs you > Quote these**.
2. Frenchy sends the quote, or asks a question first. While he waits it sits under **Waiting on their reply**. When they reply it moves back with a "Replied" tag.
3. **Automatic messages** (This week tab) can email the quote, send the booked email when the deposit lands, nudge for the deposit after a day, send pickup or delivery details the day before, and send a thank you with the Google review link.
4. Every email in and out is saved on the order with time, subject and status.

### Going live with Resend

`MAIL_LIVE` is `false` in `src/components/Dashboard.jsx`, so emails are only saved, not sent.

1. Create a Resend account, verify the sending domain, and make an API key.
2. In Vercel > Project > Settings > Environment Variables add the keys from `.env.example`.
3. Set `MAIL_LIVE = true` and send the `x-dashboard-token` header in `post()`.
4. Redeploy. The dashboard calls `POST /api/send-order-email`.

Replies: `MAIL_REPLY_TO` sends replies to Frenchy's inbox. To show them inside the dashboard, use Resend inbound email and save them to an `order_messages` table (order_id, direction, template, subject, body, status, provider_id, created_at).
