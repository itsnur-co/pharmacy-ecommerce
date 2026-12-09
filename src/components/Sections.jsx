import { useEffect, useRef, useState } from 'react'
import { PillIcon, UploadIcon, DoctorIcon, LabIcon, StarIcon, HeartIcon, ZapIcon, FacebookIcon, YoutubeIcon, InstagramIcon, LinkedinIcon, AppleIcon, PlayIcon, ChevronLeftIcon, ChevronRightIcon } from './icons'
import Price from './Price'
import { services, concerns, collections, doctors, labTests, faqs } from '../data/products'

export function TopBar() {
  return (
    <div className="topbar">
      <span>Hotline: 09610 000000</span>
      <span>Same-day delivery inside Dhaka on orders before 3 PM</span>
      <span>100% genuine medicines</span>
    </div>
  )
}

export function ServiceCards({ onUpload }) {
  return (
    <section className="section">
      <p className="kicker">Every service</p>
      <h2 className="section-title">What do you need today?</h2>
      <div className="service-grid">
        {services.map((s) => (
          <button key={s.id} className="service-card" onClick={s.id === 'upload' ? onUpload : undefined}>
            <span className="service-icon">{{ pill: <PillIcon />, upload: <UploadIcon />, doctor: <DoctorIcon />, lab: <LabIcon /> }[s.icon]}</span>
            <span className="service-name">{s.title}</span>
            <span className="service-desc">{s.desc}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function CategoryGrid({ active, onPick }) {
  const cats = [
    { id: 'medicine', name: 'Medicine', note: 'Rx + OTC' },
    { id: 'vitamins', name: 'Vitamins & Supplements', note: 'Daily vitality' },
    { id: 'personal-care', name: 'Personal Care', note: 'Skin, hygiene, beauty' },
    { id: 'baby-care', name: 'Baby Care', note: 'Mom & baby essentials' },
    { id: 'devices', name: 'Health Devices', note: 'BP, glucose, thermometers' },
    { id: 'first-aid', name: 'First Aid', note: 'Emergency basics' },
  ]
  return (
    <section className="section">
      <p className="kicker">Shop by category</p>
      <h2 className="section-title">Everything your family needs</h2>
      <div className="cat-grid">
        {cats.map((c) => (
          <button key={c.id} className={`cat-card ${active === c.id ? 'active' : ''}`} onClick={() => onPick(c.id)}>
            <span className="cat-name">{c.name}</span>
            <span className="cat-note">{c.note}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function ConcernTiles({ active, onPick }) {
  return (
    <section className="section">
      <p className="kicker">Start with a symptom</p>
      <h2 className="section-title">Care by health condition</h2>
      <div className="chips">
        {concerns.map((c) => (
          <button key={c.id} className={`chip ${active === c.id ? 'active' : ''}`} onClick={() => onPick(active === c.id ? null : c.id)}>
            {c.name}
          </button>
        ))}
      </div>
    </section>
  )
}

export function Steps() {
  const steps = [
    { n: 1, t: 'Search', d: 'Find your medicine by brand, generic name or manufacturer. Prices are shown upfront.' },
    { n: 2, t: 'Upload prescription', d: 'For Rx items, upload a photo of your prescription. Licensed pharmacists verify it within minutes.' },
    { n: 3, t: 'Get home delivery', d: 'Same-day delivery inside Dhaka, 1 to 3 days nationwide. Pay by bKash, Nagad, card or cash.' },
  ]
  return (
    <section className="section">
      <p className="kicker">How it works</p>
      <h2 className="section-title">Order medicine in 3 easy steps</h2>
      <div className="steps">
        {steps.map((s) => (
          <div key={s.n} className="step">
            <span className="step-n">{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Collections() {
  return (
    <section className="section">
      <p className="kicker">Curated collections</p>
      <h2 className="section-title">For the season, for the family</h2>
      <div className="collections">
        {collections.map((c) => (
          <div key={c.id} className="collection-card">
            <p className="collection-count">The collection · {c.items} items</p>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function WhyUs() {
  const points = [
    { t: 'Licensed pharmacist team', d: 'Every order passes a clinical review by registered pharmacists before dispatch.' },
    { t: 'Fast home delivery', d: 'Same-day in Dhaka, nationwide in 1 to 3 days. Cold-chain bags for temperature-sensitive items.' },
    { t: 'Widest product range', d: '5,000+ products across medicine, devices, baby care, beauty and wellness.' },
    { t: 'Secure & flexible payment', d: 'bKash, Nagad, cards and cash on delivery, protected end to end.' },
    { t: 'Easy returns & support', d: 'Damaged or wrong item? Our care team resolves it within 24 hours.' },
  ]
  return (
    <section className="section">
      <p className="kicker">Why us</p>
      <h2 className="section-title">What you can count on, every order</h2>
      <div className="why-grid">
        {points.map((p) => (
          <div key={p.t} className="why-card">
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Doctors() {
  return (
    <section className="section">
      <p className="kicker">Meet the doctors</p>
      <h2 className="section-title">Find a doctor</h2>
      <div className="doc-grid">
        {doctors.map((d) => (
          <div key={d.id} className="doc-card">
            {d.img ? <img className="doc-photo" src={d.img} alt={d.name} /> : <div className="doc-avatar">{d.name.replace('Dr. ', '').charAt(0)}</div>}
            <h3>{d.name}</h3>
            <p className="doc-spec">{d.speciality} · <span className="rate-inline"><StarIcon size={12} /> {d.rating}</span></p>
            <p className="doc-hosp">{d.hospital}</p>
            <p className="doc-mode">{d.mode}</p>
            <div className="doc-foot">
              <span className="price"><Price value={d.fee} /></span>
              <button className="add-btn small" onClick={() => alert('Demo booking — connect the consultation flow here.')}>Book</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function LabTests() {
  return (
    <section className="section">
      <p className="kicker">Diagnostics</p>
      <h2 className="section-title">Common lab tests, compared by lab</h2>
      <div className="lab-grid">
        {labTests.map((t) => (
          <div key={t.id} className="lab-card">
            <h3>{t.name}</h3>
            <p className="lab-labs">Prices {t.labs} · home sample collection</p>
            <div className="price-row">
              <span className="price"><Price value={t.price} /></span>
              <span className="old"><Price value={t.oldPrice} /></span>
            </div>
            <button className="add-btn" onClick={() => alert('Demo — lab booking flow goes here.')}>Book Test</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export function AppBanner() {
  return (
    <section className="app-banner">
      <div>
        <h2>Order medicine anytime</h2>
        <p>Search, upload prescriptions and track delivery from your phone.</p>
      </div>
      <div className="app-btns">
        <button className="store-badge"><PlayIcon size={22} /><span><small>GET IT ON</small><strong>Google Play</strong></span></button>
        <button className="store-badge"><AppleIcon size={24} /><span><small>Download on the</small><strong>App Store</strong></span></button>
      </div>
    </section>
  )
}

export function Faq() {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section className="section">
      <p className="kicker">Good to know</p>
      <h2 className="section-title">Frequently asked questions</h2>
      <div className="faq">
        {faqs.map((f, i) => (
          <div key={f.q} className="faq-item">
            <button className="faq-q" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
              {f.q}<span>{openIdx === i ? '−' : '+'}</span>
            </button>
            {openIdx === i && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot-top">
        <div>
          <p className="logo">Medi<span>Store</span></p>
          <p className="foot-tag">The primary healthcare platform for Bangladesh</p>
        </div>
        <div className="value-props">
          <div className="value-prop"><span className="vp-icon"><HeartIcon size={19} /></span><div><strong>Customer centric</strong><small>Care in every order</small></div></div>
          <div className="value-prop"><span className="vp-icon"><ZapIcon /></span><div><strong>Tech driven</strong><small>Fast, tracked delivery</small></div></div>
        </div>
      </div>
      <div className="foot-grid four">
        <div>
          <h4>Quick Links</h4>
          <p>About Us</p><p>Careers</p><p>Privacy Policy</p><p>Terms and Conditions</p><p>Return and Refund Policy</p>
        </div>
        <div>
          <h4>Our Services</h4>
          <p>Online Doctor Consultation</p><p>Lab Test — Home Sample Collection</p><p>Doorstep Medicine Delivery</p><p>Healthcare and Beauty Products</p>
        </div>
        <div>
          <h4>Useful Links</h4>
          <p>Blog</p><p>FAQ</p><p>My Account</p><p>Track Your Order</p><p>Register Your Pharmacy</p>
        </div>
        <div>
          <h4>Contact Info</h4>
          <p>Hotline: 09638-123456</p>
          <p>WhatsApp: +880 1700-000000</p>
          <p>House 12, Road 5, Dhanmondi,<br />Dhaka-1205, Bangladesh</p>
        </div>
      </div>
      <div className="partner-row">
        <div className="partner-block">
          <h4>Online Payment Partners</h4>
          <p className="partner-note">Verified by SSLCommerz</p>
          <div className="pay-tiles">
            <span className="logo-tile"><img src="/logos/bkash.png" alt="bKash" /></span>
            <span className="logo-tile"><img src="/logos/nagad.png" alt="Nagad" /></span>
            <span className="logo-tile"><img src="/logos/roket.webp" alt="Rocket" /></span>
            <span className="logo-tile"><img src="/logos/upay.webp" alt="Upay" /></span>
            <span className="logo-tile"><img src="/logos/visa.webp" alt="VISA" /></span>
            <span className="logo-tile"><img src="/logos/mastercard.webp" alt="Mastercard" /></span>
          </div>
        </div>
        <div className="partner-block">
          <h4>Delivery Partners</h4>
          <p className="partner-note">Nationwide coverage</p>
          <div className="pay-tiles">
            <span className="logo-tile"><img src="/logos/pathao.png" alt="Pathao" /></span>
            <span className="logo-tile"><img src="/logos/redx.png" alt="REDX" /></span>
            <span className="logo-tile"><img src="/logos/steadfast.png" alt="Steadfast" /></span>
          </div>
        </div>
        <div className="foot-legal">
          <h4>Trade License</h4>
          <p>Trade License Number: TRAD/DNCC/012345/2026</p>
          <p>DBID: 123456789</p>
        </div>
      </div>
      <div className="foot-apps">
        <div>
          <h4>Download Our App</h4>
          <div className="app-btns">
            <button className="store-badge"><PlayIcon size={22} /><span><small>GET IT ON</small><strong>Google Play</strong></span></button>
            <button className="store-badge"><AppleIcon size={24} /><span><small>Download on the</small><strong>App Store</strong></span></button>
          </div>
        </div>
        <div className="social-block">
          <h4>Connect in Social</h4>
          <div className="social-row">
            <span className="social-dot fb"><FacebookIcon /></span>
            <span className="social-dot yt"><YoutubeIcon /></span>
            <span className="social-dot ig"><InstagramIcon /></span>
            <span className="social-dot li"><LinkedinIcon /></span>
          </div>
        </div>
      </div>
      <p className="foot-note center">© 2026 MediStore. All rights reserved. · Pharmacy e-commerce demo, built with React</p>
    </footer>
  )
}

const BRANDS = [
  { name: 'Square', key: 'Square', logo: 'square.png', desc: 'Pharmaceuticals · Bangladesh', mono: 'Sq' },
  { name: 'Beximco', key: 'Beximco', logo: 'beximco.png', desc: 'Pharmaceuticals · Bangladesh', mono: 'Bx' },
  { name: 'Renata', key: 'Renata', logo: 'renata.png', desc: 'Pharmaceuticals · Bangladesh', mono: 'Re' },
  { name: 'Omron', key: 'Omron', logo: 'omron.png', desc: 'Healthcare devices · Japan', mono: 'Om' },
  { name: 'CeraVe', key: 'CeraVe', logo: 'cerave.png', desc: 'Skincare · USA', mono: 'Ce' },
  { name: 'Huggies', key: 'Huggies', logo: 'huggies.png', desc: 'Baby care · USA', mono: 'Hu' },
  { name: 'Nature Made', key: 'Nature Made', logo: 'naturemade.png', desc: 'Vitamins · USA', mono: 'Na' },
  { name: 'HealthAid', key: 'HealthAid', logo: 'healthaid.png', desc: 'Supplements · UK', mono: 'He' },
  { name: 'Sepnil', key: 'Sepnil', logo: 'sepnil.png', desc: 'Hygiene care · Bangladesh', mono: 'Se' },
  { name: 'MediKit', key: 'MediKit', logo: 'medikit.png', desc: 'First aid essentials', mono: 'Me' },
]

export function Brands({ onBrand }) {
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
    <section className="section">
      <p className="kicker">Shop by brand</p>
      <div className="section-head">
        <h2 className="section-title">Trusted brands</h2>
        <div className="rail-arrows">
          <button className="rail-arrow" onClick={() => scrollRail(-1)} disabled={!canLeft} aria-label="Scroll brands left"><ChevronLeftIcon /></button>
          <button className="rail-arrow" onClick={() => scrollRail(1)} disabled={!canRight} aria-label="Scroll brands right"><ChevronRightIcon /></button>
        </div>
      </div>
      <p className="brands-sub">Every product is sourced from verified manufacturers and checked by our pharmacists. Tap a brand to see its products.</p>
      <div className="brand-rail" ref={railRef} onScroll={updateArrows}>
        {BRANDS.map((b) => (
          <button key={b.key} className="brand-card" onClick={() => onBrand && onBrand(b.key)}>
            <img className="brand-logo" src={'/logos/brands/' + b.logo} alt={b.name} loading="lazy" />
            <span className="brand-desc">{b.desc}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
