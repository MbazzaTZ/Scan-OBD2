import React, {useState} from 'react'

export default function Connect(){
  const [devices, setDevices] = useState([])
  const [status, setStatus] = useState('disconnected')

  async function scan(){
    setStatus('scanning')
    try{
      // Web Bluetooth may be unavailable on iOS; this is a best-effort placeholder
      const device = await navigator.bluetooth.requestDevice({acceptAllDevices:true, optionalServices:[]})
      setDevices([device])
      setStatus('found')
    }catch(e){
      console.error(e)
      setStatus('error')
    }
  }

  return (
    <div className="screen">
      <h2>Connect</h2>
      <p>Status: <strong>{status}</strong></p>
      <button onClick={scan}>Scan Bluetooth</button>
      <ul>
        {devices.map((d, i)=>(<li key={i}>{d.name || d.id}</li>))}
      </ul>
    </div>
  )
}
