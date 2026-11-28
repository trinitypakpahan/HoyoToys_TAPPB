import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function MerchCard({ item }) {
  const [isFav, setIsFav] = useState(false)

  // Cek apakah barang ini sudah ada di favorit saat halaman dimuat
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('hoyotoys_favs') || '[]')
    setIsFav(saved.includes(item.id))
  }, [item.id])

  const toggleFav = (e) => {
    e.preventDefault() // Mencegah pindah halaman saat tombol love diklik
    let saved = JSON.parse(localStorage.getItem('hoyotoys_favs') || '[]')
    
    if (saved.includes(item.id)) {
      saved = saved.filter(id => id !== item.id) // Hapus dari favorit
      setIsFav(false)
    } else {
      saved.push(item.id) // Tambah ke favorit
      setIsFav(true)
    }
    localStorage.setItem('hoyotoys_favs', JSON.stringify(saved))
    // Trigger custom event agar halaman lain bisa update (opsional)
    window.dispatchEvent(new Event('fav-updated'))
  }

  return (
    <Link to={`/merch/${item.id}`} className="merch-card" style={{ position: 'relative' }}>
      
      {/* Tombol Love */}
      <button 
        onClick={toggleFav} 
        style={{
          position: 'absolute', top: '10px', right: '10px', 
          background: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: '50%',
          width: '35px', height: '35px', cursor: 'pointer', fontSize: '18px',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)', zIndex: 10
        }}
      >
        {isFav ? '❤️' : '🤍'}
      </button>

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