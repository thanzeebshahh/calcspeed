import React, { useState } from "react";
import './App.css'

function App() {
  const [distance,setDistance] = useState("");
    const [time,setTime] = useState("");
    const [finalSpeed, setFinalSpeed] = useState(null);
    const [finalDistance, setFinalDistance] = useState(null);
    const [finalTime, setFinalTime] = useState(null);

    const calculateSpeed = () => {
    if (distance && time) {
      const speed = (distance / time);
      const dist = (speed * time);
      const calcTime = (distance / speed)
      setFinalSpeed(speed);
      setFinalDistance(dist);
      setFinalTime(calcTime);
    }
  };

  return (
    <>
    <label htmlFor="" >Enter The Distance : </label>
     <input type="number" name="" id="" value={distance} onChange={(e) => setDistance(e.target.value)}/><br /><br />
     <label htmlFor="">Enter The Time : </label>
     <input type="number" value={time} onChange={(e) => setTime(e.target.value)}/><br></br><br></br>
     <button onClick={calculateSpeed}>CAlculate</button>
     <h4>SPEED = {finalSpeed}</h4>
     <h4>DISTANCE = {finalDistance}</h4>
     <h4>TIME = {finalTime}</h4>
    </>
  )
}

export default App