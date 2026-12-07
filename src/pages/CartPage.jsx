import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import useCartLines from '../hooks/useCartLines'
import CartLines from '../components/CartLines'
import { Rows, PromoBox } from '../components/Summary'
export default function CartPage() {
  const { totals, promo } = useStore(), lines = useCartLines(), t = totals(lines)
  if (!lines.length) return <div className="wrap empty"><h1>Your cart is empty</h1><p>Add something you love and it will show up here.</p><Link className="btn" to="/shop">Continue shopping</Link></div>
  return (<div className="wrap sec"><h1>Your cart</h1><div className="two"><CartLines lines={lines} />
    <aside className="panel"><h2>Order summary</h2><PromoBox /><Rows t={t} promo={promo} /><Link className="btn" to="/checkout">Go to checkout</Link></aside></div></div>)
}
