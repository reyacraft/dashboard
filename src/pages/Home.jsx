import { Flower2, Gift, HandHeart, MessageCircle, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/Layout.jsx'
import { CatalogStatus, CategoryCard, ProductCard, productPath } from '../components/Products.jsx'
import { useShop } from '../context/ShopContext.jsx'
import categories from '../data/categories.json'
import { asset, contactUrl } from '../lib/shop.js'

const services = [
  [HandHeart, 'Dirangkai sesuai pesanan', 'Pilih buket dan tanggal yang kamu butuhkan.'],
  [Gift, 'Bisa dipersonalisasi', 'Tambahkan ucapan atau preferensi warna.'],
  [Truck, 'Ambil sendiri atau kirim', 'Atur metode penerimaan saat checkout.'],
]

export function Home() {
  usePageTitle()
  const { products } = useShop()
  const featured = products?.filter((product) => product.is_featured && product.is_available) ?? []
  const highlight = featured[0]

  return (
    <>
      <section className="shell hero-section" aria-labelledby="hero-title">
        <div className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><Flower2 size={16} strokeWidth={1.5} /> Buket bunga & hadiah</p>
            <h1 id="hero-title">Untuk momen<br />yang ingin<br /><em>dikenang.</em></h1>
            <p className="hero-description">Dari ucapan selamat hingga ungkapan sayang, temukan buket yang bisa menyampaikan perasaanmu.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/katalog">Lihat katalog</Link>
              <Link className="text-link" to="/tentang">Tentang kami</Link>
            </div>
          </div>
          <div className="hero-media">
            <img src={asset('assets/buket-satin.webp')} srcSet={`${asset('assets/buket-satin-small.webp')} 600w, ${asset('assets/buket-satin.webp')} 1080w`} sizes="(max-width: 760px) 100vw, 52vw" alt="Buket mawar satin biru dengan balutan navy beraksen emas" width="1080" height="1350" fetchPriority="high" />
            {highlight && (
              <Link className="hero-caption" to={productPath(highlight.slug)}>
                <span className="caption-icon"><Flower2 size={21} strokeWidth={1.5} /></span>
                <span><small>Buket unggulan</small><strong>{highlight.name}</strong></span>
              </Link>
            )}
          </div>
        </div>
        <div className="service-strip">
          {services.map(([Icon, title, description]) => (
            <div className="service" key={title}>
              <span className="service-icon"><Icon size={23} strokeWidth={1.45} aria-hidden="true" /></span>
              <div><strong>{title}</strong><p>{description}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section shell" aria-labelledby="category-title">
        <div className="section-heading">
          <div><p className="eyebrow">Kategori buket</p><h2 id="category-title">Pilihan untuk setiap momen</h2></div>
          <Link className="text-link" to="/katalog">Lihat semua buket</Link>
        </div>
        <div className="categories-grid">
          {categories.map((category) => <CategoryCard key={category.id} category={category} />)}
        </div>
      </section>

      {(featured.length > 0 || !products) && (
        <section className="featured-section section" aria-labelledby="featured-title">
          <div className="shell">
            <div className="section-heading">
              <div><p className="eyebrow">Koleksi pilihan</p><h2 id="featured-title">Buket unggulan</h2></div>
              <p>Pilihan untuk ulang tahun, wisuda, dan ucapan terima kasih.</p>
            </div>
            <CatalogStatus />
            <div className="products-grid">
              {featured.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section shell" aria-labelledby="custom-title">
        <div className="custom-cta">
          <div>
            <p className="eyebrow">Buket custom</p>
            <h2 id="custom-title">Punya bayangan sendiri?</h2>
            <p>Ceritakan warna, jenis bunga, atau suasana yang kamu inginkan. Kita bisa bahas pilihan untuk buketmu.</p>
          </div>
          {contactUrl
            ? <a className="button button-primary" href={contactUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Diskusi via WhatsApp</a>
            : <Link className="button button-primary" to="/katalog?kategori=custom-bouquet">Lihat buket custom</Link>}
        </div>
      </section>
    </>
  )
}
