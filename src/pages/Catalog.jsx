import { useEffect, useRef, useState } from 'react'
import { ImageOff, Search, ShoppingBag } from 'lucide-react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Breadcrumbs, PageIntro, usePageTitle } from '../components/Layout.jsx'
import { CatalogStatus, EmptyState, ProductCard, Quantity, categoryName } from '../components/Products.jsx'
import { bouquetColors } from '../config/category-colors.js'
import { appConfig } from '../config/app.config.js'
import { useShop } from '../context/ShopContext.jsx'
import categories from '../data/categories.json'
import { asset, flowerColorsFor, optionsFor, startingPrice } from '../lib/shop.js'

const sortOptions = [
  ['featured', 'Rekomendasi'],
  ['price-asc', 'Harga awal terendah'],
  ['price-desc', 'Harga awal tertinggi'],
]

export function Catalog() {
  usePageTitle('Katalog')
  const { products } = useShop()
  const [params, setParams] = useSearchParams()
  const { state } = useLocation()
  const search = useRef(null)
  const query = params.get('q') ?? ''
  const category = categories.some(({ slug }) => slug === params.get('kategori')) ? params.get('kategori') : ''
  const sort = sortOptions.some(([key]) => key === params.get('urut')) ? params.get('urut') : 'featured'

  useEffect(() => {
    if (state?.focusSearch) {
      search.current?.focus({ preventScroll: true })
      search.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [state])

  function update(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: key === 'q' })
  }

  const matching = products?.filter((product) =>
    (!category || product.category === category) && product.name.toLocaleLowerCase('id-ID').includes(query.trim().toLocaleLowerCase('id-ID')),
  ) ?? []
  const sorted = matching.sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    return Number(b.is_featured) - Number(a.is_featured)
  })

  return (
    <>
      <PageIntro title="Katalog buket" description="Temukan buket untuk wisuda, ulang tahun, atau kejutan kecil di hari biasa." />
      <section className="shell catalog-content" aria-label="Daftar buket">
        <div className="catalog-controls">
          <label className="search-field">
            <Search size={20} aria-hidden="true" />
            <span className="sr-only">Cari nama buket</span>
            <input type="search" ref={search} placeholder="Cari nama buket…" value={query} onChange={(event) => update('q', event.target.value)} />
          </label>
          <label className="sort-field">
            <span>Urutkan</span>
            <select value={sort} onChange={(event) => update('urut', event.target.value === 'featured' ? '' : event.target.value)}>
              {sortOptions.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
        </div>
        <div className="filter-list" aria-label="Kategori buket">
          <button type="button" aria-pressed={!category} onClick={() => update('kategori', '')}>Semua</button>
          {categories.map(({ id, name, slug }) => <button key={id} type="button" aria-pressed={category === slug} onClick={() => update('kategori', slug)}>{name}</button>)}
        </div>
        <CatalogStatus />
        {products && (
          <>
            <div className="catalog-results">
              <h2 className="sr-only">Hasil pencarian buket</h2>
              <p className="results-count" role="status">{sorted.length} buket ditemukan</p>
              {appConfig.exampleCatalog && <p className="example-note">Foto dan harga contoh</p>}
            </div>
            {sorted.length > 0
              ? <div className="products-grid">{sorted.map((product) => <ProductCard key={product.id} product={product} />)}</div>
              : <EmptyState title="Buket belum ditemukan" description="Coba kata kunci atau kategori lain."><button className="button button-secondary" type="button" onClick={() => setParams({})}>Hapus filter</button></EmptyState>}
          </>
        )}
      </section>
    </>
  )
}

function ProductView({ product }) {
  const [photoIndex, setPhotoIndex] = useState(0)
  const [optionId, setOptionId] = useState('')
  const [color, setColor] = useState('')
  const [bouquetColor, setBouquetColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useShop()
  const navigate = useNavigate()
  const options = optionsFor(product)
  const option = options.find(({ id }) => id === optionId) ?? options[0]
  const colors = flowerColorsFor(product)
  const canOrder = (colors.length === 0 || colors.includes(color)) && bouquetColors.includes(bouquetColor)

  function buyNow() {
    addItem(product, option, quantity, color, bouquetColor, false)
    navigate('/checkout')
  }

  return (
    <div className="shell detail-page">
      <Breadcrumbs trail={[[ 'Katalog', '/katalog' ], [product.name]]} />
      <div className="detail-grid">
        <div className="gallery">
          <img className="gallery-main" src={asset(product.images[photoIndex] ?? product.images[0])} alt={photoIndex ? `Tampilan dekat ${product.image_alt.toLocaleLowerCase('id-ID')}` : product.image_alt} width="640" height="640" />
          {product.images.length > 1 && (
            <div className="gallery-thumbs" aria-label="Galeri produk">
              {product.images.map((path, index) => (
                <button key={path} type="button" aria-pressed={index === photoIndex} aria-label={`Tampilkan foto ${index + 1}`} onClick={() => setPhotoIndex(index)}>
                  <img src={asset(path)} alt="" width="76" height="76" />
                </button>
              ))}
            </div>
          )}
          {appConfig.exampleCatalog && <p className="example-note gallery-note">Foto dan harga contoh</p>}
        </div>
        <div className="detail-info">
          <Link className="eyebrow" to={`/katalog?kategori=${product.category}`}>{categoryName(product.category)}</Link>
          <h1>{product.name}</h1>
          <p className="detail-price">{startingPrice(option.price)}</p>
          <p className="example-note">Harga akhir dikonfirmasi oleh admin.</p>
          <p className={`availability ${product.is_available ? 'available' : 'unavailable'}`}>{product.is_available ? 'Tersedia untuk dipesan' : 'Sedang tidak tersedia'}</p>
          <p className="detail-description">{product.details ?? product.description}</p>
          {product.is_available && (
            <div className="detail-options">
              {options.length > 1 && (
                <fieldset className="variant-list">
                  <legend>{product.variant_label ?? 'Ukuran buket'}</legend>
                  <div>{options.map(({ id, name }) => (
                    <label key={id}><input type="radio" name="variant" checked={option.id === id} onChange={() => setOptionId(id)} /> <span>{name}</span></label>
                  ))}</div>
                </fieldset>
              )}
              {colors.length > 0 && (
                <fieldset className="variant-list color-options">
                  <legend>Warna bunga</legend>
                  <div>{colors.map((name) => (
                    <label key={name}><input type="radio" name="color" checked={color === name} onChange={() => setColor(name)} /> <span>{name}</span></label>
                  ))}</div>
                </fieldset>
              )}
              <fieldset className="variant-list color-options">
                <legend>Warna buket (bungkus)</legend>
                <div>{bouquetColors.map((name) => (
                  <label key={name}><input type="radio" name="bouquetColor" checked={bouquetColor === name} onChange={() => setBouquetColor(name)} /> <span>{name}</span></label>
                ))}</div>
              </fieldset>
              <div className="quantity-group">
                <span>Jumlah</span>
                <Quantity label="jumlah pesanan" quantity={quantity} onChange={setQuantity} />
              </div>
              <div className="detail-actions">
                <button className="button button-secondary" type="button" disabled={!canOrder} onClick={() => addItem(product, option, quantity, color, bouquetColor)}><ShoppingBag size={18} /> Tambah ke keranjang</button>
                <button className="button button-primary" type="button" disabled={!canOrder} onClick={buyNow}>Pesan sekarang</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function ProductDetail() {
  const { slug } = useParams()
  const { products } = useShop()
  const product = products?.find((item) => item.slug === slug)
  usePageTitle(product?.name ?? 'Detail buket')
  if (!products) return <div className="shell section"><CatalogStatus /></div>
  if (product) return <ProductView key={product.id} product={product} />

  return (
    <div className="shell section">
      <EmptyState icon={ImageOff} title="Buket tidak ditemukan" description="Lihat koleksi untuk menemukan buket lainnya.">
        <Link className="button button-primary" to="/katalog">Kembali ke katalog</Link>
      </EmptyState>
    </div>
  )
}
