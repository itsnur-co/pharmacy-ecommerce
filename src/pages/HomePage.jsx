import { useMemo, useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import CartDrawer from '../components/CartDrawer'
import UploadPrescription from '../components/UploadPrescription'
import { TopBar, ServiceCards, CategoryGrid, ConcernTiles, Steps, Collections, WhyUs, Doctors, LabTests, AppBanner, Faq, Footer } from '../components/Sections'
import { categories, products, productConcerns } from '../data/products'

export default function HomePage() {
  const [category, setCategory] = useState('all')
  const [concern, setConcern] = useState(null)
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)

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

  const pickCategory = (id) => {
    setCategory(id)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <TopBar />
      <Header query={query} setQuery={setQuery} onCartOpen={() => setCartOpen(true)} onUpload={() => setUploadOpen(true)} />
      <section className="hero">
        <h1>Your health, delivered.</h1>
        <p>Genuine medicines, lab tests and doctor consultations in one place. Order in minutes, delivered to your door.</p>
        <button className="hero-cta" onClick={() => setUploadOpen(true)}>Upload your prescription</button>
      </section>

      <ServiceCards onUpload={() => setUploadOpen(true)} />
      <CategoryGrid active={category} onPick={pickCategory} />
      <ConcernTiles active={concern} onPick={setConcern} />

      <section className="section" id="shop">
        <p className="kicker">The pharmacy</p>
        <h2 className="section-title">From the pharmacy</h2>
        <nav className="cats inline">
          {categories.map((c) => (
            <button key={c.id} className={category === c.id ? 'active' : ''} onClick={() => setCategory(c.id)}>
              {c.name}
            </button>
          ))}
        </nav>
        <main className="grid tight">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {visible.length === 0 && <p className="empty">No products match. Try another category, condition or search.</p>}
        </main>
      </section>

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
    </div>
  )
}
