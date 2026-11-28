import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    const res = login(username, password)
    if (res.success) {
      navigate('/profile')
    } else {
      setError(res.message)
    }
  }

  return (
    <div style={{ padding: '40px 20px', maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <img src="/logo-hoyo.png" alt="HoyoVerse" style={{ height: '60px', marginBottom: '20px' }} />
      <h2>Sign In to HoyoToys</h2>
      
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        <input 
          type="text" 
          placeholder="Username (admin)" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <input 
          type="password" 
          placeholder="Password (admin123)" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
        <button type="submit" style={{ padding: '12px', background: 'var(--primary-hoyo)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
          Login
        </button>
      </form>

      <button 
        onClick={() => navigate('/')} 
        style={{ marginTop: '20px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', textDecoration: 'underline' }}
      >
        Lihat-lihat dulu (Guest)
      </button>
    </div>
  )
}