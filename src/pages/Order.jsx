import { useState } from 'react'
import { CalendarDays, MessageCircle, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro, usePageTitle } from '../components/Layout.jsx'
import { CatalogStatus, EmptyState, Quantity, productPath } from '../components/Products.jsx'
import { resolveCart, sumCart, useShop } from '../context/ShopContext.jsx'
import { adminNumber, asset, orderMessage, pagesDemo, startingPrice, todayInJakarta } from '../lib/shop.js'

function EmptyCart() {
  return (
    <EmptyState icon={ShoppingBag} title="Keranjang masih kosong" description="Pilih buket yang kamu suka untuk memulai pesanan.">
      <Link className="button button-primary" to="/katalog">Jelajahi katalog</Link>
    </EmptyState>
  )
}

function Summary({ items, total, showItems = false, children }) {
  return (
    <aside className="summary panel" aria-labelledby="summary-title">
      <h2 id="summary-title">Ringkasan pesanan</h2>
      {showItems && (
        <ul className="summary-list">
          {items.map(({ key, product, option, color, bouquetColor, quantity, available, subtotal }) => (
            <li key={key}>
              <span>{product?.name ?? 'Produk dihapus'}<small>{[option?.name, color && `Bunga ${color}`, bouquetColor && `Bungkus ${bouquetColor}`, `${quantity} buket`].filter(Boolean).join(' · ')}</small></span>
              <strong>{available ? startingPrice(subtotal) : '—'}</strong>
            </li>
          ))}
        </ul>
      )}
      <div className="summary-total"><span>Perkiraan total</span><strong>{startingPrice(total)}</strong></div>
      <p>{pagesDemo ? 'Perkiraan ini digunakan untuk simulasi.' : 'Admin akan mengonfirmasi harga akhir, ketersediaan, dan biaya pengiriman melalui WhatsApp.'}</p>
      {children}
    </aside>
  )
}

function CartItem({ item, changeItem }) {
  const { key, product, option, color, bouquetColor, quantity, subtotal, available } = item
  const name = product?.name ?? 'Produk dihapus'
  const label = [name, option?.name, color, bouquetColor].filter(Boolean).join(' ')

  return (
    <li className="cart-item">
      <div className="cart-image">
        {product ? <img src={asset(product.images[0])} alt={product.image_alt} loading="lazy" width="92" height="92" /> : <ShoppingBag size={25} />}
      </div>
      <div className="cart-info">
        <h3>{product ? <Link to={productPath(product.slug)}>{name}</Link> : name}</h3>
        <p>{[option?.name, color && `Bunga ${color}`, bouquetColor && `Bungkus ${bouquetColor}`, available ? `${startingPrice(option.price)} / buket` : 'Tidak tersedia'].filter(Boolean).join(' · ')}</p>
        {available && <Quantity quantity={quantity} onChange={(value) => changeItem(key, value)} label={`jumlah ${label}`} />}
      </div>
      <div className="cart-end">
        <strong>{available ? startingPrice(subtotal) : '—'}</strong>
        <button className="icon-button" type="button" aria-label={`Hapus ${label}`} onClick={() => changeItem(key, 0)}><Trash2 size={18} /></button>
      </div>
    </li>
  )
}

export function Cart() {
  usePageTitle('Keranjang')
  const { cart, products, items, total, changeItem, clearCart } = useShop()
  const hasUnavailable = items.some((item) => !item.available)

  return (
    <>
      <PageIntro title="Keranjang" description="Periksa pilihan buket dan jumlah pesananmu." />
      <div className="shell order-content">
        {cart.length === 0 ? <EmptyCart /> : !products ? <CatalogStatus /> : (
          <div className="order-grid">
            <div className="panel">
              <div className="panel-heading">
                <h2>Buket pilihanmu</h2>
                <button className="text-link" type="button" onClick={() => {
                  if (window.confirm('Kosongkan seluruh keranjang?')) clearCart()
                }}>Kosongkan keranjang</button>
              </div>
              {hasUnavailable && <p className="form-alert" role="alert">Hapus buket yang sudah tidak tersedia untuk melanjutkan.</p>}
              <ul className="cart-list">{items.map((item) => <CartItem item={item} key={item.key} changeItem={changeItem} />)}</ul>
            </div>
            <Summary items={items} total={total}>
              {hasUnavailable
                ? <button className="button button-primary" type="button" disabled>Lanjut ke checkout</button>
                : <Link className="button button-primary" to="/checkout">Lanjut ke checkout</Link>}
              <Link className="text-link" to="/katalog">Lanjut belanja</Link>
            </Summary>
          </div>
        )}
      </div>
    </>
  )
}

function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    && Number.isFinite(Date.parse(value))
    && new Date(value).toISOString().slice(0, 10) === value
    && value >= todayInJakarta()
}

function validateOrder({ name, phone, date, time, method, address, notes }) {
  const errors = {}
  if (!name || name.length > 100) errors.name = 'Isi nama pemesan, maksimal 100 karakter.'
  if (phone && (!/^\+?[\d\s()-]+$/.test(phone) || !/^\d{8,15}$/.test(phone.replace(/\D/g, '')))) errors.phone = 'Masukkan nomor WhatsApp dengan 8–15 digit.'
  if (!validDate(date)) errors.date = 'Pilih tanggal hari ini atau setelahnya.'
  if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) errors.time = 'Pilih waktu yang valid.'
  if (!['pickup', 'delivery'].includes(method)) errors.method = 'Pilih metode penerimaan.'
  if (method === 'delivery' && (!address || address.length > 500)) errors.address = 'Isi alamat pengiriman lengkap, maksimal 500 karakter.'
  if (notes.length > 500) errors.notes = 'Isi maksimal 500 karakter.'
  return errors
}

function Field({ label, name, error, children, optional = false }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}{optional && <small> (opsional)</small>}</label>
      {children}
      {error && <p className="field-error" id={`${name}-error`}>{error}</p>}
    </div>
  )
}

export function Checkout() {
  return pagesDemo ? <DemoCheckout /> : <StoreCheckout />
}

function DemoCheckout() {
  usePageTitle('Simulasi checkout')
  const { cart, products, items, total } = useShop()
  const [completed, setCompleted] = useState(false)

  return (
    <>
      <PageIntro title="Simulasi checkout" description="Coba alur pemesanan dengan produk contoh." />
      <div className="shell order-content">
        {cart.length === 0 ? <EmptyCart /> : !products ? <CatalogStatus /> : (
          <Summary items={items} total={total} showItems>
            {completed
              ? <p role="status">Simulasi selesai. Keranjang tetap tersedia untuk dicoba lagi.</p>
              : <button className="button button-primary" type="button" disabled={items.some((item) => !item.available)} onClick={() => setCompleted(true)}>Selesaikan simulasi</button>}
            <Link className="text-link" to="/keranjang">Kembali ke keranjang</Link>
          </Summary>
        )}
      </div>
    </>
  )
}

function StoreCheckout() {
  usePageTitle('Checkout')
  const { cart, products, items, total, refreshProducts } = useShop()
  const [method, setMethod] = useState('')
  const [errors, setErrors] = useState({})
  const [sendError, setSendError] = useState('')
  const [sending, setSending] = useState(false)
  const hasUnavailable = items.some((item) => !item.available)

  function field(name) {
    return { id: name, name, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${name}-error` : undefined }
  }

  async function submit(event) {
    event.preventDefault()
    if (sending || hasUnavailable || !adminNumber) return
    const form = event.currentTarget
    const data = new FormData(form)
    const read = (fieldName) => String(data.get(fieldName) ?? '').trim()
    const order = {
      name: read('name'),
      phone: read('phone'),
      date: read('date'),
      time: read('time'),
      method: read('method'),
      address: read('address'),
      notes: read('notes'),
    }
    const validation = validateOrder(order)
    setErrors(validation)
    setSendError('')
    const firstError = Object.keys(validation)[0]
    if (firstError) {
      requestAnimationFrame(() => form.elements.namedItem(firstError)?.focus())
      return
    }

    setSending(true)
    try {
      const latest = resolveCart(cart, await refreshProducts())
      if (latest.some((item) => !item.available)) {
        setSendError('Ketersediaan buket berubah. Periksa keranjang sebelum melanjutkan.')
        return
      }
      if (latest.some((item, index) => item.subtotal !== items[index].subtotal)) {
        setSendError('Harga awal buket berubah. Periksa perkiraan terbaru lalu tekan tombol pemesanan lagi.')
        return
      }
      const message = orderMessage(order, latest, sumCart(latest))
      window.location.assign(`https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`)
    } catch {
      setSendError('Katalog terbaru belum bisa diperiksa. Coba lagi dalam beberapa saat.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageIntro title="Checkout" description="Lengkapi detail pesanan sebelum melanjutkan ke WhatsApp." trail={[[ 'Keranjang', '/keranjang' ], ['Checkout']]} />
      <div className="shell order-content">
        {cart.length === 0 ? <EmptyCart /> : !products ? <CatalogStatus /> : (
          <div className="order-grid checkout-grid">
            <form className="panel checkout-form" noValidate onSubmit={submit}>
              <div className="panel-heading"><h2>Detail pemesanan</h2><CalendarDays size={23} strokeWidth={1.5} aria-hidden="true" /></div>
              <div className="form-grid">
                <Field label="Nama pemesan" name="name" error={errors.name}><input {...field('name')} autoComplete="name" maxLength={100} placeholder="Nama lengkap" required /></Field>
                <Field label="Nomor WhatsApp" name="phone" error={errors.phone} optional><input {...field('phone')} type="tel" autoComplete="tel" maxLength={24} placeholder="Contoh 081234567890" /></Field>
                <Field label="Metode penerimaan" name="method" error={errors.method}>
                  <select {...field('method')} required value={method} onChange={(event) => setMethod(event.target.value)}>
                    <option value="" disabled>Pilih metode penerimaan</option>
                    <option value="pickup">Ambil sendiri</option>
                    <option value="delivery">Pengiriman</option>
                  </select>
                </Field>
                <Field label="Tanggal dibutuhkan" name="date" error={errors.date}><input {...field('date')} type="date" min={todayInJakarta()} required /></Field>
                {method === 'pickup' && <Field label="Waktu pengambilan (WIB)" name="time" error={errors.time} optional><input {...field('time')} type="time" /></Field>}
                {method === 'delivery' && (
                  <div className="form-wide">
                    <Field label="Alamat pengiriman" name="address" error={errors.address}><textarea {...field('address')} autoComplete="street-address" rows={3} maxLength={500} placeholder="Jalan, nomor rumah, kecamatan, dan kota" required /></Field>
                  </div>
                )}
                <div className="form-wide">
                  <Field label="Catatan tambahan" name="notes" error={errors.notes} optional><textarea {...field('notes')} rows={3} maxLength={500} placeholder="Ucapan untuk penerima, warna pembungkus, atau catatan lainnya" /></Field>
                </div>
              </div>
              {sendError && <p className="form-alert" role="alert">{sendError}</p>}
              {hasUnavailable && <p className="form-alert">Perbarui pilihan di <Link to="/keranjang">keranjang</Link> untuk melanjutkan.</p>}
              {!adminNumber && <p className="form-alert">Nomor WhatsApp admin belum tersedia.</p>}
              <button className="button button-primary" type="submit" disabled={sending || hasUnavailable || !adminNumber}><MessageCircle size={19} /> {sending ? 'Memeriksa pesanan…' : 'Pesan via WhatsApp'}</button>
              <p className="form-help">Periksa draf pesan di WhatsApp, lalu tekan kirim untuk menghubungi admin.</p>
            </form>
            <Summary items={items} total={total} showItems>
              <Link className="text-link" to="/keranjang">Ubah keranjang</Link>
            </Summary>
          </div>
        )}
      </div>
    </>
  )
}
