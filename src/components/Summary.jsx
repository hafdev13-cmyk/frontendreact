import { useState } from 'react'
import { useStore } from '../context/StoreContext'
export const Rows = ({ t, promo }) => (<dl className="rows">
  <dt>Subtotal</dt><dd>${t.subtotal.toFixed(2)}</dd>
  {t.discount > 0 && <><dt>Promo {promo}</dt><dd>−${t.discount.toFixed(2)}</dd></>}
  <dt>Shipping</dt><dd>{t.ship === 0 ? 'Free' : `$${t.ship.toFixed(2)}`}</dd>
  <dt>Estimated tax</dt><dd>${t.tax.toFixed(2)}</dd>
  <dt className="tot">Total</dt><dd className="tot">${t.total.toFixed(2)}</dd></dl>)
export function PromoBox() {
  const { applyPromo, promo, setPromo } = useStore(), [v, setV] = useState('')
  return promo ? <p className="muted">Code <b>{promo}</b> applied. <button className="link" onClick={() => setPromo(null)}>Remove</button></p> :
    <form className="promo" onSubmit={e => { e.preventDefault(); if (applyPromo(v)) setV('') }}>
      <input aria-label="Promo code" placeholder="Promo code (try SAVE10)" value={v} onChange={e => setV(e.target.value)} /><button className="btn sm ghost">Apply</button></form>
}
