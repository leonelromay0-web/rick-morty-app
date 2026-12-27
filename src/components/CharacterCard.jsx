import { useState } from 'react'

export default function CharacterCard({ character, onEdit, onDelete }) {
  const [imageError, setImageError] = useState(false)

  const statusClass =
    character.status === 'Alive' ? 'badge alive'
    : character.status === 'Dead' ? 'badge dead'
    : 'badge unknown'

  return (
    <article className="character-card">
      <div className="character-image-wrap">
        {imageError || !character.image ? (
          <div className="character-image-fallback" role="img" aria-label="Imagen no disponible">
            🛸
          </div>
        ) : (
          <img
            src={character.image}
            alt={character.name}
            className="character-image"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <div className="character-body">
        <h3 className="character-name">{character.name}</h3>
        <div className="character-meta">
          <span className={statusClass}>{character.status}</span>
          <span className="meta-item">🧬 {character.species}</span>
          {character.gender && <span className="meta-item">⚧ {character.gender}</span>}
        </div>

        <div className="card-actions">
          <button type="button" className="btn btn-outline" onClick={() => onEdit(character)}>
            Editar
          </button>
          <button type="button" className="btn btn-danger" onClick={() => onDelete(character)}>
            Eliminar
          </button>
        </div>
      </div>
    </article>
  )
}
