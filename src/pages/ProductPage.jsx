import { useState } from 'react'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useNav } from '../context/NavContext'
import { HeartIcon, Stars, BoxIcon, TruckIcon, ShieldIcon, ReturnIcon, CardIcon } from '../components/icons'
import Price from '../components/Price'
import { products, categories } from '../data/products'

const DESCRIPTIONS = {
  medicine: 'Sourced from DGDA-registered distributors and stored under pharmacist supervision. Check the expiry date on delivery and keep away from children.',
  vitamins: 'A daily supplement to support your routine. Supplements support a balanced diet and are not a substitute for medical treatment.',
  'personal-care': 'Dermatologically gentle and suitable for everyday use. Stop use if irritation occurs and consult a pharmacist if symptoms continue.',
  'baby-care': 'Soft, breathable and gentle on newborn skin. Change frequently to keep your baby dry, comfortable and rash free.',
  devices: 'Clinically tested accuracy with a simple one-touch operation. Comes with a user manual and standard warranty support.',
  'first-aid': 'Essential supplies for cuts, burns and minor injuries at home, office or on the road. Restock used items after every use.',
}

export default function ProductPage({ product }) {
  const { add, setQty, items, fly } = useCart()
  const { toggle, has } = useWishlist()
  const { go } = useNav()
  const [qty, setLocalQty] = useState(1)
  if (!product) return null

  const catName = (categories.find((c) => c.id === product.category) || {}).name || product.category
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const discount = product.oldPrice > product.price ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const wished = has(product.id)

  const addMany = () => {
    const found = items.find((i) => i.product.id === product.id)
    if (found) setQty(product.id, found.qty + qty)
    else if (qty === 1) add(product)
    else { add(product); setQty(product.id, qty) }
  }

  return (
    <PageShell>
      <main className="page">
        <nav className="crumb">
          <button onClick={() => go('home')}>Home</button>
          <span>/</span>
          <span>{catName}</span>
          <span>/</span>
          <span className="crumb-here">{product.name}</span>
        </nav>

        <div className="pd-wrap">
          <div className="pd-visual">
            {product.img ? <img src={product.img} alt={product.name} /> : <span>{product.name.charAt(0)}</span>}
            {product.tag && <span className="tag">{product.tag}</span>}
            <button className={wished ? 'wish-btn active big' : 'wish-btn big'} onClick={() => toggle(product.id)}>
              <HeartIcon filled={wished} />
            </button>
          </div>

          <div className="pd-info">
            <p className="brand">{product.brand}</p>
            <h1 className="pd-name">{product.name}</h1>
            <p className="pd-unit">{product.unit} · {catName}</p>
            <p className="pd-rating"><strong>{product.rating}/5</strong><Stars rating={product.rating} size={15} /><span className="rate-link">({product.reviews || 0} Ratings)</span></p>
            <p className="stock-row"><BoxIcon /> Stock: Available</p>

            <div className="pd-price">
              <span className="pd-amount"><Price value={product.price} /></span>
              {product.oldPrice > product.price && <><span className="old"><Price value={product.oldPrice} /></span><span className="off-ribbon">{Math.round((1 - product.price / product.oldPrice) * 100)}% OFF</span></>}
              {discount > 0 && <span className="save">Save {discount}%</span>}
            </div>

            {product.rx && (
              <p className="rx-note">Prescription required. Upload your prescription at checkout or after ordering, our pharmacist will call to verify before dispatch.</p>
            )}

            <div className="pd-actions">
              <div className="qty big">
                <button onClick={() => setLocalQty(Math.max(1, qty - 1))}>-</button>
                <span>{qty}</span>
                <button onClick={() => setLocalQty(qty + 1)}>+</button>
              </div>
              <button className="add-btn grow" onClick={(e) => { const img = document.querySelector('.pd-visual img'); if (img) fly(img.src, img.getBoundingClientRect()); addMany() }}>Add to Cart</button>
              <button className="buy-btn" onClick={() => { addMany(); go('checkout') }}>Buy Now</button>
            </div>

            <ul className="pd-meta">
              <li><TruckIcon size={18} /><span><strong>Delivery</strong> Same day inside Dhaka, 24–48h nationwide</span></li>
              <li><ShieldIcon size={18} /><span><strong>Genuine</strong> 100% genuine, sourced from authorised distributors</span></li>
              <li><ReturnIcon size={18} /><span><strong>Returns</strong> Easy replacement for damaged or wrong items</span></li>
              <li><CardIcon size={18} /><span><strong>Payment</strong> bKash, Nagad, card or cash on delivery</span></li>
            </ul>
          </div>
        </div>

        <section className="pd-about">
          <h2>About this product</h2>
          <p>{DESCRIPTIONS[product.category] || DESCRIPTIONS.medicine}</p>
          <table className="pd-table">
            <tbody>
              <tr><th>Brand</th><td>{product.brand}</td></tr>
              <tr><th>Pack size</th><td>{product.unit}</td></tr>
              <tr><th>Category</th><td>{catName}</td></tr>
              <tr><th>Prescription</th><td>{product.rx ? 'Required' : 'Not required'}</td></tr>
            </tbody>
          </table>
        </section>

        {related.length > 0 && (
          <section className="pd-related">
            <h2>Related products</h2>
            <div className="grid tight">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </main>
    </PageShell>
  )
}
