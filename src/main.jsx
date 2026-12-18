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

// En producción:
// 1. Registra un Service Worker network-first para que index.html nunca quede atrapado en caché HTTP
// 2. Verifica version.json en vivo (al abrir, al volver y cada 15s) para recargar automáticamente
//    en cuanto haya un nuevo build sin que la usuaria tenga que borrar caché ni pulsar Ctrl+F5
if (import.meta.env.PROD) {
  const currentBuildId = import.meta.env.VITE_APP_BUILD_ID
  const base = import.meta.env.BASE_URL || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`

  let swRegistration = null
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register(`${cleanBase}sw.js`, { scope: cleanBase, updateViaCache: 'none' })
      .then((reg) => {
        swRegistration = reg
      })
      .catch(() => {})
  }

  const checkForUpdate = () => {
    if (swRegistration) {
      swRegistration.update().catch(() => {})
    }

    fetch(`${cleanBase}version.json?t=${Date.now()}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then(async (data) => {
        const remoteBuildId = data?.buildId
        if (!remoteBuildId || remoteBuildId === currentBuildId) return

        const reloadKey = `nutri_reloaded_${remoteBuildId}`
        if (sessionStorage.getItem(reloadKey)) return
        sessionStorage.setItem(reloadKey, '1')

        if ('caches' in window) {
          try {
            const keys = await caches.keys()
            await Promise.all(keys.map((k) => caches.delete(k)))
          } catch {
            // Ignorar si caches no está disponible
          }
        }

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
