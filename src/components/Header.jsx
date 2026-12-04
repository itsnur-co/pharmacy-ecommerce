import { useCart } from '../context/CartContext'

export default function Header({ query, setQuery, onCartOpen, onUpload }) {
  const { count } = useCart()
  return (
    <header className="header">
      <div className="logo">Medi<span>Store</span></div>
      <input
        className="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by brand, generic name or manufacturer..."
      />
      <button className="upload-btn" onClick={onUpload}>Upload Prescription</button>
      <button className="cart-btn" onClick={onCartOpen}>
        Cart {count > 0 && <span className="badge">{count}</span>}
      </button>
    </header>
  )
}
