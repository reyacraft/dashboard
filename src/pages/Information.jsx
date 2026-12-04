import { Flower2, Instagram, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro, usePageTitle } from '../components/Layout.jsx'
import { appConfig } from '../config/app.config.js'
import { adminNumber, asset, contactUrl, instagramUrl, pagesDemo } from '../lib/shop.js'

export function About() {
  usePageTitle('Tentang kami')

  return (
    <>
      <PageIntro title={`Tentang ${appConfig.businessName}`} />
      <section className="shell section about-grid">
        <img src={asset('assets/hero-small.webp')} alt="Tangan memegang buket bunga berbalut kertas pink" width="600" height="750" />
        <div className="about-body">
          <p className="eyebrow"><Flower2 size={16} /> Buket bunga & hadiah</p>
          <h2>Hadiah yang terasa personal</h2>
          <p>{appConfig.businessName} menawarkan buket untuk berbagai momen, dari rangkaian bunga segar sampai buket wisuda, camilan, dan desain custom.</p>
          <p>{pagesDemo
            ? 'Pilih buket dari katalog contoh untuk mencoba keranjang dan simulasi checkout.'
            : 'Pilih buket dari katalog dan tambahkan ucapan atau preferensi warna saat checkout. Admin akan membantu membahas detail pesanan dan cara penerimaannya melalui WhatsApp.'}</p>
          <Link className="button button-primary" to="/katalog">Jelajahi katalog</Link>
        </div>
      </section>
    </>
  )
}

export function Contact() {
  usePageTitle('Kontak')

  if (pagesDemo) return <PageIntro title="Kontak" description="Fitur kontak ditampilkan pada versi toko aktif." />

  return (
    <>
      <PageIntro title="Hubungi kami" description="Tanyakan pilihan buket, detail pesanan custom, dan metode penerimaan." />
      <div className="shell section contact-grid">
        {contactUrl && (
          <section className="panel contact-card">
            <span className="empty-icon"><MessageCircle size={26} strokeWidth={1.5} /></span>
            <h2>WhatsApp</h2>
            <p>+{adminNumber}</p>
            <a className="button button-primary" href={contactUrl} target="_blank" rel="noopener noreferrer">Chat dengan admin</a>
          </section>
        )}
        {instagramUrl && (
          <section className="panel contact-card">
            <span className="empty-icon"><Instagram size={26} strokeWidth={1.5} /></span>
            <h2>Instagram</h2>
            <p>Lihat koleksi dan kabar terbaru.</p>
            <a className="button button-secondary" href={instagramUrl} target="_blank" rel="noopener noreferrer">Lihat Instagram</a>
          </section>
        )}
        <section className="panel contact-card">
          <span className="empty-icon"><MapPin size={26} strokeWidth={1.5} /></span>
          <h2>Ambil atau kirim</h2>
          <p>{appConfig.address || 'Tanyakan lokasi pengambilan dan jangkauan pengiriman ke admin saat konfirmasi pesanan.'}</p>
        </section>
      </div>
    </>
  )
}
