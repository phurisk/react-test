import { useState, useMemo, useEffect } from 'react'
import { usePokemon } from '../context/PokemonContext'
import Card from './Card'
import Input from './Input'
import Pagination from './Pagination'

export default function List() {
  const { filteredPokemons, loading, error } = usePokemon()
  const [page, setPage] = useState(1)
  const size = 12
  const totalPages = Math.max(1, Math.ceil(filteredPokemons.length / size))
  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
    if (page < 1) setPage(1)
  }, [totalPages])
  const paged = useMemo(() => {
    const p = Math.min(Math.max(1, page), totalPages)
    const start = (p - 1) * size
    return filteredPokemons.slice(start, start + size)
  }, [filteredPokemons, page, totalPages])

  return (
    <div style={{ padding: 16 }}>
        <img src="public/pokeball.png" alt="pokeball" width={90} height={90}/>
      <h1 style={{ textAlign: 'center', margin: 0, marginBottom: 24}}>Pokémon List</h1>
      <Input />
      {loading && <div style={{ textAlign: 'center' }}>กำลังโหลด...</div>}
      {error && (
        <div style={{ textAlign: 'center', color: 'crimson', marginTop: 8 }}>{error}</div>
      )}
      {!loading && !error && (
        <>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              marginTop: 12,
              
            }}
          >
            {paged.map((p) => (
              <Card key={p.id} pokemon={p} />
            ))}
          </div>
          <Pagination
            currentPage={page}
            size={size}
            limitPage={totalPages}
            onChangePage={(p) => setPage(p)}
          />
        </>
      )}
    </div>
  )
}
