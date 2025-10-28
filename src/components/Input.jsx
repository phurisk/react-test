import { usePokemon } from '../context/PokemonContext'

export default function Input() {
  const { search, setSearch } = usePokemon()
  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="ค้นหา Pokémon ด้วยชื่อ..."
      style={{
        width: '100%',
        maxWidth: 420,
        padding: '10px 12px',
        borderRadius: 8,
        border: '1px solid #ccc',
        margin: '12px auto',
        display: 'block',
        marginBottom: 30,   
        
        
      }}
    />
  )
}
