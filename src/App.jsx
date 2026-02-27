import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Events from './Components/Events'
import NavigationBar from './Components/NavBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <NavigationBar/>
    </>
  )
}

export default App
