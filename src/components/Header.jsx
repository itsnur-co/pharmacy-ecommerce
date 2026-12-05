import { useMemo, useRef, useState } from 'react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { useNav } from '../context/NavContext'
import { products } from '../data/products'
import Price from './Price'

const HeartIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4z"/></svg>
)
const CartIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1.4"/><circle cx="19" cy="21" r="1.4"/><path d="M2.5 3h2l2.6 12.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L21.5 7H6"/></svg>
)
const UserIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
)
const RxIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
)
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
)
const TruckIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 5h12v11H2z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>
)

export default function Header({ query, setQuery, onCartOpen, onUpload }) {
  const { count } = useCart()
  const { ids } = useWishlist()
  const { user, logout } = useAuth()
  const { go, route } = useNav()
  const [localQuery, setLocalQuery] = useState('')
  const [open, setOpen] = useState(false)
  const blurTimer = useRef(null)

  const q = query !== undefined ? query : localQuery
  const updateQuery = (v) => {
    if (setQuery) setQuery(v)
    else setLocalQuery(v)
    setOpen(true)
  }

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return []
    return products
      .filter((p) => (p.name + ' ' + p.brand + ' ' + p.category).toLowerCase().includes(needle))
      .slice(0, 6)
  }, [q])

  const pick = (p) => {
    setOpen(false)
    go('product', { product: p })
  }

  const seeAll = () => {
    setOpen(false)
    if (route.name !== 'home') go('home')
  }

  return (
    <header className="header">
      <button className="logo" onClick={() => go('home')}>Medi<span>Store</span></button>
      <div className="search-wrap">
        <span className="search-icon"><SearchIcon /></span>
        <input
          className="search"
          placeholder="Search medicines, brands, health products…"
          value={q}
          onChange={(e) => updateQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => { blurTimer.current = setTimeout(() => setOpen(false), 150) }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') seeAll()
            if (e.key === 'Escape') setOpen(false)
          }}
        />
        {q && (
          <button className="search-clear" aria-label="Clear search" onMouseDown={(e) => { e.preventDefault(); updateQuery('') }}>×</button>
        )}
        <button className="search-go" onMouseDown={(e) => { e.preventDefault(); seeAll() }}>Search</button>
        {open && q.trim() && (
          <div className="search-drop" onMouseDown={() => clearTimeout(blurTimer.current)}>
            {results.length === 0 && <p className="search-none">No products found for "{q}"</p>}
            {results.map((p) => (
              <button key={p.id} className="search-item" onClick={() => pick(p)}>
                <img src={p.img} alt="" />
                <span className="search-item-text">
                  <strong>{p.name}</strong>
                  <small>{p.brand} · {p.unit}</small>
                </span>
                <span className="search-item-price"><Price value={p.price} /></span>
              </button>
            ))}
            {results.length > 0 && (
              <button className="search-all" onClick={seeAll}>See all results for "{q}"</button>
            )}
          </div>
        )}
      </div>
      <div className="header-actions">
        <button className="upload-btn" onClick={onUpload}><RxIcon /> Upload Prescription</button>
        <button className="icon-btn" onClick={() => go('track')} aria-label="Track Order" title="Track Order">
          <TruckIcon />
        </button>
        <button className="icon-btn" onClick={() => go('wishlist')} aria-label="Wishlist" title="Wishlist">
          <HeartIcon />
          {ids.length > 0 && <span className="icon-badge">{ids.length}</span>}
        </button>
        {user ? (
          <>
            <span className="account-chip" title={user.email}><UserIcon /> {user.name.split(' ')[0]}</span>
            <button className="link-btn" onClick={logout}>Log out</button>
          </>
        ) : (
          <button className="icon-btn" onClick={() => go('login')} aria-label="Account" title="Log in">
            <UserIcon />
          </button>
        )}
        <button className="icon-btn" data-cart-anchor onClick={onCartOpen} aria-label="Cart" title="Cart">
          <CartIcon />
          {count > 0 && <span className="icon-badge">{count}</span>}
        </button>
      </div>
    </header>
  )
}
