import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
export default function CartLines({ lines }) {
  const { setQty, removeItem } = useStore()
  return <ul className="lines">{lines.map(l => (
    <li key={l.key}>
      <img src={l.product.images[0]} alt="" />
      <div><Link to={`/product/${l.id}`}>{l.product.name}</Link><small className="muted">{l.color}, {l.size}</small>
        <div className="qty"><button aria-label="Decrease quantity" onClick={() => setQty(l.key, l.qty - 1)}>−</button><span>{l.qty}</span>
          <button aria-label="Increase quantity" disabled={l.qty >= l.product.stock} onClick={() => setQty(l.key, l.qty + 1)}>+</button>
          <button className="link" onClick={() => removeItem(l.key)}>Remove</button></div></div>
      <b>${((l.product.sale ?? l.product.price) * l.qty).toFixed(2)}</b>
    </li>))}</ul>
}
