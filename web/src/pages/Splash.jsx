import React, {useEffect} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Splash(){
  const nav = useNavigate()
  useEffect(()=>{
    const t = setTimeout(()=>nav('/connect'),1600)
    return ()=>clearTimeout(t)
  },[])
  return (
    <div className="splash">
      <h1>OBD2 Scanner</h1>
      <p className="sub">Professional OBD2 PWA</p>
    </div>
  )
}
