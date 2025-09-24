import { useEffect } from 'react'
import { useState } from 'react'
import './App.css'
import ProgressBar from './components/ProgressBar'

function App() {
  const [value, setValue] = useState(0)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    setInterval(() => {
      setValue((val) => val + 1)
    }, 100)
  },[])

  return (
    <div className='main-container'>
      <div className='progressbar-title'>Progress Bar</div>
      <div className="progress-bar-con">
        <ProgressBar value={value} onComplete={() => setSuccess(true)}/>
        <span className='success-title'>{success ? "Complete" : 'Loading'}</span>
      </div>
    </div>
  )
}

export default App
