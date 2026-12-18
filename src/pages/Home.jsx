import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products, categories, catSlug } from '../data/products'
import ProductCard from '../components/ProductCard'
export default function Home() {
  const [email, setEmail] = useState(''), [state, setState] = useState('')
  const best = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4)
  const submit = e => {
    e.preventDefault()
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'ok' : 'err')
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setEmail('')
  }
  return (<>
    <section className="hero"><div className="wrap herogrid">
      <div><h1>that get better the longer you keep them.</h1>
        <p>Considered clothing, homeware and tools from makers we trust. Free delivery over $75.</p>
        <Link className="btn" to="/shop">Shop the collection</Link>
         <Link className="btn" to="/store">Store the collection</Link>
        
        </div>
      <img src="https://images.pexels.com/photos/6214155/pexels-photo-6214155.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Linen and ceramics arranged on an oak table" />
    </div></section>
    <section className="wrap sec"><h2>Shop by category</h2>
      <div className="catgrid">{categories.map(c => (
        <Link key={c} to={`/category/${catSlug(c)}`} className="cat"><img src={`https://picsum.photos/seed/cat-${catSlug(c)}/500/500`} alt="" loading="lazy" /><span>{c}</span></Link>))}</div></section>
    <section className="wrap sec"><div className="row"><h2>Best sellers</h2><Link to="/shop">See all products</Link></div>
      <div className="grid">{best.map(p => <ProductCard key={p.id} p={p} />)}</div></section>
    <section className="strip"><div className="wrap stripgrid">
      <p><b>Delivered in 2–4 days</b>Tracked from our door to yours.</p>
      <p><b>Secure checkout</b>Encrypted payments, always.</p>
      <p><b>30-day returns</b>Changed your mind? Send it back free.</p></div></section>
    <section className="wrap sec news"><h2>Get first access to new drops</h2>
      <form onSubmit={submit} noValidate><label htmlFor="nl" className="sr">Email address</label>
        <input id="nl" type="email" placeholder="you@example.com" value={email} onChange={e => { setEmail(e.target.value); setState('') }} aria-invalid={state === 'err'} />
        <button className="btn">Subscribe</button></form>
      <p role="status" className={state === 'err' ? 'err' : 'okmsg'}>{state === 'ok' && 'You’re subscribed. Check your inbox to confirm.'}{state === 'err' && 'Enter a valid email address, like you@example.com.'}</p></section>
  </>)
}
