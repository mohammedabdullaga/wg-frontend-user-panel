import React, { useEffect, useState } from 'react'

export default function Subscription({ id, onBack }){
  const [stage, setStage] = useState('password') // 'password' -> 'config'
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [config, setConfig] = useState(null)
  const [qr, setQr] = useState(null)
  const [expiry, setExpiry] = useState(null)
  const [expiryFormatted, setExpiryFormatted] = useState(null)

  const handleVerifyPassword = async (e) => {
    e?.preventDefault()
    setError(null)
    
    if (!password.trim()) {
      setError('Please enter your mobile number')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/sub/${id}/verify`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ password: password.trim() })
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Invalid credentials')
      }

      const data = await res.json()
      setQr(data.qrBase64)
      setExpiryFormatted(data.expiryDateFormatted)
      
      // Fetch the config file
      const configRes = await fetch(`${import.meta.env.VITE_API_BASE}/api/sub/${id}/config`)
      if (configRes.ok) {
        const text = await configRes.text()
        setConfig(text)
      }
      
      setStage('config')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    const element = document.createElement('a')
    element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(config)}`)
    element.setAttribute('download', `${id}-wg-config.conf`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div>
      <button onClick={onBack} className="back-button">← Back</button>
      
      {stage === 'password' && (
        <div>
          <h2>Access Configuration</h2>
          <p className="text-muted">Enter your mobile number to verify and access your WireGuard configuration</p>
          
          {error && <div className="alert alert-error">{error}</div>}
          
          <form onSubmit={handleVerifyPassword} className="subscription-form">
            <div className="form-group">
              <label htmlFor="password-input">Mobile Number (Password)</label>
              <input
                id="password-input"
                type="text"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your mobile number"
                disabled={loading}
                autoFocus
              />
              <p className="text-muted" style={{fontSize:12, marginTop:8}}>This is the same mobile number provided when creating the subscription</p>
            </div>

            <div className="flex-buttons">
              <button type="submit" disabled={loading}>
                {loading ? 'Verifying...' : 'Verify & Access Config'}
              </button>
            </div>
          </form>
        </div>
      )}

      {stage === 'config' && (
        <div>
          <h2>Your WireGuard Configuration</h2>
          
          <div className="subscription-display">
            <h3>📋 Configuration Details</h3>
            {expiryFormatted && (
              <div style={{marginBottom:20}}>
                <p style={{marginBottom:5}}>Expires on:</p>
                <p style={{fontSize:14, fontWeight:600, color:'#667eea'}}>
                  {new Date(expiryFormatted).toLocaleDateString()} {new Date(expiryFormatted).toLocaleTimeString()}
                </p>
              </div>
            )}
          </div>

          {qr && (
            <div className="qr-code">
              <p className="qr-label">📱 Scan QR Code with WireGuard App</p>
              <img src={qr} alt="WireGuard QR Code" />
            </div>
          )}

          {config && (
            <div className="config-section">
              <h3>📝 Configuration File</h3>
              <p className="text-muted">Copy this configuration or download the file:</p>
              <div className="config-text">{config}</div>
              <div className="flex-buttons" style={{marginTop:20}}>
                <button onClick={handleDownload} className="btn-primary">⬇️ Download Config</button>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(config)
                    alert('Configuration copied to clipboard!')
                  }}
                  className="btn-secondary"
                >
                  📋 Copy to Clipboard
                </button>
              </div>
            </div>
          )}

          <div className="info-box">
            <strong>💡 How to use:</strong>
            <ol style={{paddingLeft:20, marginTop:10}}>
              <li>Download WireGuard app for your device</li>
              <li>Either scan the QR code or import the configuration file</li>
              <li>Activate the VPN connection</li>
              <li>Your connection will expire on the date shown above</li>
            </ol>
          </div>
        </div>
      )}
    </div>
  )
}
