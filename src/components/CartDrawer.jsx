import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import useCartLines from '../hooks/useCartLines'
import CartLines from './CartLines'
import { Rows, PromoBox } from './Summary'
export default function CartDrawer() {
  const { drawer, setDrawer, totals, promo } = useStore(), lines = useCartLines(), t = totals(lines)
  useEffect(() => { const f = e => e.key === 'Escape' && setDrawer(false); window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f) }, [setDrawer])
  const close = () => setDrawer(false)
  return (<>
    <div className={`scrim ${drawer ? 'open' : ''}`} onClick={close} />
    <aside className={`drawer ${drawer ? 'open' : ''}`} role="dialog" aria-label="Shopping cart" aria-hidden={!drawer}>
      <div className="dhead"><h2>Your cart</h2><button className="icon" onClick={close} aria-label="Close cart">✕</button></div>
      {lines.length === 0 ? <div className="empty"><p>Your cart is empty.</p><Link className="btn" to="/shop" onClick={close}>Start shopping</Link></div> : <>
        <div className="dbody"><CartLines lines={lines} /></div>
        <div className="dfoot"><PromoBox /><Rows t={t} promo={promo} />
          <Link className="btn" to="/checkout" onClick={close}>Checkout</Link>
          <Link className="btn ghost" to="/cart" onClick={close}>View full cart</Link></div></>}
    </aside></>)
}
