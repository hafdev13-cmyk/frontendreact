import { Link, NavLink, useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
export default function Navbar() {
  const { count, wishlist, setDrawer } = useStore()
  const nav = useNavigate(), { pathname } = useLocation(), [sp] = useSearchParams()
  const onSearch = e => nav(`/shop${e.target.value ? `?q=${encodeURIComponent(e.target.value)}` : ''}`, { replace: pathname === '/shop' })
  return (<header className="nav"><div className="wrap navin">
    <Link to="/" className="logo">Loom &amp; Lane</Link>
    <nav aria-label="Main" className="links"><NavLink to="/shop">Shop</NavLink><NavLink to="/category/apparel">Apparel</NavLink><NavLink to="/category/home">Home</NavLink><NavLink to="/account">Account</NavLink></nav>
    <input className="search" type="search" aria-label="Search products" placeholder="Search products" value={pathname === '/shop' ? sp.get('q') || '' : ''} onChange={onSearch} />
    <Link to="/wishlist" className="icon" aria-label={`Wishlist, ${wishlist.length} items`}>♡{wishlist.length > 0 && <b className="badge">{wishlist.length}</b>}</Link>
    <button className="icon" onClick={() => setDrawer(true)} aria-label={`Open cart, ${count} items`}>Cart{count > 0 && <b className="badge">{count}</b>}</button>
  </div></header>)
}
