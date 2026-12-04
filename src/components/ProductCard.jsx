import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useNav } from '../context/NavContext'

export default function ProductCard({ product }) {
  const { add } = useCart()
  const { toggle, has } = useWishlist()
  const { go } = useNav()
  const wished = has(product.id)
  return (
    <div className="card">
      <button className="card-img" onClick={() => go('product', { product })} aria-label={product.name}>
        {product.img ? <img src={product.img} alt={product.name} loading="lazy" /> : product.name.charAt(0)}
      </button>
      {product.tag && <span className="tag">{product.tag}</span>}
      <button
        className={wished ? 'wish-btn active' : 'wish-btn'}
        onClick={() => toggle(product.id)}
        aria-label="Toggle wishlist"
      >
        {wished ? '♥' : '♡'}
      </button>
      <div className="card-body">
        <p className="brand">{product.brand}</p>
        <h3 className="card-name" onClick={() => go('product', { product })}>{product.name}</h3>
        <p className="unit">{product.unit}{product.rx ? ' · Prescription required' : ''}</p>
        <p className="rating">★ {product.rating}</p>
        <div className="price-row">
          <span className="price">৳{product.price}</span>
          {product.oldPrice > 0 && <span className="old">৳{product.oldPrice}</span>}
        </div>
        <button className="add-btn" onClick={() => add(product)}>Add to Cart</button>
      </div>
    </div>
  )
}
