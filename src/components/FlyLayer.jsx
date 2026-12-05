import { useEffect, useRef } from 'react'
import { useCart } from '../context/CartContext'

function FlyItem({ flight, done }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const target = document.querySelector('[data-cart-anchor]')
    if (!target) { done(flight.id); return }
    const t = target.getBoundingClientRect()
    const dx = t.left + t.width / 2 - flight.x
    const dy = t.top + t.height / 2 - flight.y
    const anim = el.animate(
      [
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * 0.55}px), calc(-50% + ${dy - 110}px)) scale(0.6)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.12)`, opacity: 0.55 },
      ],
      { duration: 950, easing: 'cubic-bezier(0.3, 0.6, 0.4, 1)' }
    )
    anim.onfinish = () => {
      target.classList.remove('cart-pop')
      void target.offsetWidth
      target.classList.add('cart-pop')
      done(flight.id)
    }
    return () => anim.cancel()
  }, [])
  return <img ref={ref} className="fly-img" src={flight.src} alt="" style={{ left: flight.x, top: flight.y }} />
}

export default function FlyLayer() {
  const { flights, endFlight } = useCart()
  return (
    <>
      {flights.map((f) => (
        <FlyItem key={f.id} flight={f} done={endFlight} />
      ))}
    </>
  )
}
