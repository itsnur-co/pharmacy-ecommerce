import { useState } from 'react'
import PageShell from '../components/PageShell'
import { CheckIcon, TruckIcon, BoxIcon } from '../components/icons'

const STAGES = [
  { title: 'Order placed', desc: 'We received your order and sent a confirmation.' },
  { title: 'Pharmacist review', desc: 'A licensed pharmacist verified your items and prescription.' },
  { title: 'Packed & ready', desc: 'Your order is packed and waiting for the rider.' },
  { title: 'Out for delivery', desc: 'The rider is on the way to your address.' },
  { title: 'Delivered', desc: 'Order delivered. Thank you for shopping with MediStore.' },
]

export default function TrackPage() {
  const [orderId, setOrderId] = useState('')
  const [phone, setPhone] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const track = () => {
    const id = orderId.trim().toUpperCase()
    if (!/^MS\d{6}$/.test(id)) {
      setError('Enter a valid order ID, for example MS483920. You will find it on your order confirmation.')
      setResult(null)
      return
    }
    if (!/^01[0-9]{9}$/.test(phone.replace(/\s/g, ''))) {
      setError('Enter the 11-digit mobile number used for the order.')
      setResult(null)
      return
    }
    setError('')
    const sum = id.split('').reduce((s, c) => s + (parseInt(c, 10) || 0), 0)
    const stage = 1 + (sum % 4)
    setResult({ id, stage })
  }

  return (
    <PageShell>
      <main className="page narrow">
        <h1 className="page-title">Track your order</h1>
        <p className="muted track-sub">Enter your order ID and the mobile number you ordered with.</p>
        <div className="track-form">
          <label className="field">Order ID<input value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="e.g. MS483920" /></label>
          <label className="field">Mobile number<input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" /></label>
          <button className="checkout-btn" onClick={track}>Track Order</button>
        </div>
        {error && <p className="form-error">{error}</p>}
        {result && (
          <div className="track-result">
            <div className="track-head">
              <span className="track-ic"><TruckIcon size={22} /></span>
              <div>
                <strong>Order {result.id}</strong>
                <p className="muted">{STAGES[result.stage].title} · Estimated delivery today by 9 PM</p>
              </div>
              <span className="track-badge">{result.stage < 4 ? 'On the way' : 'Delivered'}</span>
            </div>
            <div className="timeline">
              {STAGES.map((s, i) => (
                <div key={s.title} className={'tl-row' + (i < result.stage ? ' done' : i === result.stage ? ' current' : '')}>
                  <span className="tl-dot">{i < result.stage ? <CheckIcon size={13} /> : i === result.stage ? <TruckIcon size={13} /> : <BoxIcon size={13} />}</span>
                  <div className="tl-text">
                    <strong>{s.title}</strong>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="hint">Demo tracking. Status is simulated for preview purposes.</p>
          </div>
        )}
      </main>
    </PageShell>
  )
}
