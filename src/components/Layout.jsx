import { useEffect, useState } from 'react'
import { ChevronRight, Flower2, Instagram, Menu, MessageCircle, Search, ShoppingBag, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { appConfig } from '../config/app.config.js'
import { useShop } from '../context/ShopContext.jsx'
import { contactUrl, instagramUrl, pagesDemo } from '../lib/shop.js'

const navigation = [
  ['/', 'Beranda'],
  ['/katalog', 'Katalog'],
  ['/tentang', 'Tentang'],
  ['/kontak', 'Kontak'],
]

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${appConfig.businessName}` : `${appConfig.businessName} — Buket bunga & hadiah`
  }, [title])
}

function Brand() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark"><Flower2 size={22} strokeWidth={1.5} aria-hidden="true" /></span>
      <span>{appConfig.businessName}</span>
    </Link>
  )
}

export function Header() {
  const { count } = useShop()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <header className="site-header">
      <a className="skip-link" href="#konten" onClick={(event) => {
        event.preventDefault()
        document.getElementById('konten')?.focus()
      }}>Lewati ke konten</a>
      <div className="shell header-inner">
        <Brand />
        <button className="icon-button menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="site-nav" className={menuOpen ? 'site-nav open' : 'site-nav'} aria-label="Navigasi utama">
          {navigation.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <Link className="icon-button search-link" to="/katalog" state={{ focusSearch: true }} aria-label="Cari buket"><Search size={20} strokeWidth={1.7} /></Link>
          <Link className="bag-link" to="/keranjang" aria-label={`Keranjang, ${count} produk`}>
            <ShoppingBag size={19} strokeWidth={1.7} />
            <span>Keranjang</span>
            <span className="bag-count" aria-hidden="true">{count}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Buket bunga dan hadiah untuk merayakan orang-orang tersayang.</p>
          </div>
          <div className="footer-links">
            <h2>Jelajahi</h2>
            {navigation.slice(1).map(([path, label]) => <Link to={path} key={path}>{label}</Link>)}
          </div>
          {!pagesDemo && <div className="footer-links">
            <h2>Hubungi kami</h2>
            {contactUrl && <a href={contactUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp</a>}
            {instagramUrl && <a href={instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={16} /> Instagram</a>}
            {appConfig.address && <p>{appConfig.address}</p>}
          </div>}
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} {appConfig.businessName}</div>
      </div>
    </footer>
  )
}

export function Breadcrumbs({ trail }) {
  return (
    <nav className="breadcrumbs" aria-label="Jejak halaman">
      <ol>
        <li><Link to="/">Beranda</Link></li>
        {trail.map(([label, path]) => (
          <li key={label}>
            <ChevronRight size={14} aria-hidden="true" />
            {path ? <Link to={path}>{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageIntro({ title, description, trail }) {
  return (
    <div className="page-intro">
      <div className="shell">
        <Breadcrumbs trail={trail ?? [[title]]} />
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

export function CartNotice() {
  const { notice, dismissNotice } = useShop()
  const { pathname } = useLocation()
  const isOrderPage = pathname === '/keranjang' || pathname === '/checkout'

  useEffect(() => {
    if (isOrderPage) dismissNotice()
  }, [isOrderPage, dismissNotice])

  return (
    <div className="toast-region" aria-live="polite">
      {notice && !isOrderPage && (
        <div className="toast">
          <ShoppingBag size={20} aria-hidden="true" />
          <div><strong>{notice.name} ditambahkan</strong><Link to="/keranjang" onClick={dismissNotice}>Lihat keranjang</Link></div>
          <button type="button" className="icon-button" aria-label="Tutup notifikasi" onClick={dismissNotice}><X size={19} /></button>
        </div>
      )}
    </div>
  )
}
