import { useCallback, useMemo, useState } from 'react'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import { WishlistProvider } from './context/WishlistContext'
import { NavContext } from './context/NavContext'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductPage from './pages/ProductPage'
import CheckoutPage from './pages/CheckoutPage'
import WishlistPage from './pages/WishlistPage'
import { LoginPage, RegisterPage } from './pages/AuthPages'
import TrackPage from './pages/TrackPage'
import FlyLayer from './components/FlyLayer'

export default function App() {
  const [route, setRoute] = useState({ name: 'home' })
  const go = useCallback((name, payload = {}) => {
    setRoute({ name, ...payload })
    window.scrollTo({ top: 0 })
  }, [])
  const nav = useMemo(() => ({ route, go }), [route, go])

  return (
    <NavContext.Provider value={nav}>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>
            {route.name === 'home' && <HomePage />}
            {route.name === 'shop' && <ShopPage key={route.category || 'all'} category={route.category || 'all'} />}
            {route.name === 'product' && <ProductPage product={route.product} />}
            {route.name === 'checkout' && <CheckoutPage />}
            {route.name === 'wishlist' && <WishlistPage />}
            {route.name === 'track' && <TrackPage />}
            <FlyLayer />
            {route.name === 'login' && <LoginPage />}
            {route.name === 'register' && <RegisterPage />}
          </CartProvider>
        </WishlistProvider>
      </AuthProvider>
    </NavContext.Provider>
  )
}
