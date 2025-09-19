import { useState } from 'react'
import './App.css'
import SpeedCalc from './SpeedCalc';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
      <h1>SPEED CALCULATOR</h1>
      <SpeedCalc />
    </div>
    </>
  )
}

export default App
