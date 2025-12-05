import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { CinemaSeatBooking } from './components/CinemaSeatBooking'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CinemaSeatBooking onBookingComplete={(booking)=>console.log("booking")}/>
    </>
  )
}

export default App
