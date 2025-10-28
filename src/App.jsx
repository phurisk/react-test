import './App.css'
import { PokemonProvider } from './context/PokemonContext'
import Home from './pages/Home'

function App() {
  return (
    <PokemonProvider>
      <Home />
    </PokemonProvider>
  )
}

export default App
