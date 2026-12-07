import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import Stars from './Stars'
import Price from './Price'
export default function ProductCard({ p }) {
  const { wishlist, toggleWish, addToCart } = useStore()
  const saved = wishlist.includes(p.id)
  return (<article className="card">
    <div className="imgwrap">
      <Link to={`/product/${p.id}`}><img src={p.images[0]} alt={p.name} loading="lazy" /></Link>
      {p.tags.map(t => <span key={t} className={`tag ${t.toLowerCase()}`}>{t}</span>)}
      <button className={`heart ${saved ? 'on' : ''}`} onClick={() => toggleWish(p)} aria-pressed={saved} aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}>{saved ? '♥' : '♡'}</button>
    </div>
    <div className="cbody">
      <small className="muted">{p.category}</small>
      <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
      <Stars rating={p.rating} /><Price p={p} />
      <button className="btn sm" disabled={p.stock === 0} onClick={() => addToCart(p)}>{p.stock === 0 ? 'Out of stock' : 'Quick add'}</button>
    </div></article>)
}
