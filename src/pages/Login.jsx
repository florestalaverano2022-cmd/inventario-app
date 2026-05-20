import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { login, registro } = useAuth()
  const [form, setForm] = useState({ nombre: '',email: '', password: '' })
  const [esRegistro, setEsRegistro] = useState(false)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleSubmit = async () => {
    setError('')
    setCargando(true)
    try {
      if (esRegistro) {
        await registro(form.email, form.password, form.nombre)
        setError('✅ Confirma tu correo electronico, para verficar que eres tú')
      } else {
        await login(form.email, form.password)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f0f1a' }}>
      <div style={{ background: '#312602', padding: 40, borderRadius: 16, width: 360 }}>
          
        <h1 style={{ marginBottom: 8, fontSize: 24 }}>
          {esRegistro ? '📝 Crear cuenta' : '🔐 Iniciar sesión'}
        </h1>
        <p style={{ color: '#94a3b8', marginBottom: 24, fontSize: 14 }}>
          Sistema de Inventario
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {esRegistro && (
          <input
            placeholder="Tu nombre"
            type="text"
            value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #5e4c3e', background: '#0f0f1a', color: 'white', fontSize: 14 }}
            
          />
          )}
          <input
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #3e3e5e', background: '#0f0f1a', color: 'white', fontSize: 14 }}
          />
          <input
            placeholder="Contraseña"
            type="password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #3e3e5e', background: '#0f0f1a', color: 'white', fontSize: 14 }}
          />

          {error && (
            <p style={{ color: error.startsWith('✅') ? '#22c55e' : '#ef4444', fontSize: 13 }}>
              {error}
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={cargando}
            style={{ background: '#a78bfa', color: 'white', border: 'none', padding: '12px', borderRadius: 8, cursor: 'pointer', fontSize: 15, fontWeight: 'bold' }}
          >
            {cargando ? 'Cargando...' : esRegistro ? 'Crear cuenta' : 'Entrar'}
          </button>

          <button
            onClick={() => setEsRegistro(!esRegistro)}
            style={{ background: 'transparent', color: '#94a3b8', border: 'none', cursor: 'pointer', fontSize: 13 }}
          >
            {esRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login