import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import Stars from '../components/Stars'
import Price from '../components/Price'
import ProductCard from '../components/ProductCard'

export default function ProductPage() {
  const { id } = useParams(), p = products.find(x => x.id === +id)
  if (!p) return <div className="wrap empty"><h1>Product not found</h1><Link className="btn" to="/shop">Back to shop</Link></div>
  return <Detail key={p.id} p={p} />
}
function Detail({ p }) {
  const { addToCart, toggleWish, wishlist, setDrawer } = useStore()
  const [img, setImg] = useState(0), [size, setSize] = useState(p.sizes[0]), [color, setColor] = useState(p.colors[0]), [qty, setQty] = useState(1)
  const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4)
  const out = p.stock === 0, saved = wishlist.includes(p.id)
  return (<div className="wrap sec">
    <p className="muted"><Link to="/shop">Shop</Link> / {p.category}</p>
    <div className="pdp">
      <div className="gallery"><img className="main" src={p.images[img]} alt={`${p.name}, view ${img + 1}`} />
        <div className="thumbs">{p.images.map((s, i) => <button key={s} className={i === img ? 'on' : ''} onClick={() => setImg(i)} aria-label={`Show view ${i + 1}`}><img src={s} alt="" /></button>)}</div></div>
      <div className="info"><h1>{p.name}</h1><Stars rating={p.rating} reviews={p.reviews} /><Price p={p} />
        <p className={out ? 'err' : p.stock < 10 ? 'low' : 'okmsg'}>{out ? 'Out of stock' : p.stock < 10 ? `Only ${p.stock} left` : 'In stock'}</p>
        <p>{p.description} Made with care and tested for everyday use.</p>
        <fieldset><legend>Color: {color}</legend>{p.colors.map(c => <button key={c} className={`opt ${c === color ? 'on' : ''}`} aria-pressed={c === color} onClick={() => setColor(c)}>{c}</button>)}</fieldset>
        {p.sizes.length > 1 && <fieldset><legend>Size: {size}</legend>{p.sizes.map(s => <button key={s} className={`opt ${s === size ? 'on' : ''}`} aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>)}</fieldset>}
        <div className="qty big"><button aria-label="Decrease quantity" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button><span aria-live="polite">{qty}</span><button aria-label="Increase quantity" onClick={() => setQty(q => Math.min(p.stock || 1, q + 1))}>+</button></div>
        <div className="actions"><button className="btn" disabled={out} onClick={() => { addToCart(p, { size, color, qty }); setDrawer(true) }}>Add to cart</button>
          <button className="btn ghost" aria-pressed={saved} onClick={() => toggleWish(p)}>{saved ? '♥ Saved' : '♡ Save to wishlist'}</button></div>
      </div></div>
    <h2 className="sec">You may also like</h2><div className="grid">{related.map(r => <ProductCard key={r.id} p={r} />)}</div></div>)
}
