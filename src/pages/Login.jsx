import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getUsers } from '../services/storage'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  // Los usuarios se guardan en el navegador donde se registraron (según el PDF).
  const noSavedUsers = getUsers().length === 0

  function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    const newErrors = {}
    if (!email.trim()) newErrors.email = 'El correo es obligatorio.'
    else if (!EMAIL_REGEX.test(email.trim())) newErrors.email = 'Introduce un correo válido.'
    if (!password) newErrors.password = 'La contraseña es obligatoria.'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})

    const result = login({ email, password })
    if (!result.ok) {
      setFormError(result.error)
      return
    }
    navigate('/')
  }

  return (
    <div className="auth-page container">
      <form className="auth-card card" onSubmit={handleSubmit} noValidate>
        <h1>Iniciar sesión</h1>
        <p className="subtitle">Entra para gestionar tus personajes.</p>

        {formError && <p className="form-error" role="alert">{formError}</p>}

        {noSavedUsers && (
          <p className="auth-hint">
            Todavía no hay ninguna cuenta guardada en este navegador. Los usuarios se guardan
            únicamente en el navegador donde se registraron (no hay servidor). Si ya te registraste
            en otro navegador o en modo incógnito, <Link to="/register">crea tu cuenta aquí</Link>.
          </p>
        )}

        <div className="field">
          <label htmlFor="login-email">Correo</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors((c) => ({ ...c, email: undefined })) }}
            placeholder="rick@portal.com"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors((c) => ({ ...c, password: undefined })) }}
            placeholder="Tu contraseña"
          />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-block">Entrar</button>
        <p className="auth-footer">
          ¿Aún no tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </form>
    </div>
  )
}
