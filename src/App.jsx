import React, { useState, useEffect } from 'react'
import Home from './pages/Home'
import Subscription from './pages/Subscription'
import './styles.css'

export default function App(){
  const [view, setView] = useState('home')
  const [id, setId] = useState(null)

  useEffect(() => {
    // Check if UUID is in URL parameters
    const params = new URLSearchParams(window.location.search)
    const uuidFromUrl = params.get('uuid') || params.get('id')
    if (uuidFromUrl) {
      setId(uuidFromUrl)
      setView('sub')
    }
  }, [])

  return (
    <div className="container">
      <div className="page-wrapper">
        {view==='home' && <Home onOpen={i=>{setId(i); setView('sub')}} />}
        {view==='sub' && <Subscription id={id} onBack={()=>{setView('home'); setId(null)}} />}
      </div>
    </div>
  )
}
