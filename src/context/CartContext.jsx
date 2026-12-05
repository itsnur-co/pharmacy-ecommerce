import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([]) // [{ product, qty }]
  const [flights, setFlights] = useState([])

  const fly = (src, rect) => {
    if (!src || !rect) return
    const id = Date.now() + Math.random()
    setFlights((f) => [...f, { id, src, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }])
  }
  const endFlight = (id) => setFlights((f) => f.filter((fl) => fl.id !== id))

  const add = (product) =>
    setItems((prev) => {
      const found = prev.find((i) => i.product.id === product.id)
      if (found) return prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { product, qty: 1 }]
    })

  const remove = (id) => setItems((prev) => prev.filter((i) => i.product.id !== id))

  const setQty = (id, qty) =>
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.product.id !== id) : prev.map((i) => (i.product.id === id ? { ...i, qty } : i)),
    )

  const clear = () => setItems([])

  const value = useMemo(() => {
    const count = items.reduce((s, i) => s + i.qty, 0)
    const total = items.reduce((s, i) => s + i.qty * i.product.price, 0)
    return { items, add, remove, setQty, clear, count, total, flights, fly, endFlight }
  }, [items, flights])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
