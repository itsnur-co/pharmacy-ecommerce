import { useMemo, useRef, useState } from 'react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { useNav } from '../context/NavContext'
import { products } from '../data/products'
import Price from './Price'
import { CartIcon, HeartIcon, RxIcon, SearchIcon, TruckIcon, UserIcon } from './icons'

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
     <div className="header-inner">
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
        {open && !q.trim() && (
          <div className="search-drop" onMouseDown={(e) => { e.preventDefault(); clearTimeout(blurTimer.current) }}>
            <div className="search-pop">
              <p className="search-pop-title">Popular right now</p>
              <div className="pop-chips">
                {POPULAR.map((term) => (
                  <button key={term} className="pop-chip" onMouseDown={(e) => { e.preventDefault(); updateQuery(term) }}>{term}</button>
                ))}
              </div>
            </div>
          </div>
        )}
        {open && q.trim() && (
          <div className="search-drop" onMouseDown={(e) => { e.preventDefault(); clearTimeout(blurTimer.current) }}>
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
        <button className="h-action" onClick={() => go('track')} aria-label="Track Order" title="Track Order">
          <TruckIcon />
          <small>Track</small>
        </button>
        <button className="h-action" onClick={() => go('wishlist')} aria-label="Wishlist" title="Wishlist">
          <HeartIcon />
          <small>Wishlist</small>
          {ids.length > 0 && <span className="icon-badge">{ids.length}</span>}
        </button>
        {user ? (
          <>
            <span className="account-chip" title={user.email}><UserIcon /> {user.name.split(' ')[0]}</span>
            <button className="link-btn" onClick={logout}>Log out</button>
          </>
        ) : (
          <button className="h-action" onClick={() => go('login')} aria-label="Account" title="Log in">
            <UserIcon />
            <small>Login</small>
          </button>
        )}
        <button className="h-action" data-cart-anchor onClick={onCartOpen} aria-label="Cart" title="Cart">
          <CartIcon />
          <small>Cart</small>
          {count > 0 && <span className="icon-badge">{count}</span>}
        </button>
      </div>
     </div>
    </header>
  )
}

const POPULAR = ['Paracetamol', 'Vitamin C', 'Omron', 'Diaper', 'Glucometer', 'Sunscreen']
