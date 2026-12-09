import { useMemo, useState } from 'react'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'

export default function ShopPage({ category: initialCategory = 'all' }) {
  const [category, setCategory] = useState(initialCategory)
  const active = categories.find((c) => c.id === category) || categories[0]
  const items = useMemo(
    () => (category === 'all' ? products : products.filter((p) => p.category === category)),
    [category],
  )
  return (
    <PageShell>
      <main className="page">
        <p className="kicker">Shop</p>
        <h1 className="page-title">{active.name}</h1>
        <p className="muted">{items.length} products</p>
        <div className="shop-cats">
          {categories.map((c) => (
            <button key={c.id} className={category === c.id ? 'active' : ''} onClick={() => setCategory(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
        {items.length === 0 ? (
          <p className="empty">No products in this category yet.</p>
        ) : (
          <div className="grid tight">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </main>
    </PageShell>
  )
}
