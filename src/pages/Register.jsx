import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setFormError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    const newErrors = {}
    if (!values.name.trim()) newErrors.name = 'El nombre es obligatorio.'
    if (!values.email.trim()) newErrors.email = 'El correo es obligatorio.'
    else if (!EMAIL_REGEX.test(values.email.trim())) newErrors.email = 'Introduce un correo válido.'
    if (!values.password) newErrors.password = 'La contraseña es obligatoria.'
    else if (values.password.length < 6) newErrors.password = 'Debe tener al menos 6 caracteres.'
    if (!values.confirmPassword) newErrors.confirmPassword = 'Confirma tu contraseña.'
    else if (values.password !== values.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden.'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})

    const result = register({
      name: values.name,
      email: values.email,
      password: values.password,
    })
    if (!result.ok) {
      setFormError(result.error)
      return
    }
    navigate('/login')
  }

  return (
    <div className="auth-page container">
      <form className="auth-card card" onSubmit={handleSubmit} noValidate>
        <h1>Crear cuenta</h1>
        <p className="subtitle">Regístrate para empezar a usar el manager.</p>

        {formError && <p className="form-error" role="alert">{formError}</p>}

        <div className="field">
          <label htmlFor="register-name">Nombre</label>
          <input
            id="register-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            placeholder="Tu nombre"
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="register-email">Correo</label>
          <input
            id="register-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="rick@portal.com"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="register-password">Contraseña</label>
          <input
            id="register-password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            placeholder="Mínimo 6 caracteres"
          />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        <div className="field">
          <label htmlFor="register-confirm">Confirmar contraseña</label>
          <input
            id="register-confirm"
            name="confirmPassword"
            type="password"
            value={values.confirmPassword}
            onChange={handleChange}
            placeholder="Repite tu contraseña"
          />
          {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-block">Registrarme</button>
        <p className="auth-footer">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </div>
  )
}
