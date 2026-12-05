import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { useNav } from '../context/NavContext'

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
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
)

const TruckIcon = () => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 5h12v11H2v11H2z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>)
  )
  export default function Header({ query, setQuery, onCartOpen, onUpload }) {
  const { count } = useCart()
  const { ids } = useWishlist()
  const { user, logout } = useAuth()
  const { go } = useNav()

  return (
    <header className="header">
      <button className="logo" onClick={() => go('home')}>Medi<span>Store</span></button>
      <div className="search-wrap">
        <span className="search-icon"><SearchIcon /></span>
        <input className="search" placeholder="Search medicines, brands, health products…" value={query} onChange={(e) => setQuery(e.target.value)} />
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
