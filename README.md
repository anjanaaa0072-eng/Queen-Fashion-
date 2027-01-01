# Queen Studio — Online Fashion & Dress Boutique

An elegant, responsive e-commerce storefront for **Queen Studio**, showcasing evening gowns, cocktail & midi dresses, linen daywear, festive couture, curated accessories, and a made-to-measure bespoke tailoring service.

## Features

- Curated storefront with high-resolution editorial fashion photography
- Category filtering, live search, and sorting (Featured, New Arrivals, Price)
- Detailed Product View modal with shade swatches, size selection (`XS`–`XL`, `Custom`, `One Size`), and an interactive measurement size guide
- Slide-over Shopping Bag with complimentary shipping progress bar, quantity steppers, and local persistence (`localStorage`)
- Express Checkout supporting **Cash on Delivery** and **Card / Studio Invoice**, with instant order confirmation receipts
- Saved Wishlist and Order History views

## Local Development

```bash
npm install
npm run dev
```

## Publishing to GitHub & GitHub Pages

This repository is pre-configured with:
- `base: './'` in `vite.config.ts` so all bundled assets load correctly under any GitHub Pages subpath (`https://<username>.github.io/<repo>/`).
- GitHub Actions auto-deploy workflow in `.github/workflows/deploy.yml`.
- `gh-pages` installed with `npm run deploy` script for manual publishing.

### Option 1: Automatic Deploy via GitHub Actions (Recommended)
1. Push this repository to GitHub (branch `main`).
2. In your GitHub repo, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` automatically builds and publishes the live site.

### Option 2: Manual Deploy via `gh-pages`
```bash
npm run deploy
```

## AI Studio Development Prompt

See [`PROMPT.md`](./PROMPT.md) for the full, refined Google AI Studio prompt used to design and build Queen Studio.
