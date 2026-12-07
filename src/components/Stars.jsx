export default function Stars({ rating, reviews }) {
  const r = Math.round(rating)
  return <span className="stars" aria-label={`${rating} out of 5 stars`}>{'★'.repeat(r)}<i>{'★'.repeat(5 - r)}</i> <small>{rating}{reviews ? ` (${reviews})` : ''}</small></span>
}
