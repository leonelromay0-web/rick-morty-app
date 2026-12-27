import { createContext, useContext, useState } from 'react'
import { clearSession, getSession, getUsers, saveSession, saveUsers } from '../services/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // La sesión se recupera de localStorage al recargar la página.
  const [user, setUser] = useState(getSession)

  function register({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase()
    const users = getUsers()

    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'Ya existe una cuenta registrada con ese correo.' }
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    }
    saveUsers([...users, newUser])
    return { ok: true }
  }

  function login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase()
    const found = getUsers().find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password,
    )

    if (!found) {
      return { ok: false, error: 'Correo o contraseña incorrectos.' }
    }

    // Nunca guardamos la contraseña dentro de la sesión.
    const session = { id: found.id, name: found.name, email: found.email }
    saveSession(session)
    setUser(session)
    return { ok: true }
  }

  function logout() {
    clearSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}
