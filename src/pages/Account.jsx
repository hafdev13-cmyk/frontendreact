import { useStore } from '../context/StoreContext'
export default function Account() {
  const { orders } = useStore()
  return (<div className="wrap sec"><h1>Your account</h1>
    <div className="panel profile"><div className="avatar" aria-hidden>Haftom Gebrehiwet</div><div><b>Haftom Gebrehiwet</b><br /><span className="muted">maya@example.com · Member since 2025</span></div></div>
    <h2>Order history</h2>
    <ul className="orders">{orders.map(o => (<li key={o.id}><div><b>{o.id}</b><br /><small className="muted">{o.date}</small></div>
      <div>{o.items.map(i => `${i.qty}× ${i.name}`).join(', ')}</div><span className={`status ${o.status.toLowerCase()}`}>{o.status}</span><b>${o.total.toFixed(2)}</b></li>))}</ul></div>)
}
