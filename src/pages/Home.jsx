import { useState } from 'react'
import { useMerchandise } from '../hooks/useMerchandise'
import MerchCard from '../components/MerchCard'

export default function Home() {
  const { merch, loading, error } = useMerchandise()
  const [search, setSearch] = useState('')

  const filtered = merch.filter(m => m.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div className="top-navbar">
        <img src="/logo-hoyo.png" alt="HoyoVerse" className="logo-hoyo" />
        <div className="search-bar">
          <input type="text" placeholder="Search for products" onChange={(e) => setSearch(e.target.value)} />
          <button className="search-btn">search</button>
        </div>
      </div>
      <div className="category-menu">
        <span>Shop All</span><span>Genshin Impact</span><span>Honkai: Star Rail</span>
        <span>Honkai Impact 3rd</span><span>Zenless Zone Zero</span>
      </div>

      <h1 className="page-title">All Merchandise</h1>
      
      {loading && <p style={{padding: '0 20px'}}>Memuat produk...</p>}
      {error && <p style={{padding: '0 20px', color: 'red'}}>{error}</p>}
      
      <div className="product-grid">
        {filtered.map(item => <MerchCard key={item.id} item={item} />)}
      </div>
    </div>
  )
}