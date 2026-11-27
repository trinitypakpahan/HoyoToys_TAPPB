import { NavLink } from 'react-router-dom'

// Pastikan ada kata "export default" di depan "function"
export default function BottomNav() {
  return (
    <div className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span>Home</span>
      </NavLink>
      <NavLink to="/shop" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span>Shop</span>
      </NavLink>
      <NavLink to="/favorites" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span>Favorites</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span>Profile</span>
      </NavLink>
    </div>
  )
}