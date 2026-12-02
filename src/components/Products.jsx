import { useId } from 'react'
import { Banknote, Cookie, Flower2, GraduationCap, Minus, Plus, Search, ShoppingBag, Sparkles, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext.jsx'
import categories from '../data/categories.json'
import { asset, maxQuantity, optionsFor, rupiah } from '../lib/shop.js'

export const productPath = (slug) => `/katalog/${slug}`
export const categoryName = (slug) => categories.find((category) => category.slug === slug)?.name ?? 'Buket'

const categoryIcons = {
  flower: Flower2,
  money: Banknote,
  snack: Cookie,
  graduation: GraduationCap,
  sprout: Sprout,
  custom: Sparkles,
}

export function CategoryCard({ category }) {
  const Icon = categoryIcons[category.icon] ?? Flower2
  return (
    <Link className={`category-card theme-${category.theme}`} to={`/katalog?kategori=${encodeURIComponent(category.slug)}`}>
      <span className="category-icon"><Icon size={25} strokeWidth={1.5} aria-hidden="true" /></span>
      <span>{category.name}</span>
    </Link>
  )
}

export function ProductCard({ product }) {
  const { addItem } = useShop()
  const options = optionsFor(product)
  const path = productPath(product.slug)

  return (
    <article className="product-card">
      <Link className="product-photo" to={path} aria-label={`Lihat detail ${product.name}`}>
        <img src={asset(product.images[0])} alt={product.image_alt} loading="lazy" decoding="async" width="512" height="512" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </Link>
      <div className="product-body">
        <p className="product-category">{categoryName(product.category)}</p>
        <h3><Link to={path}>{product.name}</Link></h3>
        <p className="product-description">{product.description}</p>
        <div className="product-bottom">
          <strong>{options.length > 1 && <small>Mulai </small>}{rupiah(product.price)}</strong>
          {product.is_available && options.length === 1
            ? <button className="product-action" type="button" aria-label={`Tambah ${product.name} ke keranjang`} onClick={() => addItem(product, options[0], 1)}><ShoppingBag size={17} /> <Plus size={13} /></button>
            : <Link className="product-action text-action" to={path}>{product.is_available ? 'Pilih variasi' : 'Lihat detail'}</Link>}
        </div>
      </div>
    </article>
  )
}

export function Quantity({ quantity, onChange, label, minimum = 1 }) {
  const id = useId()
  return (
    <div className="quantity">
      <button type="button" aria-label={`Kurangi ${label}`} disabled={quantity <= minimum} onClick={() => onChange(quantity - 1)}><Minus size={15} /></button>
      <label className="sr-only" htmlFor={id}>{label}</label>
      <input id={id} type="number" inputMode="numeric" min={minimum} max={maxQuantity} value={quantity} onChange={(event) => {
        const next = event.target.valueAsNumber
        if (Number.isInteger(next) && next >= minimum) onChange(Math.min(next, maxQuantity))
      }} />
      <button type="button" aria-label={`Tambah ${label}`} disabled={quantity >= maxQuantity} onClick={() => onChange(quantity + 1)}><Plus size={15} /></button>
    </div>
  )
}

export function CatalogStatus() {
  const { products, catalogError, refreshProducts } = useShop()
  if (products) return null
  if (!catalogError) return <p className="content-status" role="status">Memuat katalog…</p>
  return (
    <div className="empty-state">
      <p>Katalog belum bisa dimuat.</p>
      <button className="button button-secondary" type="button" onClick={() => refreshProducts().catch(() => {})}>Coba lagi</button>
    </div>
  )
}

export function EmptyState({ icon: Icon = Search, title, description, children }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><Icon size={27} strokeWidth={1.5} aria-hidden="true" /></span>
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </div>
  )
}
