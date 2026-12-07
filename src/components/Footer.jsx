import { Link } from 'react-router-dom'
export default function Footer() {
  return (<footer className="footer"><div className="wrap fgrid">
    <div><strong className="logo">Loom &amp; Lane</strong><p>Everyday goods, made to last.</p></div>
    <div><h4>Store</h4><Link to="/shop">All products</Link><Link to="/category/apparel">Apparel</Link><Link to="/category/home">Home</Link></div>
    <div><h4>Support</h4><Link to="/account">Track an order</Link><a href="mailto:help@loomandlane.example">help@loomandlane.example</a><span>Mon–Fri, 9am–6pm</span></div>
    <div><h4>We accept</h4><div className="pay"><span>Visa</span><span>Mastercard</span><span>PayPal</span><span>Apple Pay</span></div></div>
  </div><p className="copy">© 2026 Loom &amp; Lane. Demo store: no real payments.</p></footer>)
}
