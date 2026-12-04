import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { add } = useCart()
  return (
    <div className="card">
      <div className="card-img">{product.name.charAt(0)}</div>
      {product.tag && <span className="tag">{product.tag}</span>}
      <div className="card-body">
        <p className="brand">{product.brand}</p>
        <h3>{product.name}</h3>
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
