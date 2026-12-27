import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <NavLink to={user ? '/' : '/login'} className="brand">
          <span className="brand-portal" aria-hidden="true">🌀</span>
          Rick and Morty Manager
        </NavLink>

        <nav className="nav-links" aria-label="Navegación principal">
          {user ? (
            <>
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Home
              </NavLink>
              <NavLink to="/characters" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Personajes
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Login
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Registro
              </NavLink>
            </>
          )}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'}
          >
            {theme === 'light' ? '🌙 Oscuro' : '☀️ Claro'}
          </button>
          {user && (
            <>
              <span className="user-name">{user.name}</span>
              <button type="button" className="btn btn-outline" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
