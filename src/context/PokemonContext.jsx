import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const PokemonContext = createContext(null)

export function PokemonProvider({ children }) {
  const [pokemons, setPokemons] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?offset=0&limit=50')
        if (!res.ok) throw new Error('Failed to load pokemon list')
        const data = await res.json()
        const details = await Promise.all(
          (data?.results || []).map(async (item) => {
            const r = await fetch(item.url)
            if (!r.ok) throw new Error('Failed to load pokemon detail')
            return r.json()
          })
        )
        const mapped = details.map((d) => ({
          id: d.id,
          name: d.name,
          image: d.sprites?.front_default || '',
          sprites: [
            d.sprites?.front_default,
            d.sprites?.back_default,
            d.sprites?.front_shiny,
            d.sprites?.back_shiny,
          ].filter(Boolean),
          types: (d.types || []).map((t) => t.type?.name).filter(Boolean),
          height: d.height,
          weight: d.weight,
          abilities: (d.abilities || []).map((a) => a.ability?.name).filter(Boolean),
          raw: d,
        }))     
        if (!ignore) setPokemons(mapped)
      } catch (e) {
        if (!ignore) setError(e?.message || 'Unknown error')
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    load()
    return () => {
      ignore = true
    }
  }, [])

  const filteredPokemons = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return pokemons
    return pokemons.filter((p) => p.name.toLowerCase().includes(q))
  }, [pokemons, search])

  const value = useMemo(
    () => ({ pokemons, filteredPokemons, search, setSearch, loading, error }),
    [pokemons, filteredPokemons, search, loading, error]
  )

  return <PokemonContext.Provider value={value}>{children}</PokemonContext.Provider>
}

export function usePokemon() {
  const ctx = useContext(PokemonContext)
  if (!ctx) throw new Error('ต้องใช้ PokemonProvider')
  return ctx
}


