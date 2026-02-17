import React from 'react'

export default function Dashboard(){
  return (
    <div className="screen">
      <h2>Dashboard</h2>
      <div className="gauges">
        <div className="gauge">Speed: 0 km/h</div>
        <div className="gauge">RPM: 0</div>
        <div className="gauge">Temp: -- °C</div>
      </div>
    </div>
  )
}
