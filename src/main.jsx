import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Limpia el parámetro temporal ?v= si vino de una recarga anti-caché
if (window.location.search.includes('v=')) {
  const url = new URL(window.location.href)
  url.searchParams.delete('v')
  window.history.replaceState({}, '', url.pathname + url.search + url.hash)
}

// En producción, verifica silenciosamente si existe un build más nuevo en GitHub Pages
// al abrir o al volver a la pestaña, para actualizar sin que la usuaria pulse Ctrl+F5
if (import.meta.env.PROD) {
  const currentBuildId = import.meta.env.VITE_APP_BUILD_ID
  const base = import.meta.env.BASE_URL || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`

  const checkForUpdate = () => {
    fetch(`${cleanBase}version.json?t=${Date.now()}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const remoteBuildId = data?.buildId
        if (!remoteBuildId || remoteBuildId === currentBuildId) return

        const reloadKey = `nutri_reloaded_${remoteBuildId}`
        if (sessionStorage.getItem(reloadKey)) return
        sessionStorage.setItem(reloadKey, '1')

        const url = new URL(window.location.href)
        url.searchParams.set('v', remoteBuildId)
        window.location.replace(url.toString())
      })
      .catch(() => {
        // Silencioso si está sin conexión
      })
  }

  checkForUpdate()
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkForUpdate()
    }
  })
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      checkForUpdate()
    }
  }, 15000)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
