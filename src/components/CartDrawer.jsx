import { useCart } from '../context/CartContext'
import { XIcon } from './icons'
import Price from './Price'
import { useNav } from '../context/NavContext'

export default function CartDrawer({ open, onClose }) {
  const { items, setQty, remove, total } = useCart()
  const { go } = useNav()
  if (!open) return null
  return (
    <div className="drawer-wrap">
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="drawer">
        <div className="drawer-head">
          <h2>Your Cart</h2>
          <button onClick={onClose} aria-label="Close"><XIcon /></button>
        </div>
        {items.length === 0 && <p className="empty">Your cart is empty.</p>}
        {items.map(({ product, qty }) => (
          <div className="cart-row" key={product.id}>
            <div>
              <p className="cart-name">{product.name}</p>
              <p className="cart-unit"><Price value={product.price} /> · {product.unit}</p>
            </div>
            <div className="qty">
              <button onClick={() => setQty(product.id, qty - 1)}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(product.id, qty + 1)}>+</button>
            </div>
            <button className="rm" onClick={() => remove(product.id)}>Remove</button>
          </div>
        ))}
        {items.length > 0 && (
          <>
            <div className="total-row"><span>Total</span><strong><Price value={total} /></strong></div>
            <button className="checkout-btn" onClick={() => { onClose(); go('checkout') }}>
              Proceed to Checkout
            </button>
          </>
        )}
      </aside>
    </div>
  )
}
