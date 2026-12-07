import { useStore } from '../context/StoreContext'
import { products } from '../data/products'
export default function useCartLines() {
  const { cart } = useStore()
  return cart.map(i => ({ ...i, product: products.find(p => p.id === i.id) })).filter(l => l.product)
}
