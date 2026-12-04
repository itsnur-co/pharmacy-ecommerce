import { useState } from 'react'
import Header from './Header'
import CartDrawer from './CartDrawer'
import UploadPrescription from './UploadPrescription'
import { TopBar, Footer } from './Sections'

export default function PageShell({ children }) {
  const [cartOpen, setCartOpen] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  return (
    <div>
      <TopBar />
      <Header onCartOpen={() => setCartOpen(true)} onUpload={() => setUploadOpen(true)} />
      {children}
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <UploadPrescription open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </div>
  )
}
