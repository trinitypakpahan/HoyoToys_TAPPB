import { useParams, useNavigate } from 'react-router-dom'
import { useMerchDetail } from '../hooks/useMerchandise'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { merch, loading } = useMerchDetail(id)

  if (loading) return <p style={{padding: 20}}>Loading...</p>
  if (!merch) return <p style={{padding: 20}}>Produk tidak ditemukan.</p>

  return (
    <div className="detail-container">
      <button className="btn-back" onClick={() => navigate(-1)}>← Kembali</button>
      <img src={merch.image_url} alt={merch.name} className="detail-img" />
      <div className="merch-cat">{merch.category}</div>
      <h2>{merch.name}</h2>
      <div className="detail-price">
        {merch.old_price && <del style={{fontSize: 16, color: '#aaa', marginRight: 10}}>${merch.old_price}</del>}
        ${merch.price}
      </div>
      <p style={{lineHeight: 1.6, color: '#555'}}>{merch.description}</p>
    </div>
  )
}