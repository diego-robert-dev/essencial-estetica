import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { AuthProvider } from './context/AuthContext'
import AppRouter from './routes/AppRouter'
import './styles/globals.css'
import './styles/components.css'
import './styles/pages.css'
import './styles/admin.css'
import './styles/resultados.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </HelmetProvider>
  </StrictMode>,
)
