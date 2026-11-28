import { useState, useEffect } from 'react'
import { useMerchandise } from '../hooks/useMerchandise'
import MerchCard from '../components/MerchCard'

export default function Favorites() {
  const { merch, loading } = useMerchandise()
  const [favIds, setFavIds] = useState([])

  // Fungsi untuk baca localStorage
  const loadFavs = () => {
    const saved = JSON.parse(localStorage.getItem('hoyotoys_favs') || '[]')
    setFavIds(saved)
  }

  useEffect(() => {
    loadFavs()
    // Dengerin kalau ada perubahan favorit dari halaman lain
    window.addEventListener('fav-updated', loadFavs)
    return () => window.removeEventListener('fav-updated', loadFavs)
  }, [])

  // Filter barang yang ID-nya ada di dalam favIds
  const favoriteItems = merch.filter(item => favIds.includes(item.id))

  return (
    <div>
      <h1 className="page-title">My Favorites</h1>
      
      {loading ? (
        <p style={{padding: '0 20px'}}>Memuat...</p>
      ) : favoriteItems.length > 0 ? (
        <div className="product-grid">
          {favoriteItems.map(item => <MerchCard key={item.id} item={item} />)}
        </div>
      ) : (
        <p style={{padding: '0 20px', color: '#888'}}>Belum ada merchandise yang kamu favoritkan.</p>
      )}
    </div>
  )
}