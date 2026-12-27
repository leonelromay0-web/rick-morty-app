import { useEffect, useState } from 'react'

const EMPTY_FORM = {
  name: '',
  status: 'Alive',
  species: '',
  gender: '',
  image: '',
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'El nombre es obligatorio.'
  if (!values.status) errors.status = 'El estado es obligatorio.'
  if (!values.species.trim()) errors.species = 'La especie es obligatoria.'
  if (!values.gender.trim()) errors.gender = 'El género es obligatorio.'
  if (!values.image.trim()) {
    errors.image = 'La URL de imagen es obligatoria.'
  } else if (!/^https?:\/\/\S+$/i.test(values.image.trim())) {
    errors.image = 'Introduce una URL válida que empiece por http:// o https://'
  }
  return errors
}

export default function CharacterForm({ initialCharacter, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialCharacter ?? EMPTY_FORM)
  const [errors, setErrors] = useState({})

  // Si cambiamos de "crear" a "editar" (o viceversa), actualizamos los campos.
  useEffect(() => {
    setValues(initialCharacter ?? EMPTY_FORM)
    setErrors({})
  }, [initialCharacter])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validate(values)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onSubmit({
      name: values.name.trim(),
      status: values.status,
      species: values.species.trim(),
      gender: values.gender.trim(),
      image: values.image.trim(),
    })
    setValues(initialCharacter ?? EMPTY_FORM)
    setErrors({})
  }

  return (
    <form className="character-form card" onSubmit={handleSubmit} noValidate>
      <h2>{initialCharacter ? 'Editar personaje' : 'Nuevo personaje'}</h2>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="character-name">Nombre</label>
          <input
            id="character-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            placeholder="Ej. Rick Sánchez"
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="character-status">Estado</label>
          <select id="character-status" name="status" value={values.status} onChange={handleChange}>
            <option value="Alive">Alive</option>
            <option value="Dead">Dead</option>
            <option value="unknown">unknown</option>
          </select>
          {errors.status && <span className="field-error">{errors.status}</span>}
        </div>

        <div className="field">
          <label htmlFor="character-species">Especie</label>
          <input
            id="character-species"
            name="species"
            type="text"
            value={values.species}
            onChange={handleChange}
            placeholder="Ej. Human"
          />
          {errors.species && <span className="field-error">{errors.species}</span>}
        </div>

        <div className="field">
          <label htmlFor="character-gender">Género</label>
          <input
            id="character-gender"
            name="gender"
            type="text"
            value={values.gender}
            onChange={handleChange}
            placeholder="Ej. Male"
          />
          {errors.gender && <span className="field-error">{errors.gender}</span>}
        </div>

        <div className="field field-full">
          <label htmlFor="character-image">URL de imagen</label>
          <input
            id="character-image"
            name="image"
            type="url"
            value={values.image}
            onChange={handleChange}
            placeholder="https://rickandmortyapi.com/api/character/avatar/1.jpeg"
          />
          {errors.image && <span className="field-error">{errors.image}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {initialCharacter ? 'Guardar cambios' : 'Añadir personaje'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}
