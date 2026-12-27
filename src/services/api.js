// Único lugar donde se habla con la API pública de Rick and Morty (solo lectura).
const API_URL = 'https://rickandmortyapi.com/api/character'

/**
 * Pide una página de personajes a la API y devuelve solo los campos que usamos.
 * @param {number} page Número de página del parámetro ?page=
 * @returns {Promise<{ results: Array, nextPage: number | null }>}
 */
export async function fetchCharacters(page = 1) {
  let response
  try {
    response = await fetch(`${API_URL}?page=${page}`)
  } catch {
    throw new Error('No se pudo conectar con la API. Revisa tu conexión e inténtalo de nuevo.')
  }

  if (!response.ok) {
    throw new Error(`La API respondió con un error (${response.status}).`)
  }

  const data = await response.json()

  const results = (data.results ?? []).map((character) => ({
    id: character.id,
    name: character.name,
    status: character.status,
    species: character.species,
    gender: character.gender,
    image: character.image,
  }))

  return {
    results,
    nextPage: data.info?.next ? page + 1 : null,
  }
}
