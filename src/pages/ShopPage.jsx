import { useMemo, useState } from 'react'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import { useNav } from '../context/NavContext'
import { categories, products } from '../data/products'
import {
  GridIcon, PillIcon, ZapIcon, DropletIcon, BottleIcon, PulseIcon, AidIcon,
  HeartIcon, SparklesIcon, SmileIcon, LeafIcon, BandageIcon, HomeIcon,
} from '../components/icons'

const CAT_ICONS = {
  all: GridIcon,
  medicine: PillIcon,
  vitamins: ZapIcon,
  'personal-care': DropletIcon,
  'baby-care': BottleIcon,
  devices: PulseIcon,
  'first-aid': AidIcon,
  'diabetes-care': HeartIcon,
  'skin-care': SparklesIcon,
  'dental-care': SmileIcon,
  herbal: LeafIcon,
  surgical: BandageIcon,
  'home-care': HomeIcon,
}

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'popular', label: 'Most Popular' },
  { id: 'rating', label: 'Top Rated' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'discount', label: 'Discount: High to Low' },
  { id: 'name', label: 'Name: A to Z' },
]

const PRICE_OPTIONS = [
  { id: 'all', label: 'All prices', test: () => true },
  { id: 'u500', label: 'Under ৳500', test: (p) => p.price < 500 },
  { id: '500-1000', label: '৳500 – ৳1,000', test: (p) => p.price >= 500 && p.price <= 1000 },
  { id: '1000-2000', label: '৳1,000 – ৳2,000', test: (p) => p.price > 1000 && p.price <= 2000 },
  { id: 'o2000', label: 'Over ৳2,000', test: (p) => p.price > 2000 },
]

const DISCOUNT_OPTIONS = [
  { value: 0, label: 'All discounts' },
  { value: 10, label: '10% and above' },
  { value: 20, label: '20% and above' },
  { value: 30, label: '30% and above' },
  { value: 40, label: '40% and above' },
  { value: 50, label: '50% and above' },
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
  const [price, setPrice] = useState('all')
  const [discount, setDiscount] = useState(0)
  const [brandQuery, setBrandQuery] = useState('')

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

  const visibleBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase()
    return q ? brandOptions.filter(([b]) => b.toLowerCase().includes(q)) : brandOptions
  }, [brandOptions, brandQuery])

  const items = useMemo(() => {
    const priceTest = (PRICE_OPTIONS.find((o) => o.id === price) || PRICE_OPTIONS[0]).test
    const filtered = inCategory.filter(
      (p) =>
        (brands.length === 0 || brands.includes(p.brand)) &&
        (rx === 'all' || (rx === 'rx' ? p.rx : !p.rx)) &&
        priceTest(p) &&
        discountPct(p) >= discount,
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
  }, [inCategory, brands, rx, price, discount, sort])

  const filtersActive = brands.length > 0 || rx !== 'all' || price !== 'all' || discount > 0

  const resetFilters = () => {
    setBrands([])
    setRx('all')
    setPrice('all')
    setDiscount(0)
    setBrandQuery('')
  }

  const pickCategory = (id) => {
    setCategory(id)
    resetFilters()
  }

  const clearAll = () => {
    setCategory('all')
    resetFilters()
  }

  const toggleBrand = (brand) =>
    setBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]))

  return (
    <PageShell>
      <main className="page shop-page shop-v3">
        <nav className="crumbs" aria-label="Breadcrumb">
          <button onClick={() => go('home')}>Home</button>
          <span aria-hidden="true">/</span>
          <button onClick={() => pickCategory('all')}>Shop</button>
          <span aria-hidden="true">/</span>
          <span className="crumb-current">{active.name}</span>
        </nav>
        <p className="kicker">Shop</p>
        <h1 className="page-title">{active.name}</h1>

        <div className="cat-tiles" role="tablist" aria-label="Categories">
          {categories.map((c) => {
            const Icon = CAT_ICONS[c.id] || GridIcon
            return (
              <button
                key={c.id}
                className={category === c.id ? 'cat-tile active' : 'cat-tile'}
                onClick={() => pickCategory(c.id)}
                aria-pressed={category === c.id}
              >
                <span className="tile-icon"><Icon size={26} /></span>
                <span className="tile-name">{c.name}</span>
              </button>
            )
          })}
        </div>

        <div className="shop-layout">
          <aside className="shop-side">
            <div className="filters-card">
              <div className="filters-head">
                <h2>Filters</h2>
                <button className="clear-all" onClick={clearAll}>Clear All</button>
              </div>

              <div className="side-group">
                <h3 className="side-title">Category</h3>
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
                <h3 className="side-title">Price</h3>
                {PRICE_OPTIONS.map((o) => (
                  <label key={o.id} className="check-row">
                    <input type="radio" name="price-filter" checked={price === o.id} onChange={() => setPrice(o.id)} />
                    <span className="check-name">{o.label}</span>
                  </label>
                ))}
              </div>

              <div className="side-group">
                <h3 className="side-title">Discount</h3>
                {DISCOUNT_OPTIONS.map((o) => (
                  <label key={o.value} className="check-row">
                    <input
                      type="radio"
                      name="discount-filter"
                      checked={discount === o.value}
                      onChange={() => setDiscount(o.value)}
                    />
                    <span className="check-name">{o.label}</span>
                  </label>
                ))}
              </div>

              <div className="side-group">
                <h3 className="side-title">Brands</h3>
                {brandOptions.length > 6 && (
                  <input
                    className="brand-search"
                    type="search"
                    placeholder="Search brands"
                    value={brandQuery}
                    onChange={(e) => setBrandQuery(e.target.value)}
                    aria-label="Search brands"
                  />
                )}
                {visibleBrands.map(([brand, n]) => (
                  <label key={brand} className="check-row">
                    <input type="checkbox" checked={brands.includes(brand)} onChange={() => toggleBrand(brand)} />
                    <span className="check-name">{brand}</span>
                    <span className="cat-count">{n}</span>
                  </label>
                ))}
                {visibleBrands.length === 0 && <p className="muted side-note">No brands match your search.</p>}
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
            </div>
          </aside>

          <div className="shop-main">
            <div className="shop-toolbar">
              <p className="muted">
                Showing <strong>{items.length}</strong> of {inCategory.length} products
                {category !== 'all' ? <> in <strong>{active.name}</strong></> : null}
              </p>
              <label className="sort-wrap">
                Sort by:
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
                <button className="clear-filters" onClick={clearAll}>
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="shop-grid">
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
