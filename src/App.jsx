import './App.css'
import Navbar from './components/NavBar'
import ItemListContainer from './components/ItemListContainer'

function App() {
  return (
    <>
      <Navbar />

      <ItemListContainer greeting="¡Bienvenidos a nuestra tienda!" />
    </>
  )
}

export default App
