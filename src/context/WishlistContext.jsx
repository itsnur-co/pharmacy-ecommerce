import { createContext, useContext, useMemo, useState } from 'react'

const WishlistContext = createContext(null)

function load() {
  try { return JSON.parse(localStorage.getItem('ms_wishlist')) || [] } catch { return [] }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(load)

  const toggle = (id) =>
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      localStorage.setItem('ms_wishlist', JSON.stringify(next))
      return next
    })

  const value = useMemo(() => ({ ids, toggle, has: (id) => ids.includes(id), count: ids.length }), [ids])
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
