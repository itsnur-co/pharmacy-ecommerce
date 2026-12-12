// Central base URL for every image/logo on the site.
//
// All image paths in code are written relative to the public/ folder,
// e.g. asset('images/products/p1.webp') or asset('logos/payment/bkash.png').
// They are resolved against ASSET_BASE, so moving images to another
// host/CDN later means changing ONE place:
//
//   VITE_ASSET_BASE=https://cdn.example.com/assets   (in .env, then rebuild)
//
// The folder structure under the new base must mirror public/
// (images/products/..., logos/payment/..., etc.).
// Without the env var, images are served from this site's own base path.
const rawBase = import.meta.env.VITE_ASSET_BASE ?? import.meta.env.BASE_URL ?? '/'

export const ASSET_BASE = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export function asset(path) {
  if (!path) return path
  // Absolute/external URLs pass through untouched.
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return ASSET_BASE + path.replace(/^\//, '')
}
