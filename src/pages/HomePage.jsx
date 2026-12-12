import { useEffect, useMemo, useRef, useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import CartDrawer from '../components/CartDrawer'
import UploadPrescription from '../components/UploadPrescription'
import SalePopup from '../components/SalePopup'
import { Brands, Footer } from '../components/Sections'
import { categories, products } from '../data/products'
import { asset } from '../lib/assets'
import { useNav } from '../context/NavContext'
import { PillIcon, GridIcon, LeafIcon, DropletIcon, BottleIcon, PulseIcon, AidIcon, ZapIcon, HeartIcon, SparklesIcon, SmileIcon, BandageIcon, HomeIcon, RxIcon, TruckIcon, ChevronLeftIcon, ChevronRightIcon, ArrowRightIcon } from '../components/icons'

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
import '../home.css'

const CAT_IMAGES = {
  medicine: asset('images/products/p3.webp'),
  vitamins: asset('images/products/p9.webp'),
  'personal-care': asset('images/products/p7.webp'),
  'baby-care': asset('images/products/p6.webp'),
  devices: asset('images/products/p10.webp'),
  'first-aid': asset('images/products/p8.webp'),
  'diabetes-care': asset('images/products/p4.webp'),
  'skin-care': asset('images/products/p12.webp'),
  'dental-care': asset('images/products/p2.webp'),
  herbal: asset('images/products/p5.webp'),
  surgical: asset('images/products/p1.webp'),
  'home-care': asset('images/products/p11.webp'),
}

const SLIDES = [
  { img: asset('images/banners/hero.webp'), dark: false, kicker: 'Online pharmacy · Bangladesh', title: 'Your health, delivered.', text: 'Genuine medicines, lab tests and doctor consultations in one place. Order in minutes, delivered to your door.', cta: 'shop' },
  { img: asset('images/banners/promo.webp'), dark: true, kicker: 'Winter wellness sale', title: 'Up to 30% off wellness essentials', text: 'Vitamins, supplements and everyday care from brands you trust, at honest prices.', cta: 'vitamins' },
  { img: asset('images/products/p1.webp'), dark: false, kicker: 'Prescription orders', title: 'Upload a prescription. We handle the rest.', text: 'Send a photo of your prescription and our licensed pharmacists prepare your order and call to confirm.', cta: 'upload' },
]

function RailSection({ id, kicker, title, count, onViewAll, children }) {
  const railRef = useRef(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const updateArrows = () => {
    const el = railRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    updateArrows()
    window.addEventListener('resize', updateArrows)
    return () => window.removeEventListener('resize', updateArrows)
  }, [])

  const scrollRail = (dir) => {
    const el = railRef.current
    if (el) el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <section className="section" id={id}>
      <p className="kicker">{kicker}</p>
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        <div className="head-actions">
          {count != null && <span className="see-all-static">{count} products</span>}
          {onViewAll && (
            <button className="see-all" onClick={onViewAll}>View All <ArrowRightIcon size={15} /></button>
          )}
          <div className="rail-arrows">
            <button className="rail-arrow" onClick={() => scrollRail(-1)} disabled={!canLeft} aria-label={'Scroll ' + title + ' left'}><ChevronLeftIcon /></button>
            <button className="rail-arrow" onClick={() => scrollRail(1)} disabled={!canRight} aria-label={'Scroll ' + title + ' right'}><ChevronRightIcon /></button>
          </div>
        </div>
      </div>
      <div className="rail" ref={railRef} onScroll={updateArrows}>
        {children}
      </div>
    </section>
  )
}

export default function HomePage() {
  const { go } = useNav()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6000)
    return () => clearInterval(t)
  }, [])

  const catnavRef = useRef(null)
  const scrollCatnav = (dir) => {
    const el = catnavRef.current
    if (el) el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.7), behavior: 'smooth' })
  }

  const searching = query.trim().length > 0
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return []
    return products.filter((p) => (p.name + ' ' + p.brand + ' ' + p.category).toLowerCase().includes(needle))
  }, [query])

  const topPicks = useMemo(() => products.filter((p) => p.rating >= 4.7), [])
  const carousels = useMemo(
    () =>
      categories
        .filter((c) => c.id !== 'all')
        .map((c) => ({ ...c, items: products.filter((p) => p.category === c.id) }))
        .filter((c) => c.items.length > 0),
    [],
  )

  const scrollToId = (id) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60)
  const pickCategory = (id) => {
    setCategory(id)
    setQuery('')
    scrollToId(id === 'all' ? 'categories' : 'cat-' + id)
  }
  const pickBrand = (key) => {
    setCategory('all')
    setQuery(key)
    scrollToId('results')
  }

  const slideAction = (cta) => {
    if (cta === 'upload') setUploadOpen(true)
    else if (cta === 'vitamins') pickCategory('vitamins')
    else scrollToId('categories')
  }

  const s = SLIDES[slide]

  return (
    <div>
     <div className="sticky-head">
      <Header query={query} setQuery={setQuery} onCartOpen={() => setCartOpen(true)} onUpload={() => setUploadOpen(true)} />

      <div className="catnav-wrap">
        <button className="catnav-arrow" onClick={() => scrollCatnav(-1)} aria-label="Scroll categories left"><ChevronLeftIcon /></button>
        <nav className="catnav" ref={catnavRef}>
        {categories.map((c) => {
          const Icon = CAT_ICONS[c.id]
          return (
            <button key={c.id} className={category === c.id ? 'active' : ''} onClick={() => pickCategory(c.id)}>
              {Icon && <Icon size={16} />}
              {c.name}
            </button>
          )
        })}
        <button onClick={() => setUploadOpen(true)}><RxIcon size={16} /> Upload Prescription</button>
        <button onClick={() => go('track')}><TruckIcon size={16} /> Track Order</button>
        </nav>
        <button className="catnav-arrow" onClick={() => scrollCatnav(1)} aria-label="Scroll categories right"><ChevronRightIcon /></button>
      </div>
     </div>

      <section className="hero-slider">
        <div className="hero-slide" key={slide}>
          {s.img && <img src={s.img} alt="" />}
          {s.img && <div className={s.dark ? 'hero-shade dark' : 'hero-shade'} />}
          <div className="hero-inner">
            <div className={s.dark ? 'hero-copy on-dark' : 'hero-copy'}>
              <p className="kicker">{s.kicker}</p>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <div className="hero-cta-row">
                <button className="btn-primary" onClick={() => slideAction(s.cta)}>
                  {s.cta === 'upload' ? 'Upload prescription' : s.cta === 'vitamins' ? 'Shop vitamins' : 'Shop medicines'}
                </button>
                <button className="btn-ghost" onClick={() => setUploadOpen(true)}>Upload Prescription</button>
              </div>
            </div>
          </div>
          <button className="hero-arrow left" onClick={() => setSlide((slide + SLIDES.length - 1) % SLIDES.length)} aria-label="Previous">‹</button>
          <button className="hero-arrow right" onClick={() => setSlide((slide + 1) % SLIDES.length)} aria-label="Next">›</button>
        </div>
        <div className="hero-dots">
          {SLIDES.map((_, i) => (
            <button key={i} className={i === slide ? 'active' : ''} onClick={() => setSlide(i)} aria-label={'Slide ' + (i + 1)} />
          ))}
        </div>
      </section>

      {searching ? (
        <section className="section" id="results">
          <p className="kicker">Search</p>
          <div className="section-head">
            <h2 className="section-title">Results for "{query.trim()}"</h2>
          </div>
          <main className="grid tight">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </main>
          {results.length === 0 && <p className="empty">No products match your search. Try a brand, generic name or category.</p>}
        </section>
      ) : (
        <>
          <section className="section" id="categories">
            <p className="kicker">Browse the shelves</p>
            <div className="section-head">
              <h2 className="section-title">Shop by category</h2>
            </div>
            <div className="cat-img-grid">
              {categories.filter((c) => c.id !== 'all').map((c) => (
                <button key={c.id} className={category === c.id ? 'cat-img-card active' : 'cat-img-card'} onClick={() => pickCategory(c.id)}>
                  <img src={CAT_IMAGES[c.id]} alt={c.name} loading="lazy" />
                  <span className="cat-img-meta">
                    <strong>{c.name}</strong>
                    <span>{products.filter((p) => p.category === c.id).length} products</span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          <RailSection kicker="Handpicked for you" title="Top picks" onViewAll={() => go('shop', { category: 'all' })}>
            {topPicks.map((p) => <ProductCard key={p.id} product={p} />)}
          </RailSection>

          {carousels.map((c) => (
            <RailSection id={'cat-' + c.id} key={c.id} kicker="Category" title={c.name} count={c.items.length} onViewAll={() => go('shop', { category: c.id })}>
              {c.items.map((p) => <ProductCard key={p.id} product={p} />)}
            </RailSection>
          ))}

          <Brands onBrand={pickBrand} />
        </>
      )}

      <Footer />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <UploadPrescription open={uploadOpen} onClose={() => setUploadOpen(false)} />
      <SalePopup onShop={() => scrollToId('categories')} />
    </div>
  )
}
