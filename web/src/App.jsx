import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Splash from './pages/Splash'
import Connect from './pages/Connect'
import Dashboard from './pages/Dashboard'
import Diagnostics from './pages/Diagnostics'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

export default function App(){
  return (
    <div className="app-root">
      <nav className="topnav">
        <Link to="/">Home</Link>
        <Link to="/connect">Connect</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/diagnostics">Diagnostics</Link>
        <Link to="/reports">Reports</Link>
        <Link to="/settings">Settings</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Splash/>} />
          <Route path="/connect" element={<Connect/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/diagnostics" element={<Diagnostics/>} />
          <Route path="/reports" element={<Reports/>} />
          <Route path="/settings" element={<Settings/>} />
        </Routes>
      </main>
    </div>
  )
}
