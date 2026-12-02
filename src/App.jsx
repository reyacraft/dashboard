import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { CartNotice, Footer, Header, usePageTitle } from './components/Layout.jsx'
import { EmptyState } from './components/Products.jsx'
import { Home } from './pages/Home.jsx'
import { Catalog, ProductDetail } from './pages/Catalog.jsx'
import { Cart, Checkout } from './pages/Order.jsx'
import { About, Contact } from './pages/Information.jsx'

function NotFound() {
  usePageTitle('Halaman tidak ditemukan')
  return (
    <div className="shell section">
      <EmptyState title="Halaman tidak ditemukan" description="Kembali ke beranda untuk menjelajahi koleksi buket.">
        <Link className="button button-primary" to="/">Ke beranda</Link>
      </EmptyState>
    </div>
  )
}

export function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Header />
      <main id="konten" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/katalog" element={<Catalog />} />
          <Route path="/katalog/:slug" element={<ProductDetail />} />
          <Route path="/keranjang" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/kontak" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartNotice />
    </>
  )
}
