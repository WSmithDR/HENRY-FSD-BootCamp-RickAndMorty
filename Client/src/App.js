import './App.css';
import NavBar from './components/NavBar/NavBar';
import { useEffect, useState } from "react"
import { Route, Routes, useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from 'react-redux'
import { fetchChardById, login, logout} from './redux/actions/actions'
import About from './components/About/About';
import Detail from "./components/Detail/Detail"
import Favorites from './components/Favorites/Favorites';
import Login from './components/Login/Login';
import Cards from './components/Cards/Cards';

function App() {
   //Hooks
   //const [characters, setCharacters] = useState([])
   const location = useLocation()
   const navigate = useNavigate()
   const dispatch = useDispatch()

   // Obtener estado del Redux store
   const { access, myCharacters} = useSelector(state => state)

   // Redirigir si no hay acceso
   useEffect(() => {
      console.log('Access changed:', access)
      if (!access) {
         console.log('Navigating to /')
         navigate('/')
      }
   }, [access, navigate])

   //Handlers
   const onSearch = async (id) => {
     dispatch(fetchChardById(id))
   }

   /*const onClose = (id) => {
      const filteredCharacters = myCharacters.filter(character => character.id !== Number(id))
      setCharacters(filteredCharacters)
   }*/

   const handleLogin = async (userData) => {
      console.log('handleLogin called')
      dispatch(login(userData))
      if (access) {
         console.log('Navigating to /home')
         navigate("/home")
      }
   }

   const handleLogout = () => {
      dispatch(logout())
      navigate("/")
   }

   return (
      <div className='App'>
         {
            location.pathname !== "/" ? <NavBar onSearch={onSearch} logOut={handleLogout} /> : null
         }
         <Routes>
            <Route path="/" element={<Login login={handleLogin} />} />
            <Route path="/home" element={<Cards characters={myCharacters}/>} />
            <Route path="/about" element={<About />} />
            <Route path="/detail/:id" element={<Detail />} />
            <Route path="/favorites" element={<Favorites />} />
         </Routes>
      </div>
   );
}

export default App;