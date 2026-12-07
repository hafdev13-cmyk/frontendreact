import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import useCartLines from '../hooks/useCartLines'
import { Rows } from '../components/Summary'

const methods = { standard: ['Standard (3–5 days)', null], express: ['Express (1–2 days)', 15] }
const rules = {
  name: v => v.trim().length > 1 || 'Enter your full name',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email',
  address: v => v.trim().length > 4 || 'Enter your street address',
  city: v => v.trim().length > 1 || 'Enter your city',
  zip: v => /^[A-Za-z0-9 -]{3,10}$/.test(v) || 'Enter a valid postal code',
  card: v => v.replace(/\s/g, '').match(/^\d{16}$/) ? true : 'Card number must be 16 digits',
  exp: v => /^(0[1-9]|1[0-2])\/\d{2}$/.test(v) || 'Use MM/YY',
  cvc: v => /^\d{3,4}$/.test(v) || '3 or 4 digits',
}
const labels = { name: 'Full name', email: 'Email', address: 'Address', city: 'City', zip: 'Postal code', card: 'Card number', exp: 'Expiry (MM/YY)', cvc: 'CVC' }

export default function Checkout() {
  const { totals, promo, clearCart, setOrders } = useStore(), lines = useCartLines()
  const [v, setV] = useState({ name: '', email: '', address: '', city: '', zip: '', card: '', exp: '', cvc: '' })
  const [err, setErr] = useState({}), [method, setMethod] = useState('standard'), [done, setDone] = useState(null)
  const ship = method === 'express' ? 15 : null, t = totals(lines, ship)

  const submit = e => {
    e.preventDefault()
    const errs = {}; Object.keys(rules).forEach(k => { const r = rules[k](v[k]); if (r !== true) errs[k] = r })
    setErr(errs); if (Object.keys(errs).length) return
    const order = { id: `LL-${Math.floor(10000 + Math.random() * 89999)}`, date: new Date().toISOString().slice(0, 10), status: 'Processing', total: t.total,
      items: lines.map(l => ({ name: l.product.name, qty: l.qty })), lines, t }
    setOrders(o => [{ ...order, lines: undefined, t: undefined }, ...o]); setDone(order); clearCart()
  }
  const field = k => (<label key={k} className={err[k] ? 'bad' : ''}>{labels[k]}
    <input value={v[k]} inputMode={['card', 'cvc'].includes(k) ? 'numeric' : undefined} autoComplete="off" aria-invalid={!!err[k]}
      onChange={e => setV({ ...v, [k]: e.target.value })} />{err[k] && <small className="err">{err[k]}</small>}</label>)

  if (done) return (<div className="wrap"><div className="panel confirm" role="dialog" aria-label="Order confirmation"><h1>Thank you, your order is placed</h1>
    <p>Order number <b>{done.id}</b>. A confirmation is on its way to {v.email}.</p>
    <ul className="orders">{done.lines.map(l => <li key={l.key}><div>{l.qty}× {l.product.name}</div><small className="muted">{l.color}, {l.size}</small><b>${((l.product.sale ?? l.product.price) * l.qty).toFixed(2)}</b></li>)}</ul>
    <Rows t={done.t} promo={promo} /><Link className="btn" to="/shop">Continue shopping</Link></div></div>)
  if (!lines.length) return <div className="wrap empty"><h1>Nothing to check out</h1><Link className="btn" to="/shop">Continue shopping</Link></div>

  return (<form className="wrap sec" onSubmit={submit} noValidate><h1>Checkout</h1><div className="two">
    <div><fieldset className="panel"><legend>Shipping information</legend><div className="fgrid2">{['name', 'email', 'address', 'city', 'zip'].map(field)}</div></fieldset>
      <fieldset className="panel"><legend>Delivery method</legend>{Object.entries(methods).map(([k, [l, c]]) => (
        <label key={k} className="chk"><input type="radio" name="m" checked={method === k} onChange={() => setMethod(k)} />{l}: {c ? `$${c}` : 'Free over $75, otherwise $6'}</label>))}</fieldset>
      <fieldset className="panel"><legend>Payment details (demo only)</legend><div className="fgrid2">{['card', 'exp', 'cvc'].map(field)}</div></fieldset></div>
    <aside className="panel"><h2>Order summary</h2><ul className="orders">{lines.map(l => <li key={l.key}><div>{l.qty}× {l.product.name}</div><b>${((l.product.sale ?? l.product.price) * l.qty).toFixed(2)}</b></li>)}</ul>
      <Rows t={t} promo={promo} /><button className="btn full">Place order</button></aside></div></form>)
}
