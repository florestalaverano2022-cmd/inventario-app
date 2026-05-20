import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { InventarioProvider } from './context/InventarioContext'
import { AuthProvider } from './context/AuthContext'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <InventarioProvider>
        <App />
      </InventarioProvider>
    </AuthProvider>
  </StrictMode>
)