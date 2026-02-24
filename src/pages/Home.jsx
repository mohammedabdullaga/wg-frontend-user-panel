import React, { useState, useEffect } from 'react'

export default function Home({ onOpen }){
  const [id, setId] = useState('')

  useEffect(() => {
    // Pre-fill UUID from URL params if available
    const params = new URLSearchParams(window.location.search)
    const uuidFromUrl = params.get('uuid') || params.get('id')
    if (uuidFromUrl) {
      setId(uuidFromUrl)
    }
  }, [])

  const handleOpen = () => {
    if (!id.trim()) {
      alert('Please enter a UUID')
      return
    }
    onOpen(id.trim())
  }

  return (
    <div className="subscription-form">
      <h2>WireGuard Subscription</h2>
      <p className="text-muted">Enter your subscription UUID to access your configuration</p>
      
      <div className="form-group">
        <label htmlFor="uuid-input">Subscription UUID</label>
        <input 
          id="uuid-input"
          type="text"
          value={id} 
          onChange={e=>setId(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleOpen()}
          placeholder="Paste your subscription UUID here" 
          autoFocus
        />
      </div>
      
      <div className="flex-buttons">
        <button onClick={handleOpen} className="btn-primary">
          Access Subscription
        </button>
      </div>
      
      <div className="info-box">
        <strong>ℹ️ How to use:</strong>
        <ol style={{paddingLeft:20, marginTop:10}}>
          <li>Enter or paste your UUID above</li>
          <li>Click "Access Subscription"</li>
          <li>Enter your mobile number as password</li>
          <li>Download your WireGuard configuration</li>
        </ol>
      </div>
    </div>
  )
}
