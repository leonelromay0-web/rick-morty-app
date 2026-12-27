import { useEffect, useRef, useState } from 'react'
import { fetchCharacters } from '../services/api'
import {
  clearCharacters,
  getCharacters,
  saveCharacters,
} from '../services/storage'
import CharacterCard from '../components/CharacterCard'
import CharacterForm from '../components/CharacterForm'

export default function Characters() {
  const [characters, setCharacters] = useState(() => getCharacters() ?? [])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [nextPage, setNextPage] = useState(null)

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  // Opcionales: búsqueda, filtro y carga de más páginas de la API.
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  async function loadFromApi(page = 1, append = false) {
    setLoading(true)
    setError('')
    try {
      const { results, nextPage: next } = await fetchCharacters(page)
      const updated = append ? [...characters, ...results] : results
      setCharacters(updated)
      saveCharacters(updated)
      setNextPage(next)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // La primera vez que se abre /characters se pide la lista a la API;
  // las siguientes veces se lee la copia guardada en localStorage.
  // El ref evita pedirla dos veces en modo estricto de desarrollo.
  const requestedRef = useRef(false)
  useEffect(() => {
    if (requestedRef.current) return
    requestedRef.current = true
    if (getCharacters() !== null) {
      setNextPage(null)
      return
    }
    loadFromApi(1)
  }, [])

  function openCreate() {
    setEditing(null)
    setShowForm(true)
    setConfirmDelete(null)
  }

  function openEdit(character) {
    setEditing(character)
    setShowForm(true)
    setConfirmDelete(null)
  }

  function closeForm() {
    setShowForm(false)
    setEditing(null)
  }

  function handleSave(values) {
    let updated
    if (editing) {
      updated = characters.map((c) =>
        c.id === editing.id ? { ...c, ...values } : c,
      )
    } else {
      const newCharacter = { id: crypto.randomUUID(), ...values }
      updated = [newCharacter, ...characters]
    }
    setCharacters(updated)
    saveCharacters(updated)
    closeForm()
  }

  function handleDeleteConfirmed() {
    const updated = characters.filter((c) => c.id !== confirmDelete.id)
    setCharacters(updated)
    saveCharacters(updated)
    setConfirmDelete(null)
  }

  function handleReset() {
    clearCharacters()
    setSearch('')
    setStatusFilter('all')
    setShowForm(false)
    setEditing(null)
    setConfirmDelete(null)
    loadFromApi(1)
  }

  const visibleCharacters = characters.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.trim().toLowerCase())
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="characters-page container">
      <div className="page-header">
        <div>
          <h1>Personajes</h1>
          <p className="subtitle">
            Lista de trabajo guardada en tu navegador ({characters.length} personajes).
          </p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            ↺ Restablecer
          </button>
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            + Nuevo personaje
          </button>
        </div>
      </div>

      {loading && <p className="status-message">Cargando...</p>}
      {error && (
        <div className="form-error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn-outline" onClick={() => loadFromApi(1)}>
            Reintentar
          </button>
        </div>
      )}

      {showForm && (
        <CharacterForm
          initialCharacter={editing}
          onSubmit={handleSave}
          onCancel={closeForm}
        />
      )}

      {confirmDelete && (
        <div className="confirm-box card" role="alertdialog" aria-label="Confirmar eliminación">
          <p>¿Seguro que quieres eliminar a <strong>{confirmDelete.name}</strong>?</p>
          <div className="form-actions">
            <button type="button" className="btn btn-danger" onClick={handleDeleteConfirmed}>
              Sí, eliminar
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="toolbar">
        <input
          type="search"
          className="search-input"
          placeholder="Buscar por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Buscar por nombre"
        />
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filtrar por estado"
        >
          <option value="all">Todos los estados</option>
          <option value="Alive">Alive</option>
          <option value="Dead">Dead</option>
          <option value="unknown">unknown</option>
        </select>
      </div>

      {!loading && !error && visibleCharacters.length === 0 && (
        <p className="status-message">No hay personajes que coincidan con los filtros.</p>
      )}

      <div className="character-grid">
        {visibleCharacters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            onEdit={openEdit}
            onDelete={setConfirmDelete}
          />
        ))}
      </div>

      {nextPage && !loading && (
        <div className="load-more">
          <button type="button" className="btn btn-outline" onClick={() => loadFromApi(nextPage, true)}>
            Cargar más desde la API
          </button>
        </div>
      )}
    </div>
  )
}
