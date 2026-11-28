import { useState, useEffect } from 'react'
import { useMerchandise } from '../hooks/useMerchandise'
import MerchCard from '../components/MerchCard'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function Favorites() {
  const { user } = useAuth()
  const { merch, loading } = useMerchandise()
  const [favIds, setFavIds] = useState([])

  const loadFavs = () => {
    const saved = JSON.parse(localStorage.getItem('hoyotoys_favs') || '[]')
    setFavIds(saved)
  }

  useEffect(() => {
    loadFavs()
    window.addEventListener('fav-updated', loadFavs)
    return () => window.removeEventListener('fav-updated', loadFavs)
  }, [])

  // Kalau belum login, tampilkan pesan
  if (!user) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2>Halaman Terkunci 🔒</h2>
        <p>Silakan login terlebih dahulu untuk melihat daftar favoritmu.</p>
        <Link to="/login" style={{ display: 'inline-block', marginTop: '15px', padding: '10px 20px', background: 'var(--primary-hoyo)', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>Login</Link>
      </div>
    )
  }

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