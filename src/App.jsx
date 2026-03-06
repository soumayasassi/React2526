import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Events from './Components/Events'
import NavigationBar from './Components/NavBar'
import Comparaison from './Components/Comparaison'
import Count from './Components/Count'
import HomeF from './Components/HomeF'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Count/>
      <br></br>
      Home Page
      <HomeF/>
    </>
  )
}

export default App
