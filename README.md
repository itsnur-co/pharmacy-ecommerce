# Pharmacy E-Commerce Demo

A demo online pharmacy storefront built with **React.js** (Vite). Product catalog with categories and search, product cards with pricing and ratings, prescription flags, and a working cart with a slide-in drawer and demo checkout.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `src/data/products.js` — sample catalog data (replace with a real API later)
- `src/context/` — cart, auth, wishlist and navigation state
- `src/components/` — Header, ProductCard, CartDrawer, footer sections, icons
- `src/pages/` — Home, Shop, Product, Checkout, Wishlist, Auth, Track Order
- `src/index.css` / `src/home.css` — global and homepage styles
- `public/images/products/` — product photos (`p1.webp` … `p12.webp`)
- `public/images/banners/` — hero and promo banners
- `public/images/social/` — social icon PNGs (currently unused; footer uses inline SVG icons)
- `public/logos/brands/` — trusted-brand logos
- `public/logos/payment/` — payment method logos
- `public/logos/delivery/` — delivery partner logos

## Roadmap ideas

- Product details page and routing (React Router)
- Prescription upload flow for Rx items
- Checkout form, order placement and order tracking UI
- Admin panel for products and orders

## Image base URL (one place to change)

Every image/logo path in code goes through `asset()` from `src/lib/assets.js`,
written relative to `public/` — e.g. `asset('images/products/p1.webp')`,
`asset('logos/payment/bkash.png')`. Images live in organized folders under
`public/images/` (products, banners, social) and `public/logos/`
(brands, payment, delivery).

To serve all images from another host/CDN, set one env var and rebuild:

```bash
# .env
VITE_ASSET_BASE=https://cdn.example.com/assets
```

The folder structure under that base must mirror `public/`
(`images/products/...`, `logos/payment/...`). Without the env var, images
are served from this site's own base path. External absolute URLs
(e.g. doctor photos) pass through unchanged.
