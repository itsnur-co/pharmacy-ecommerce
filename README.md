# Pharmacy E-Commerce Demo

A demo online pharmacy storefront built with **React.js** (Vite). Product catalog with categories and search, product cards with pricing and ratings, prescription flags, and a working cart with a slide-in drawer and demo checkout.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `src/data/products.js` — sample catalog data (replace with a real API later)
- `src/context/CartContext.jsx` — cart state (add, remove, quantity, totals)
- `src/components/` — Header, ProductCard, CartDrawer
- `src/pages/HomePage.jsx` — storefront page with hero, category filter and product grid

## Roadmap ideas

- Product details page and routing (React Router)
- Prescription upload flow for Rx items
- Checkout form, order placement and order tracking UI
- Admin panel for products and orders
