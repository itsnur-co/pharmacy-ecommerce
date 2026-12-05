import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import CartDrawer from '../components/CartDrawer'
import UploadPrescription from '../components/UploadPrescription'
import SalePopup from '../components/SalePopup'
import { ServiceCards, ConcernTiles, Steps, Collections, WhyUs, Doctors, LabTests, AppBanner, Faq, Footer, Brands } from '../components/Sections'
import { categories, products, productConcerns } from '../data/products'
import { PillIcon, GridIcon, LeafIcon, DropletIcon, BottleIcon, PulseIcon, AidIcon } from '../components/icons'

const CAT_ICONS = {
  all: GridIcon,
  medicine: PillIcon,
  vitamins: LeafIcon,
  'personal-care': DropletIcon,
  'baby-care': BottleIcon,
  devices: PulseIcon,
  'first-aid': AidIcon,
}
import '../home.css'

const CAT_IMAGES = {
  medicine: '/images/p3.webp',
  vitamins: '/images/p9.webp',
  'personal-care': '/images/p12.webp',
  'baby-care': '/images/p6.webp',
  devices: '/images/p10.webp',
  'first-aid': '/images/p8.webp',
}

const SLIDES = [
  { img: '/images/hero.webp', dark: false, kicker: 'Online pharmacy · Bangladesh', title: 'Your health, delivered.', text: 'Genuine medicines, lab tests and doctor consultations in one place. Order in minutes, delivered to your door.', cta: 'shop' },
  { img: '/images/promo.webp', dark: true, kicker: 'Winter wellness sale', title: 'Up to 30% off wellness essentials', text: 'Vitamins, supplements and everyday care from brands you trust, at honest prices.', cta: 'vitamins' },
  { img: null, dark: false, kicker: 'Prescription orders', title: 'Upload a prescription. We handle the rest.', text: 'Send a photo of your prescription and our licensed pharmacists prepare your order and call to confirm.', cta: 'upload' },
]

export default function HomePage() {
  const [category, setCategory] = useState('all')
  const [concern, setConcern] = useState(null)
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6000)
    return () => clearInterval(t)
  }, [])

  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === 'all' || p.category === category) &&
          (!concern || (productConcerns[p.id] || []).includes(concern)) &&
          (p.name + ' ' + p.brand).toLowerCase().includes(query.toLowerCase()),
      ),
    [category, concern, query],
  )

  const topPicks = useMemo(() => products.filter((p) => p.rating >= 4.7), [])
  const scrollToShop = () => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  const pickCategory = (id) => { setCategory(id); scrollToShop() }
  const pickBrand = (key) => { setCategory('all'); setConcern(null); setQuery(key); scrollToShop() }

  const slideAction = (cta) => {
    if (cta === 'upload') setUploadOpen(true)
    else if (cta === 'vitamins') pickCategory('vitamins')
    else scrollToShop()
  }

  const s = SLIDES[slide]

  return (
    <div>
      <Header query={query} setQuery={setQuery} onCartOpen={() => setCartOpen(true)} onUpload={() => setUploadOpen(true)} />

      <nav className="catnav">
        {categories.map((c) => {
          const Icon = CAT_ICONS[c.id]
          return (
            <button key={c.id} className={category === c.id ? 'active' : ''} onClick={() => pickCategory(c.id)}>
              {Icon && <Icon size={16} />}
              {c.name}
            </button>
          )
        })}
      </nav>

      <section className="hero-slider">
        <div className="hero-slide">
          {s.img && <img src={s.img} alt="" />}
          {s.img && <div className={s.dark ? 'hero-shade dark' : 'hero-shade'} />}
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
          <button className="hero-arrow left" onClick={() => setSlide((slide + SLIDES.length - 1) % SLIDES.length)} aria-label="Previous">‹</button>
          <button className="hero-arrow right" onClick={() => setSlide((slide + 1) % SLIDES.length)} aria-label="Next">›</button>
        </div>
        <div className="hero-dots">
          {SLIDES.map((_, i) => (
            <button key={i} className={i === slide ? 'active' : ''} onClick={() => setSlide(i)} aria-label={'Slide ' + (i + 1)} />
          ))}
        </div>
      </section>

      <div className="stat-chips">
        <div className="stat-chip"><strong>5,000+</strong><span>Medicines and health products</span></div>
        <div className="stat-chip"><strong>64</strong><span>Districts covered by delivery</span></div>
        <div className="stat-chip"><strong>4 hours</strong><span>Express delivery inside Dhaka</span></div>
        <div className="stat-chip"><strong>100%</strong><span>Genuine, pharmacist checked</span></div>
      </div>

      <section className="section">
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

      <section className="section">
        <p className="kicker">Handpicked for you</p>
        <div className="section-head">
          <h2 className="section-title">Top picks</h2>
          <button className="see-all" onClick={scrollToShop}>See all</button>
        </div>
        <div className="rail">
          {topPicks.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <Brands onBrand={pickBrand} />

      <section className="section" id="shop">
        <p className="kicker">The pharmacy</p>
        <div className="section-head">
          <h2 className="section-title">From the pharmacy</h2>
        </div>
        <nav className="cats inline">
          {categories.map((c) => {
            const Icon = CAT_ICONS[c.id]
            return (
              <button key={c.id} className={category === c.id ? 'active' : ''} onClick={() => setCategory(c.id)}>
                {Icon && <Icon size={16} />}
                {c.name}
              </button>
            )
          })}
        </nav>
        <main className="grid tight">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {visible.length === 0 && <p className="empty">No products match. Try another category, condition or search.</p>}
        </main>
      </section>

      <section className="promo-duo">
        <div className="promo-banner">
          <img src="/images/promo.webp" alt="" />
          <div className="promo-shade" />
          <div className="promo-copy">
            <p className="kicker">Wellness sale</p>
            <h2>Up to 30% off vitamins and supplements</h2>
            <p>Stock up on daily wellness essentials from trusted brands. Offer valid while stock lasts.</p>
            <button className="btn-primary" onClick={() => pickCategory('vitamins')}>Shop the sale</button>
          </div>
        </div>
        <div className="promo-banner">
          <img src="/images/promo2.webp" alt="" />
          <div className="promo-shade light" />
          <div className="promo-copy light">
            <p className="kicker">Baby &amp; mom care</p>
            <h2>Gentle care for moms and little ones</h2>
            <p>Diapers, lotions, wipes and everyday baby essentials from brands parents trust.</p>
            <button className="btn-primary" onClick={() => pickCategory('baby-care')}>Shop baby care</button>
          </div>
        </div>
      </section>

      <ServiceCards onUpload={() => setUploadOpen(true)} />
      <ConcernTiles active={concern} onPick={setConcern} />
      <Steps />
      <Collections />
      <Doctors />
      <LabTests />
      <WhyUs />
      <AppBanner />
      <Faq />
      <Footer />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <UploadPrescription open={uploadOpen} onClose={() => setUploadOpen(false)} />
      <SalePopup onShop={scrollToShop} />
    </div>
  )
}
