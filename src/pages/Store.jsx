import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Store() {
  return (
    <section className="wrap sec store-page">
      <div className="row">
        <h1>Our Collection</h1>
        <Link className="btn" to="/">Back to Home</Link>
      </div>

      <div className="grid">
        {products.map(p => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  )
}