import { useState } from 'react'
import './App.css'

function App() {
  let [modelStatus,setModelStatus]= useState(false)

  return (
    <div className='App'>
      <button className='en' onClick={()=>setModelStatus(true)}>Enquire Now</button>
      <div onClick={()=>setModelStatus(false)} className={`modelOverlay ${modelStatus ? 'modelShow': ''}`}></div>
      <div className={`modelDiv ${modelStatus ? 'showModelDiv': ''}`}>
        <h3>
          Enquiry now <span  onClick={()=>setModelStatus(false)} >&times;</span>
        </h3>
      </div>
    </div>
  )
}

export default App
