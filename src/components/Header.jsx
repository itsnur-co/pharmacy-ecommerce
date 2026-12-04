import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { useNav } from '../context/NavContext'

export default function Header({ query, setQuery, onCartOpen, onUpload }) {
  const { count } = useCart()
  const { user, logout } = useAuth()
  const { count: wishCount } = useWishlist()
  const { go } = useNav()
  return (
    <header className="header">
      <button className="logo" onClick={() => go('home')}>Medi<span>Store</span></button>
      {setQuery && (
        <input
          className="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by brand, generic name or manufacturer..."
        />
      )}
      <div className="header-actions">
        <button className="link-btn" onClick={() => go('wishlist')}>
          Wishlist{wishCount > 0 && <span className="mini-badge">{wishCount}</span>}
        </button>
        {onUpload && <button className="upload-btn" onClick={onUpload}>Upload Prescription</button>}
        {user ? (
          <button className="link-btn" onClick={logout}>{user.name} · Log out</button>
        ) : (
          <button className="link-btn" onClick={() => go('login')}>Log in</button>
        )}
        <button className="cart-btn" onClick={onCartOpen}>
          Cart {count > 0 && <span className="badge">{count}</span>}
        </button>
      </div>
    </header>
  )
}
