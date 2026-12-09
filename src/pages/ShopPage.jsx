import { useMemo, useState } from 'react'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import { useNav } from '../context/NavContext'
import { categories, products } from '../data/products'

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'popular', label: 'Most Popular' },
  { id: 'rating', label: 'Top Rated' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'discount', label: 'Discount' },
  { id: 'name', label: 'Name: A to Z' },
]

const RX_OPTIONS = [
  { id: 'all', label: 'All products' },
  { id: 'rx', label: 'Prescription required' },
  { id: 'otc', label: 'No prescription needed' },
]

const discountPct = (p) => (p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0)

export default function ShopPage({ category: initialCategory = 'all' }) {
  const { go } = useNav()
  const [category, setCategory] = useState(initialCategory)
  const [sort, setSort] = useState('featured')
  const [brands, setBrands] = useState([])
  const [rx, setRx] = useState('all')

  const active = categories.find((c) => c.id === category) || categories[0]

  const counts = useMemo(() => {
    const map = { all: products.length }
    for (const p of products) map[p.category] = (map[p.category] || 0) + 1
    return map
  }, [])

  const inCategory = useMemo(
    () => (category === 'all' ? products : products.filter((p) => p.category === category)),
    [category],
  )

  const brandOptions = useMemo(() => {
    const map = new Map()
    for (const p of inCategory) map.set(p.brand, (map.get(p.brand) || 0) + 1)
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))
  }, [inCategory])

  const items = useMemo(() => {
    const filtered = inCategory.filter(
      (p) =>
        (brands.length === 0 || brands.includes(p.brand)) &&
        (rx === 'all' || (rx === 'rx' ? p.rx : !p.rx)),
    )
    const list = [...filtered]
    switch (sort) {
      case 'popular':
        list.sort((a, b) => b.reviews - a.reviews)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
        break
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'discount':
        list.sort((a, b) => discountPct(b) - discountPct(a))
        break
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        break
    }
    return list
  }, [inCategory, brands, rx, sort])

  const filtersActive = brands.length > 0 || rx !== 'all'

  const pickCategory = (id) => {
    setCategory(id)
    setBrands([])
    setRx('all')
  }

  const toggleBrand = (brand) =>
    setBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]))

  const clearFilters = () => {
    setBrands([])
    setRx('all')
  }

  return (
    <PageShell>
      <main className="page shop-page">
        <nav className="crumbs" aria-label="Breadcrumb">
          <button onClick={() => go('home')}>Home</button>
          <span aria-hidden="true">/</span>
          <button onClick={() => pickCategory('all')}>Shop</button>
          <span aria-hidden="true">/</span>
          <span className="crumb-current">{active.name}</span>
        </nav>
        <p className="kicker">Shop</p>
        <h1 className="page-title">{active.name}</h1>

        <div className="shop-cats">
          {categories.map((c) => (
            <button key={c.id} className={category === c.id ? 'active' : ''} onClick={() => pickCategory(c.id)}>
              {c.name}
            </button>
          ))}
        </div>

        <div className="shop-layout">
          <aside className="shop-side">
            <div className="side-group">
              <h3 className="side-title">Categories</h3>
              <ul className="cat-list">
                {categories.map((c) => (
                  <li key={c.id}>
                    <button
                      className={category === c.id ? 'cat-item active' : 'cat-item'}
                      onClick={() => pickCategory(c.id)}
                    >
                      <span>{c.name}</span>
                      <span className="cat-count">{counts[c.id] || 0}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="side-group">
              <h3 className="side-title">Brand</h3>
              {brandOptions.map(([brand, n]) => (
                <label key={brand} className="check-row">
                  <input type="checkbox" checked={brands.includes(brand)} onChange={() => toggleBrand(brand)} />
                  <span className="check-name">{brand}</span>
                  <span className="cat-count">{n}</span>
                </label>
              ))}
            </div>

            <div className="side-group">
              <h3 className="side-title">Prescription</h3>
              {RX_OPTIONS.map((o) => (
                <label key={o.id} className="check-row">
                  <input type="radio" name="rx-filter" checked={rx === o.id} onChange={() => setRx(o.id)} />
                  <span className="check-name">{o.label}</span>
                </label>
              ))}
            </div>

            {filtersActive && (
              <button className="clear-filters" onClick={clearFilters}>
                Clear all filters
              </button>
            )}
          </aside>

          <div className="shop-main">
            <div className="shop-toolbar">
              <p className="muted">
                Showing <strong>{items.length}</strong> of {inCategory.length} products
                {category !== 'all' ? <> in <strong>{active.name}</strong></> : null}
              </p>
              <label className="sort-wrap">
                Sort by
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {items.length === 0 ? (
              <div className="empty">
                <p>No products match the selected filters.</p>
                {filtersActive && (
                  <button className="clear-filters" onClick={clearFilters}>
                    Clear all filters
                  </button>
                )}
              </div>
            ) : (
              <div className="grid tight">
                {items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </PageShell>
  )
}
