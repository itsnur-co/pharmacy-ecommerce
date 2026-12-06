import { useMemo, useState } from 'react'
import PageShell from '../components/PageShell'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNav } from '../context/NavContext'
import { CheckIcon, LockIcon, ShieldIcon, TruckIcon } from '../components/icons'
import Price from '../components/Price'

const DELIVERY = [
  { id: 'standard', name: 'Standard delivery', note: 'Same day inside Dhaka · 24–48h nationwide', fee: 60 },
  { id: 'express', name: 'Express delivery', note: 'Within 2–4 hours inside Dhaka', fee: 120 },
]
const PAYMENTS = [
  { id: 'cod', name: 'Cash on Delivery', note: 'Pay when your order arrives', chip: null },
  { id: 'bkash', name: 'bKash', note: 'Pay to our merchant number after placing the order', chip: 'bkash' },
  { id: 'nagad', name: 'Nagad', note: 'Pay to our merchant number after placing the order', chip: 'nagad' },
  { id: 'card', name: 'Card', note: 'Visa, Mastercard and Amex via secure gateway', chip: 'card' },
]
export default function CheckoutPage() {
  const { items, total, clear } = useCart()
  const { user } = useAuth()
  const { go } = useNav()
  const [form, setForm] = useState({ name: user ? user.name : '', phone: '', email: user ? user.email : '', address: '', city: 'Dhaka', note: '' })
  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState('cod')
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)

  const fee = useMemo(() => (DELIVERY.find((d) => d.id === delivery) || DELIVERY[0]).fee, [delivery])
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const placeOrder = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError('Please fill in your name, phone number and full address.')
      return
    }
    if (!/^01[0-9]{9}$/.test(form.phone.replace(/\s/g, ''))) {
      setError('Please enter a valid 11-digit mobile number starting with 01.')
      return
    }
    setOrder({ id: 'MS' + Math.floor(100000 + Math.random() * 900000), total: total + fee, payment, delivery })
    clear()
  }

  if (order) {
    return (
      <PageShell>
        <main className="page narrow">
          <div className="success-wrap">
            <div className="check-circle"><CheckIcon /></div>
            <h1>Order placed successfully</h1>
            <p className="muted">Thank you, {form.name.split(' ')[0]}. Your order <strong>{order.id}</strong> is confirmed.</p>
            <div className="summary-box">
              <div><span>Payment</span><strong>{(PAYMENTS.find((p) => p.id === order.payment) || {}).name}</strong></div>
              <div><span>Delivery</span><strong>{(DELIVERY.find((d) => d.id === order.delivery) || {}).name}</strong></div>
              <div><span>Total payable</span><strong><Price value={order.total} /></strong></div>
            </div>
            <p className="muted">Our pharmacist team may call {form.phone} to confirm. A confirmation message has been sent to your phone.</p>
            <div className="success-actions">
              <button className="buy-btn" onClick={() => go('track')}>Track your order</button>
              <button className="add-btn grow" onClick={() => go('home')}>Continue shopping</button>
            </div>
          </div>
        </main>
      </PageShell>
    )
  }
  if (items.length === 0) {
    return (
      <PageShell>
        <main className="page narrow">
          <div className="success-wrap">
            <h1>Your cart is empty</h1>
            <p className="muted">Add some products first, then come back to checkout.</p>
            <button className="add-btn grow" onClick={() => go('home')}>Browse products</button>
          </div>
        </main>
      </PageShell>
    )
  }

  return (
    <PageShell>
      <main className="page">
        <h1 className="page-title">Checkout</h1>
        <p className="co-sub"><LockIcon size={15} /> Secure checkout · Your information stays private</p>
        <div className="co-wrap">
          <div className="co-main">
            <section className="co-card">
              <h2><span className="step-badge">1</span> Contact and address</h2>
              <div className="field-grid">
                <label className="field">Full name<input value={form.name} onChange={set('name')} placeholder="Your name" /></label>
                <label className="field">Mobile number<input value={form.phone} onChange={set('phone')} placeholder="01XXXXXXXXX" /></label>
                <label className="field full">Email (optional)<input value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
                <label className="field full">Full address<textarea value={form.address} onChange={set('address')} placeholder="House, road, area" rows={2} /></label>
                <label className="field">City
                  <select value={form.city} onChange={set('city')}>
                    <option>Dhaka</option><option>Chattogram</option><option>Khulna</option>
                    <option>Rajshahi</option><option>Sylhet</option><option>Barishal</option><option>Other</option>
                  </select>
                </label>
                <label className="field">Delivery note (optional)<input value={form.note} onChange={set('note')} placeholder="e.g. call before arrival" /></label>
              </div>
            </section>
            <section className="co-card">
              <h2><span className="step-badge">2</span> Delivery method</h2>
              {DELIVERY.map((d) => (
                <label key={d.id} className={delivery === d.id ? 'radio-card active' : 'radio-card'}>
                  <input type="radio" name="delivery" checked={delivery === d.id} onChange={() => setDelivery(d.id)} />
                  <span className="radio-ic"><TruckIcon size={19} /></span>
                  <span className="radio-text"><strong>{d.name}</strong><small>{d.note}</small></span>
                  <span className="radio-fee"><Price value={d.fee} /></span>
                </label>
              ))}
            </section>

            <section className="co-card">
              <h2><span className="step-badge">3</span> Payment method</h2>
              {PAYMENTS.map((p) => (
                <label key={p.id} className={payment === p.id ? 'radio-card active' : 'radio-card'}>
                  <input type="radio" name="payment" checked={payment === p.id} onChange={() => setPayment(p.id)} />
                  {p.chip && <span className={'pay-chip ' + p.chip}>{p.id === 'card' ? 'CARD' : p.name}</span>}
                  <span className="radio-text"><strong>{p.name}</strong><small>{p.note}</small></span>
                </label>
              ))}
            </section>
          </div>

          <aside className="co-summary">
            <h2>Order summary</h2>
            <div className="sum-items">
              {items.map(({ product, qty }) => (
                <div className="sum-item" key={product.id}>
                  {product.img && <img src={product.img} alt="" />}
                  <span className="sum-item-name">{product.name} <small>× {qty}</small></span>
                  <span className="sum-item-price"><Price value={product.price * qty} /></span>
                </div>
              ))}
            </div>
            <div className="sum-row"><span>Subtotal</span><span><Price value={total} /></span></div>
            <div className="sum-row"><span>Delivery</span><span><Price value={fee} /></span></div>
            <div className="sum-row total"><span>Total</span><strong><Price value={total + fee} /></strong></div>
            {error && <p className="form-error">{error}</p>}
            <button className="checkout-btn" onClick={placeOrder}>Place Order · <Price value={total + fee} /></button>
            <div className="co-trust">
              <span><ShieldIcon size={15} /> 100% authentic</span>
              <span><LockIcon size={14} /> Secure payment</span>
            </div>
            <p className="hint">Demo checkout. No real payment is processed.</p>
          </aside>
        </div>
      </main>
    </PageShell>
  )
}
