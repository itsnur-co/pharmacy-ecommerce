import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useNav } from '../context/NavContext'
import { HeartIcon, RocketIcon, Stars } from './icons'
import Price from './Price'

export default function ProductCard({ product }) {
  const { add, fly } = useCart()
  const { toggle, has } = useWishlist()
  const { go } = useNav()
  const wished = has(product.id)
  const pct = product.oldPrice > product.price ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  return (
    <div className="card">
      <button className="card-img" onClick={() => go('product', { product })} aria-label={product.name}>
        {product.img ? <img src={product.img} alt={product.name} loading="lazy" /> : product.name.charAt(0)}
      </button>
      {pct > 0 ? (
        <span className="ribbon"><strong>{pct}%</strong><small>OFF</small></span>
      ) : (
        product.tag && <span className="tag">{product.tag}</span>
      )}
      <button
        className={wished ? 'wish-btn active' : 'wish-btn'}
        onClick={() => toggle(product.id)}
        aria-label="Toggle wishlist"
      >
        <HeartIcon filled={wished} />
      </button>
      <div className="card-body">
        <span className="delivery-pill"><span className="rocket-dot"><RocketIcon /></span>12-24 HOURS</span>
        <p className="brand">{product.brand}</p>
        <h3 className="card-name" onClick={() => go('product', { product })}>{product.name}</h3>
        <p className="unit">{product.unit}{product.rx ? ' · Prescription required' : ''}</p>
        <p className="stars-row"><Stars rating={product.rating} /><span className="rev-count">({product.reviews || 0})</span></p>
        <div className="card-foot">
          <div className="price-block">
            {pct > 0 && <span className="old"><Price value={product.oldPrice} /></span>}
            <span className="price"><Price value={product.price} /></span>
          </div>
          <button className="add-btn-card" onClick={(e) => { const img = e.currentTarget.closest('.card')?.querySelector('.card-img img'); if (img) fly(img.src, img.getBoundingClientRect()); add(product) }}>ADD</button>
        </div>
      </div>
    </div>
  )
}
