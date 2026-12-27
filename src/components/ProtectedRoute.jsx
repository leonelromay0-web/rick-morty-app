import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Envuelve las páginas privadas: sin sesión, redirige a /login.
export function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

// Envuelve login y registro: con sesión ya iniciada, redirige al Home.
export function GuestRoute({ children }) {
  const { user } = useAuth()
  return user ? <Navigate to="/" replace /> : children
}
