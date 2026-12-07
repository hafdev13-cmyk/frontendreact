import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'
export default function Wishlist() {
  const { wishlist, addToCart, toggleWish } = useStore(), items = products.filter(p => wishlist.includes(p.id))
  if (!items.length) return <div className="wrap empty"><h1>Your wishlist is empty</h1><p>Tap the heart on any product to save it here.</p><Link className="btn" to="/shop">Browse products</Link></div>
  return (<div className="wrap sec"><h1>Wishlist ({items.length})</h1><div className="grid">{items.map(p => (
    <div key={p.id}><ProductCard p={p} /><button className="btn ghost sm full" disabled={!p.stock} onClick={() => { addToCart(p); toggleWish(p) }}>Move to cart</button></div>))}</div></div>)
}
