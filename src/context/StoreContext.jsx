import { createContext, useContext, useState, useCallback } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)
export const PROMOS = { SAVE10: 0.1 }
const seedOrders = [
  { id: 'LL-47790', date: '2026-11-18', status: 'Shipped', total: 99.0, items: [{ name: 'Leather Court Sneaker', qty: 1 }] },
  { id: 'LL-48213', date: '2026-10-02', status: 'Delivered', total: 143.2, items: [{ name: 'Merino Crew Sweater', qty: 1 }, { name: 'Wool Beanie', qty: 2 }] },
]

export function StoreProvider({ children }) {
  const [cart, setCart] = useLocalStorage('ll-cart', [])
  const [wishlist, setWishlist] = useLocalStorage('ll-wish', [])
  const [orders, setOrders] = useLocalStorage('ll-orders', seedOrders)
  const [promo, setPromo] = useLocalStorage('ll-promo', null)
  const [drawer, setDrawer] = useState(false)
  const [toasts, setToasts] = useState([])

  const toast = useCallback(msg => {
    const id = Date.now() + Math.random()
    setToasts(t => [...t, { id, msg }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600)
  }, [])

  const addToCart = (p, { size = p.sizes[0], color = p.colors[0], qty = 1 } = {}) => {
    if (p.stock === 0) return toast('Sorry, that item is out of stock')
    const key = `${p.id}|${size}|${color}`
    setCart(c => c.find(i => i.key === key)
      ? c.map(i => i.key === key ? { ...i, qty: Math.min(i.qty + qty, p.stock) } : i)
      : [...c, { key, id: p.id, size, color, qty }])
    toast(`${p.name} added to cart`)
  }
  const removeItem = key => { setCart(c => c.filter(i => i.key !== key)); toast('Item removed') }
  const setQty = (key, qty) => setCart(c => c.map(i => i.key === key ? { ...i, qty: Math.max(1, qty) } : i))
  const clearCart = () => { setCart([]); setPromo(null) }
  const toggleWish = p => {
    const has = wishlist.includes(p.id)
    setWishlist(w => has ? w.filter(x => x !== p.id) : [...w, p.id])
    toast(has ? 'Removed from wishlist' : 'Saved to wishlist')
  }
  const applyPromo = code => {
    const c = code.trim().toUpperCase()
    if (PROMOS[c]) { setPromo(c); toast(`Promo ${c} applied: ${PROMOS[c] * 100}% off`); return true }
    toast('That promo code is not valid'); return false
  }
  const totals = (lines, shipping = null) => {
    const subtotal = lines.reduce((s, l) => s + (l.product.sale ?? l.product.price) * l.qty, 0)
    const discount = promo ? subtotal * PROMOS[promo] : 0
    const ship = lines.length === 0 ? 0 : shipping ?? (subtotal - discount >= 75 ? 0 : 6)
    const tax = (subtotal - discount) * 0.08
    return { subtotal, discount, ship, tax, total: subtotal - discount + ship + tax }
  }
  const count = cart.reduce((s, i) => s + i.qty, 0)

  return <Ctx.Provider value={{ cart, count, wishlist, orders, setOrders, promo, setPromo, drawer, setDrawer, toasts, toast,
    addToCart, removeItem, setQty, clearCart, toggleWish, applyPromo, totals }}>{children}</Ctx.Provider>
}
