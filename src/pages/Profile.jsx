import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div>
      <h1 className="page-title">Profile</h1>
      
      <div style={{ padding: '0 20px', lineHeight: 1.8 }}>
        {user ? (
          // TAMPILAN JIKA SUDAH LOGIN
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <h2>Halo, {user.name}! 👋</h2>
            <p><strong>Username:</strong> @{user.username}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p style={{ color: '#888', fontSize: '14px' }}>Kamu bisa menambahkan merchandise ke favorit sekarang!</p>
            
            <button 
              onClick={handleLogout}
              style={{ marginTop: '20px', padding: '10px 20px', background: '#ff4d4f', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Logout
            </button>
          </div>
        ) : (
          // TAMPILAN JIKA GUEST (BELUM LOGIN)
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <h2>HoyoToys App</h2>
            <p><strong>Versi:</strong> 1.0.0</p>
            <p><strong>Developer:</strong> [Nama Kamu]</p>
            <p style={{ marginTop: '15px' }}>Kamu sedang melihat aplikasi sebagai Tamu (Guest). Silakan login untuk bisa menyimpan merchandise ke Favorit.</p>
            
            <button 
              onClick={() => navigate('/login')}
              style={{ marginTop: '20px', padding: '10px 20px', background: 'var(--primary-hoyo)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Login Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  )
}