// Centraliza todo el acceso a localStorage: una sola forma de leer y guardar JSON.

const KEYS = {
  USERS: 'rm_users',
  SESSION: 'rm_session',
  CHARACTERS: 'rm_characters',
  THEME: 'rm_theme',
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    // Si el dato está corrupto o localStorage no está disponible, devolvemos el valor por defecto.
    return fallback
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // No lanzamos error para no romper la app si el navegador bloquea el almacenamiento.
  }
}

function removeKey(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    // Ídem: ignoramos fallos de almacenamiento.
  }
}

// --- Usuarios ---
export function getUsers() {
  const users = readJSON(KEYS.USERS, [])
  return Array.isArray(users) ? users : []
}

export function saveUsers(users) {
  writeJSON(KEYS.USERS, users)
}

// --- Sesión ---
export function getSession() {
  return readJSON(KEYS.SESSION, null)
}

export function saveSession(session) {
  writeJSON(KEYS.SESSION, session)
}

export function clearSession() {
  removeKey(KEYS.SESSION)
}

// --- Personajes (copia de trabajo del CRUD) ---
// null significa "todavía no se ha cargado la lista desde la API".
export function getCharacters() {
  return readJSON(KEYS.CHARACTERS, null)
}

export function saveCharacters(characters) {
  writeJSON(KEYS.CHARACTERS, characters)
}

export function clearCharacters() {
  removeKey(KEYS.CHARACTERS)
}

// --- Tema ---
export function getTheme() {
  const theme = readJSON(KEYS.THEME, 'light')
  return theme === 'dark' ? 'dark' : 'light'
}

export function saveTheme(theme) {
  writeJSON(KEYS.THEME, theme)
}
