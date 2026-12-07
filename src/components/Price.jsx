export default function Price({ p }) {
  return p.sale ? <span className="price"><b className="sale">${p.sale}</b> <s>${p.price}</s></span> : <span className="price"><b>${p.price}</b></span>
}
