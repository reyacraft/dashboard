import { appConfig } from '../config/app.config.js'
import { flowerColorsByCategory } from '../config/category-colors.js'

const priceFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: appConfig.currency,
  maximumFractionDigits: 0,
})

export const rupiah = (value) => priceFormatter.format(value)
export const startingPrice = (value) => `Mulai dari ${rupiah(value)}`
export const flowerColorsFor = (product) => flowerColorsByCategory[product.category] ?? []
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`
export const pagesDemo = import.meta.env.MODE === 'pages'
export const adminNumber = !pagesDemo && /^[1-9]\d{7,14}$/.test(appConfig.whatsappNumber) ? appConfig.whatsappNumber : ''
export const contactUrl = adminNumber ? `https://wa.me/${adminNumber}` : ''
export const instagramUrl = !pagesDemo && appConfig.instagramUrl.startsWith('https://') ? appConfig.instagramUrl : ''
export const maxQuantity = 99

const dateParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export function todayInJakarta() {
  const parts = Object.fromEntries(dateParts.formatToParts(new Date()).map(({ type, value }) => [type, value]))
  return `${parts.year}-${parts.month}-${parts.day}`
}

export function optionsFor(product) {
  return product.variants?.length
    ? product.variants.map((option) => ({ ...option, price: option.price ?? product.price }))
    : [{ id: '', name: '', price: product.price }]
}

export function orderMessage({ name, phone, date, time, method, address, notes }, items, total) {
  const dateLabel = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
  const products = items.flatMap(({ product, option, color, bouquetColor, quantity }, index) => [
    `${index + 1}. ${product.name}${option.name ? ` (${option.name})` : ''}`,
    `   Jumlah: ${quantity}`,
    `   Warna bunga: ${color || 'Diskusikan dengan admin'}`,
    `   Warna buket: ${bouquetColor || 'Diskusikan dengan admin'}`,
    `   Harga per buket: ${startingPrice(option.price)}`,
  ])

  return [
    `Halo ${appConfig.businessName}, saya ingin memesan buket.`,
    '',
    '*DETAIL PEMESANAN*',
    `Nama: ${name}`,
    ...(phone ? [`Nomor WhatsApp: ${phone}`] : []),
    '',
    '*PRODUK*',
    ...products,
    '',
    `*PERKIRAAN TOTAL PRODUK: ${startingPrice(total)}*`,
    'Mohon konfirmasi harga akhir dan ketersediaan warna.',
    '',
    `Tanggal Dibutuhkan: ${dateLabel}`,
    ...(time ? [`Waktu: ${time.replace(':', '.')} WIB`] : []),
    `Metode Penerimaan: ${method === 'delivery' ? 'Delivery / Pengiriman' : 'Pickup / Ambil sendiri'}`,
    ...(method === 'delivery' ? [`Alamat: ${address}`] : []),
    ...(notes ? ['', 'Catatan:', notes] : []),
    '',
    'Terima kasih.',
  ].join('\n')
}
