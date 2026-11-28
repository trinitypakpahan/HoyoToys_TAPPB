import { useState } from 'react'
import { useMerchandise } from '../hooks/useMerchandise'
import MerchCard from '../components/MerchCard'

export default function Home() {
  const { merch, loading, error } = useMerchandise()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All') // State untuk kategori

  // Daftar kategori
  const categories = ['All', 'Genshin Impact', 'Honkai: Star Rail', 'Honkai Impact 3rd', 'Zenless Zone Zero']

  // Filter berdasarkan search dan kategori
  const filteredMerch = merch.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())
    // Cek apakah item punya kategori, dan cocok dengan yang dipilih
    const matchCategory = activeCategory === 'All' || item.category === activeCategory
    return matchSearch && matchCategory
  })

  return (
    <div>
      <div className="top-navbar">
        <img src="/logo-hoyo.png" alt="HoyoVerse" className="logo-hoyo" />
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search for products" 
            onChange={(e) => setSearch(e.target.value)} 
          />
          <button className="search-btn">search</button>
        </div>
      </div>
      
      {/* Menu Kategori yang sudah interaktif */}
      <div className="category-menu">
        {categories.map(cat => (
          <span 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            style={{ 
              fontWeight: activeCategory === cat ? '700' : '500', 
              color: activeCategory === cat ? 'var(--primary-hoyo)' : '#555',
              borderBottom: activeCategory === cat ? '2px solid var(--primary-hoyo)' : 'none',
              paddingBottom: '5px'
            }}
          >
            {cat === 'All' ? 'Shop All' : cat}
          </span>
        ))}
      </div>

      <h1 className="page-title">{activeCategory === 'All' ? 'All Merchandise' : activeCategory}</h1>
      
      {loading && <p style={{padding: '0 20px'}}>Memuat produk...</p>}
      {error && <p style={{padding: '0 20px', color: 'red'}}>{error}</p>}
      
      <div className="product-grid">
        {filteredMerch.map(item => <MerchCard key={item.id} item={item} />)}
        {filteredMerch.length === 0 && !loading && (
          <p style={{padding: '0 20px'}}>Produk tidak ditemukan.</p>
        )}
      </div>
    </div>
  )
}