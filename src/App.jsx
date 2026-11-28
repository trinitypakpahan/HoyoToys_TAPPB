import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext' // Import Provider
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Detail from './pages/Detail'
import Favorites from './pages/Favorites'
import Profile from './pages/Profile'
import Login from './pages/login' // Import Halaman Login

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/merch/:id" element={<Detail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} /> {/* Route baru */}
        </Routes>
        <BottomNav />
      </BrowserRouter>
    </AuthProvider>
  )
}