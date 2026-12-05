import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { asset, flowerColorsFor, maxQuantity, optionsFor } from '../lib/shop.js'
import { bouquetColors } from '../config/category-colors.js'
import categories from '../data/categories.json'

const ShopContext = createContext(null)
const cartKey = 'florist-shop-cart-v1'

export function itemKey(productId, variantId = '', color = '', bouquetColor = '') {
  return JSON.stringify([productId, variantId, color, bouquetColor])
}

function readCart() {
  try {
    const entries = JSON.parse(localStorage.getItem(cartKey) ?? '[]')
    if (!Array.isArray(entries)) return []

    const unique = new Map()
    for (const entry of entries) {
      if (!Number.isInteger(entry?.product_id) || !Number.isInteger(entry.quantity) || entry.quantity < 1) continue
      const variantId = typeof entry.variant_id === 'string' ? entry.variant_id : ''
      const color = typeof entry.color === 'string' ? entry.color : ''
      const bouquetColor = typeof entry.bouquet_color === 'string' ? entry.bouquet_color : ''
      const key = itemKey(entry.product_id, variantId, color, bouquetColor)
      unique.set(key, {
        product_id: entry.product_id,
        variant_id: variantId,
        color,
        bouquet_color: bouquetColor,
        quantity: Math.min(maxQuantity, entry.quantity + (unique.get(key)?.quantity ?? 0)),
      })
    }
    return [...unique.values()]
  } catch {
    return []
  }
}

export function resolveCart(cart, products) {
  const byId = new Map(products.map((product) => [product.id, product]))

  return cart.map((entry) => {
    const product = byId.get(entry.product_id)
    const options = product ? optionsFor(product) : []
    const option = entry.variant_id ? options.find(({ id }) => id === entry.variant_id) : options[0]
    const color = entry.color ?? ''
    const bouquetColor = entry.bouquet_color ?? ''
    const available = Boolean(product?.is_available && option && (!color || flowerColorsFor(product).includes(color))
      && (!bouquetColor || bouquetColors.includes(bouquetColor)))
    return {
      key: itemKey(entry.product_id, entry.variant_id, color, bouquetColor),
      product,
      option,
      color,
      bouquetColor,
      quantity: entry.quantity,
      available,
      subtotal: available ? option.price * entry.quantity : 0,
    }
  })
}

export const sumCart = (items) => items.reduce((total, item) => total + item.subtotal, 0)

export function ShopProvider({ children }) {
  const [products, setProducts] = useState(null)
  const [catalogError, setCatalogError] = useState(false)
  const [cart, setCart] = useState(readCart)
  const [notice, setNotice] = useState(null)
  const pendingCatalog = useRef(null)
  const dismissNotice = useCallback(() => setNotice(null), [])

  const refreshProducts = useCallback(() => {
    if (pendingCatalog.current) return pendingCatalog.current
    setCatalogError(false)
    const request = fetch(asset('data/products.json'), { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error('Katalog tidak tersedia')
        return response.json()
      })
      .then((updatedProducts) => {
        if (!Array.isArray(updatedProducts)) throw new Error('Format katalog tidak valid')
        const catalog = updatedProducts.filter((product) => categories.some(({ slug }) => slug === product.category))
        setProducts(catalog)
        return catalog
      })
      .catch((error) => {
        setCatalogError(true)
        throw error
      })
      .finally(() => {
        pendingCatalog.current = null
      })
    pendingCatalog.current = request
    return request
  }, [])

  useEffect(() => {
    refreshProducts().catch(() => {})
  }, [refreshProducts])

  useEffect(() => {
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart))
    } catch {
      // Keep the session cart usable when browser storage is unavailable.
    }
  }, [cart])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 4200)
    return () => clearTimeout(timer)
  }, [notice])

  function addItem(product, option, quantity, color, bouquetColor, showNotice = true) {
    const colors = flowerColorsFor(product)
    if (!product.is_available || (colors.length ? !colors.includes(color) : color !== '') || !bouquetColors.includes(bouquetColor)) return
    const key = itemKey(product.id, option.id, color, bouquetColor)
    setCart((current) => {
      const existing = current.find((entry) => itemKey(entry.product_id, entry.variant_id, entry.color, entry.bouquet_color) === key)
      if (!existing) return [...current, { product_id: product.id, variant_id: option.id, color, bouquet_color: bouquetColor, quantity }]
      return current.map((entry) => entry === existing
        ? { ...entry, quantity: Math.min(maxQuantity, entry.quantity + quantity) }
        : entry)
    })
    if (showNotice) setNotice({ name: product.name })
  }

  function changeItem(key, quantity) {
    setCart((current) => current.flatMap((entry) => {
      if (itemKey(entry.product_id, entry.variant_id, entry.color, entry.bouquet_color) !== key) return [entry]
      if (quantity < 1) return []
      return [{ ...entry, quantity: Math.min(maxQuantity, quantity) }]
    }))
  }

  const items = useMemo(() => resolveCart(cart, products ?? []), [cart, products])
  const value = {
    products, catalogError, refreshProducts,
    cart, items, total: sumCart(items),
    count: cart.reduce((count, entry) => count + entry.quantity, 0),
    addItem, changeItem, clearCart: () => setCart([]),
    notice, dismissNotice,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export const useShop = () => useContext(ShopContext)
