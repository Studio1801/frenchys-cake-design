# Frenchy's Cake Designs — website concept

A redesign concept for [Frenchy's Cake Designs](https://www.frenchycakes.com), a custom cake studio in Brooklyn, by Studio 1801.

- **`/`** — homepage with the four-step quote builder (design → customize → event → contact), Google reviews, and shop info.
- **`/studio`** — owner dashboard concept: incoming quote requests, this week's cakes, order status, menu and hours.

This is a front-end prototype. The quote form and dashboard run on sample data and don't send anything yet; the next step is wiring requests into BakeStreet (Frenchy's current ordering system).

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
