import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { MAX, MIN } from '../constant'

export default function ProgressBar({value = 0, onComplete=() => {}}) {
    const [percent, setPercent] = useState(value)

    useEffect(() => {
        setPercent(Math.min(MAX, Math.max(value, MIN)))
        if(value >= MAX) onComplete();
    },[value])
  return (
    <div className='progress'>
        <span style={{color: percent > 49 ? 'white' : 'black'}}>{percent.toFixed()}%</span>
        <div
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={percent.toFixed()} 
            role="progressbar" 
            style={{ transform: `scaleX(${percent / MAX})`, transformOrigin:"left" }}
        />
    </div>
  )
}
