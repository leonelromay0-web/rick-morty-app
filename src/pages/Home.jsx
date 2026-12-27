import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="home container">
      <div className="hero card">
        <span className="hero-portal" aria-hidden="true">🌀</span>
        <h1>¡Bienvenido, {user?.name}!</h1>
        <p>
          Gestiona tu propia colección de personajes de Rick and Morty. Los datos iniciales
          vienen de la API pública, y después puedes crear, editar y eliminar personajes
          guardando tus cambios en este navegador.
        </p>
        <Link to="/characters" className="btn btn-primary btn-lg">
          Ver personajes →
        </Link>
      </div>
    </div>
  )
}
