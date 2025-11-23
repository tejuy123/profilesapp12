import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App() {
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [b, setB] = useState("");

  return (
    <div style={{ textAlign: "center", padding: 30 }}>
      <h3>BMI Calculator</h3>

      <input placeholder="kg" type="number" value={w} onChange={e=>setW(e.target.value)} />
      <br/><br/>

      <input placeholder="cm" type="number" value={h} onChange={e=>setH(e.target.value)} />
      <br/><br/>

      <button onClick={() => setB((w/((h/100)**2)).toFixed(1))}>
        Calculate
      </button>

      {b && <h4>BMI: {b}</h4>}
    </div>
  );
}