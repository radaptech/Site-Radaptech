import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Google Analytics 4: vazio = desligado. A troca de página do React o GA4 já mede sozinho (histórico do navegador).
const GA_ID = 'G-CXC85CKNKT'
if (GA_ID) {
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

// Todo clique em link do WhatsApp vira o evento "clique_whatsapp" (marcar como evento-chave no GA4 e importar no Google Ads)
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href*="wa.me/"]')
  if (link && window.gtag) {
    window.gtag('event', 'clique_whatsapp', { pagina: location.pathname, botao: link.textContent.trim().slice(0, 100) })
  }
})

// Rola até a seção sem colocar "#secao" na URL
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]')
  const alvo = link && document.querySelector(link.getAttribute('href'))
  if (!alvo) return
  e.preventDefault()
  alvo.scrollIntoView()
})
