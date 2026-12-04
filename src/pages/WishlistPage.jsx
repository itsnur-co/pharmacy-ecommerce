import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import { useWishlist } from '../context/WishlistContext'
import { useNav } from '../context/NavContext'
import { products } from '../data/products'

export default function WishlistPage() {
  const { ids } = useWishlist()
  const { go } = useNav()
  const wished = products.filter((p) => ids.includes(p.id))
  return (
    <PageShell>
      <main className="page">
        <h1 className="page-title">Your wishlist</h1>
        {wished.length === 0 ? (
          <div className="success-wrap">
            <p className="muted">Nothing saved yet. Tap the heart on any product to keep it here for later.</p>
            <button className="add-btn grow" onClick={() => go('home')}>Browse products</button>
          </div>
        ) : (
          <div className="grid tight">
            {wished.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </main>
    </PageShell>
  )
}
