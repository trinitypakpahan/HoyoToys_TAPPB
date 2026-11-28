import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // Cek apakah ada user yang login saat aplikasi pertama kali dibuka
  useEffect(() => {
    const savedUser = localStorage.getItem('hoyotoys_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = (username, password) => {
    // Hardcode login sesuai permintaan
    if (username === 'admin' && password === 'admin123') {
      const userData = { username: 'admin', name: 'Admin HoyoToys', role: 'Administrator' }
      setUser(userData)
      localStorage.setItem('hoyotoys_user', JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, message: 'Username atau password salah!' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('hoyotoys_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)