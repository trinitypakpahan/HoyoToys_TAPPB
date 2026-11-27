import { Link } from 'react-router-dom'

export default function MerchCard({ item }) {
  return (
    <Link to={`/merch/${item.id}`} className="merch-card">
      <img src={item.image_url} alt={item.name} className="merch-img" />
      <div className="merch-info">
        <div className="merch-cat">{item.category}</div>
        <div className="merch-name">{item.name}</div>
        <div className="merch-price">
          {item.old_price && <del>${item.old_price}</del>}
          <span>${item.price}</span>
        </div>
      </div>
    </Link>
  )
}