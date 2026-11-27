import { useMerchandise } from '../hooks/useMerchandise'
import MerchCard from '../components/MerchCard'

export default function Shop() {
  const { merch, loading, error } = useMerchandise()
  return (
    <div>
      <h1 className="page-title">Shop Catalog</h1>
      {loading && <p style={{padding: '0 20px'}}>Loading...</p>}
      <div className="product-grid">
        {merch.map(item => <MerchCard key={item.id} item={item} />)}
      </div>
    </div>
  )
}