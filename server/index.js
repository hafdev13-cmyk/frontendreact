import express from 'express'
import cors from 'cors'
import { products, categories, catSlug, priceOf } from './products.js'
const app = express()
const PORT = process.env.PORT || 4000

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/products', (req, res) => {
  const { category, q } = req.query
  let list = products

  if (category && category !== 'all') {
    list = list.filter(p => catSlug(p.category) === catSlug(category))
  }
  if (q) {
    const term = String(q).trim().toLowerCase()
    list = list.filter(
      p => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
    )
  }

  res.json({
    categories,
    products: list.map(p => ({ ...p, effectivePrice: priceOf(p) })),
  })
})

app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const product = products.find(p => p.id === id)
  if (!product) return res.status(404).json({ error: 'Product not found' })
  res.json({ ...product, effectivePrice: priceOf(product) })
})

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`)
})