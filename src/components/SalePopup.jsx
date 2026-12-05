import { useEffect, useState } from 'react'
import { XIcon } from './icons'

function useCountdown() {
  const [left, setLeft] = useState('')
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const end = new Date(now)
      end.setHours(23, 59, 59, 999)
      let s = Math.max(0, Math.floor((end - now) / 1000))
      const h = String(Math.floor(s / 3600)).padStart(2, '0')
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
      const sec = String(s % 60).padStart(2, '0')
      setLeft(h + ':' + m + ':' + sec)
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])
  return left
}

export default function SalePopup({ onShop }) {
  const [open, setOpen] = useState(false)
  const countdown = useCountdown()

  useEffect(() => {
    if (sessionStorage.getItem('ms_sale_seen')) return
    const t = setTimeout(() => setOpen(true), 1200)
    return () => clearTimeout(t)
  }, [])

  const close = () => {
    sessionStorage.setItem('ms_sale_seen', '1')
    setOpen(false)
  }

  if (!open) return null
  return (
    <div className="popup-wrap">
      <div className="popup-backdrop" onClick={close} />
      <div className="popup" role="dialog" aria-label="Sale announcement">
        <button className="popup-close" onClick={close} aria-label="Close"><XIcon size={15} /></button>
        <p className="popup-kicker">Limited time</p>
        <h2 className="popup-title">MEGA SALE</h2>
        <p className="popup-off">Up to <strong>30% OFF</strong></p>
        <p className="popup-sub">On vitamins, supplements, personal care and health devices. Genuine products, same-day delivery inside Dhaka.</p>
        <div className="popup-timer">
          <span>Ends in</span>
          <strong>{countdown}</strong>
        </div>
        <button className="popup-cta" onClick={() => { close(); onShop() }}>Shop the sale</button>
        <p className="popup-note">No code needed. Discount already applied on marked products.</p>
      </div>
    </div>
  )
}
