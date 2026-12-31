import { useState, useEffect } from 'react'
import '../styles/install-banner.css'

export default function InstallBanner() {
  const [prompt,    setPrompt]   = useState(null)
  const [visible,   setVisible]  = useState(false)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    // Capture the native browser install prompt
    const handler = (e) => {
      e.preventDefault()
      setPrompt(e)
      setVisible(true)
    }

    // Hide banner if already installed
    const appInstalled = () => {
      setVisible(false)
      setInstalled(true)
    }

    window.addEventListener('beforeinstallprompt', handler)
    window.addEventListener('appinstalled', appInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
      window.removeEventListener('appinstalled', appInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (!prompt) return
    prompt.prompt()
    const { outcome } = await prompt.userChoice
    if (outcome === 'accepted') setVisible(false)
    setPrompt(null)
  }

  const handleDismiss = () => setVisible(false)

  if (!visible || installed) return null

  return (
    <div className="rbe-install-banner" role="banner" aria-label="Install App">
      <div className="rbe-install-inner">
        <div className="rbe-install-left">
          <i className="bi bi-phone-fill rbe-install-icon" />
          <div className="rbe-install-text">
            <span className="rbe-install-title">Install RsBetExch</span>
            <span className="rbe-install-desc">Home screen pe add karo</span>
          </div>
        </div>
        <div className="rbe-install-actions">
          <button className="rbe-install-btn" onClick={handleInstall}>
            <i className="bi bi-download me-1" />
            Install
          </button>
          <button className="rbe-dismiss-btn" onClick={handleDismiss} aria-label="Dismiss">
            <i className="bi bi-x-lg" />
          </button>
        </div>
      </div>
    </div>
  )
}
