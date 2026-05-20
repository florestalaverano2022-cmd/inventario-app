import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Productos from './pages/Productos'
import Categorias from './pages/Categorias'
import Movimientos from './pages/Movimientos'
import Proveedores from './pages/Proveedores'
import Login from './pages/Login'
import logo from './assets/Logo.jpg'
import CierreCaja from './pages/CierreCaja'

function App() {
  const { usuario, cargando } = useAuth()

  if (cargando) return <div style={{ color: 'white', padding: 40 }}>Cargando...</div>

  if (!usuario) return <Login />

  return (
    <BrowserRouter>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '24px', position: 'relative', minHeight: '100vh' }}>

          <img
            src={logo}
            alt=""
            style={{
              position: 'fixed',
              bottom: 10,
              right: 380,
              width: 800,
              opacity: 0.40,
              pointerEvents: 'none',
              zIndex: -1
            }}
          />

          <Routes>
            <Route path="/"            element={<Dashboard />} />
            <Route path="/productos"   element={<Productos />} />
            <Route path="/categorias"  element={<Categorias />} />
            <Route path="/movimientos" element={<Movimientos />} />
            <Route path="/proveedores" element={<Proveedores />} />
            <Route path= "cierre-caja" element={<CierreCaja />} />
            <Route path="*"            element={<Navigate to="/" />} />
          </Routes>

        </main>
      </div>
    </BrowserRouter>
  )
}

export default App