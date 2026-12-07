import { useStore } from '../context/StoreContext'
export default function Toasts() {
  const { toasts } = useStore()
  return <div className="toasts" role="status" aria-live="polite">{toasts.map(t => <div key={t.id} className="toast">{t.msg}</div>)}</div>
}
