import { useState, useEffect, useMemo } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { products, categories, catSlug, priceOf } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const { categoryName } = useParams(), [sp] = useSearchParams(), q = (sp.get('q') || '').trim().toLowerCase()
  const init = { cat: 'all', max: 200, rating: 0, sale: false, isNew: false, inStock: false, sort: 'popular' }
  const [f, setF] = useState(init), [loading, setLoading] = useState(false)
  const set = (k, v) => setF(s => ({ ...s, [k]: v }))
  const cat = categoryName ? categories.find(c => catSlug(c) === categoryName) : f.cat === 'all' ? null : f.cat

  const list = useMemo(() => {
    const r = products.filter(p => (!cat || p.category === cat) && priceOf(p) <= f.max && p.rating >= f.rating
      && (!f.sale || p.sale) && (!f.isNew || p.tags.includes('New')) && (!f.inStock || p.stock > 0)
      && (!q || `${p.name} ${p.category}`.toLowerCase().includes(q)))
    const s = { low: (a, b) => priceOf(a) - priceOf(b), high: (a, b) => priceOf(b) - priceOf(a), popular: (a, b) => b.rating * b.reviews - a.rating * a.reviews }
    return r.sort(s[f.sort])
  }, [cat, f, q])

  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), 250); return () => clearTimeout(t) }, [cat, f, q])
  const reset = () => setF(init)

  return (<div className="wrap sec"><h1>{cat || (q ? `Results for “${sp.get('q')}”` : 'All products')}</h1>
    <div className="shop">
      <aside className="filters" aria-label="Filters">
        {!categoryName && <label>Category<select value={f.cat} onChange={e => set('cat', e.target.value)}><option value="all">All</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label>}
        {categoryName && <p>{categories.map(c => <Link key={c} to={`/category/${catSlug(c)}`} className={c === cat ? 'cur' : ''}>{c}</Link>)}</p>}
        <label>Max price: ${f.max}<input type="range" min="20" max="200" step="5" value={f.max} onChange={e => set('max', +e.target.value)} /></label>
        <label>Minimum rating<select value={f.rating} onChange={e => set('rating', +e.target.value)}><option value="0">Any</option><option value="4">4★ & up</option><option value="4.5">4.5★ & up</option></select></label>
        <label className="chk"><input type="checkbox" checked={f.sale} onChange={e => set('sale', e.target.checked)} />On sale</label>
        <label className="chk"><input type="checkbox" checked={f.isNew} onChange={e => set('isNew', e.target.checked)} />New arrivals</label>
        <label className="chk"><input type="checkbox" checked={f.inStock} onChange={e => set('inStock', e.target.checked)} />In stock only</label>
        <button className="btn ghost sm" onClick={reset}>Reset filters</button>
      </aside>
      <div><div className="row"><span className="muted">{list.length} products</span>
        <label>Sort <select value={f.sort} onChange={e => set('sort', e.target.value)}><option value="popular">Popularity</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
        {loading ? <div className="grid">{Array.from({ length: 6 }, (_, i) => <div key={i} className="skel" />)}</div>
          : list.length === 0 ? <div className="empty"><p>No products match your search or filters.</p><button className="btn" onClick={reset}>Reset filters</button></div>
          : <div className="grid">{list.map(p => <ProductCard key={p.id} p={p} />)}</div>}
      </div></div></div>)
}
