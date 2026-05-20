import { useState } from 'react'
import { useInventario } from '../context/InventarioContext'
import { supabase } from '../supabase'

function CierreCaja() {
  const { movimientos } = useInventario()
  const [cierres, setCierres] = useState([])
  const [cargando, setCargando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  const hoy = new Date().toLocaleDateString()

  // Ventas de hoy
  const ventasHoy = movimientos.filter(m => m.tipo === 'salida' && m.fecha === hoy)
  const totalHoy = ventasHoy.reduce((sum, m) => sum + (m.total || 0), 0)

  const cerrarCaja = async () => {
    if (ventasHoy.length === 0) {
      setMensaje('⚠️ No hay ventas hoy para cerrar.')
      return
    }
    setCargando(true)
    const { error } = await supabase.from('cierres_caja').insert({
      fecha: hoy,
      total_ventas: totalHoy,
      cantidad_ventas: ventasHoy.length
    })
    if (!error) {
      setMensaje(`✅ Caja cerrada. Total del día: S/ ${totalHoy.toFixed(2)}`)
      cargarCierres()
    } else {
      setMensaje('❌ Error al cerrar caja')
    }
    setCargando(false)
  }

  const cargarCierres = async () => {
    const { data } = await supabase
      .from('cierres_caja')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setCierres(data)
  }

  // Cargar cierres al entrar
  useState(() => { cargarCierres() }, [])

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>💰 Cierre de Caja</h1>

      {/* RESUMEN DEL DÍA */}
      <div style={{ background: '#1e1e2e', borderRadius: 12, padding: 24, marginBottom: 24 }}>
        <h2 style={{ marginBottom: 16, fontSize: 16 }}>Resumen de hoy — {hoy}</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
          <div style={{ background: '#0f0f1a', borderRadius: 8, padding: 16, borderLeft: '4px solid #22c55e' }}>
            <p style={{ color: '#94a3b8', fontSize: 12 }}>Total Ventas</p>
            <p style={{ fontSize: 28, fontWeight: 'bold', color: '#22c55e' }}>S/ {totalHoy.toFixed(2)}</p>
          </div>
          <div style={{ background: '#0f0f1a', borderRadius: 8, padding: 16, borderLeft: '4px solid #a78bfa' }}>
            <p style={{ color: '#94a3b8', fontSize: 12 }}>Cantidad Ventas</p>
            <p style={{ fontSize: 28, fontWeight: 'bold', color: '#a78bfa' }}>{ventasHoy.length}</p>
          </div>
          <div style={{ background: '#0f0f1a', borderRadius: 8, padding: 16, borderLeft: '4px solid #f59e0b' }}>
            <p style={{ color: '#94a3b8', fontSize: 12 }}>Promedio por Venta</p>
            <p style={{ fontSize: 28, fontWeight: 'bold', color: '#f59e0b' }}>
              S/ {ventasHoy.length > 0 ? (totalHoy / ventasHoy.length).toFixed(2) : '0.00'}
            </p>
          </div>
        </div>

        {/* DETALLE DE VENTAS DEL DÍA */}
        {ventasHoy.length > 0 && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #2e2e3e' }}>
                <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Producto</th>
                <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Cantidad</th>
                <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Precio Unit.</th>
                <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {ventasHoy.map(m => (
                <tr key={m.id} style={{ borderBottom: '1px solid #2e2e3e' }}>
                  <td style={{ padding: '8px 12px' }}>{m.producto}</td>
                  <td style={{ padding: '8px 12px' }}>{m.cantidad}</td>
                  <td style={{ padding: '8px 12px' }}>S/ {(m.precio || 0).toFixed(2)}</td>
                  <td style={{ padding: '8px 12px', color: '#22c55e', fontWeight: 'bold' }}>
                    S/ {(m.total || 0).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {mensaje && (
          <p style={{ color: mensaje.startsWith('✅') ? '#22c55e' : mensaje.startsWith('⚠️') ? '#f59e0b' : '#ef4444', marginBottom: 16 }}>
            {mensaje}
          </p>
        )}

        <button
          onClick={cerrarCaja}
          disabled={cargando}
          style={{ background: '#22c55e', color: 'white', border: 'none', padding: '12px 24px', borderRadius: 8, cursor: 'pointer', fontSize: 15, fontWeight: 'bold' }}
        >
          {cargando ? 'Cerrando...' : '🔒 Cerrar Caja del Día'}
        </button>
      </div>

      {/* HISTORIAL DE CIERRES */}
      <div style={{ background: '#1e1e2e', borderRadius: 12, padding: 24 }}>
        <h2 style={{ marginBottom: 16, fontSize: 16 }}>Historial de Cierres</h2>
        {cierres.length === 0
          ? <p style={{ color: '#94a3b8' }}>No hay cierres anteriores</p>
          : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid #2e2e3e' }}>
                  <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Fecha</th>
                  <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Ventas</th>
                  <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {cierres.map(c => (
                  <tr key={c.id} style={{ borderBottom: '1px solid #2e2e3e' }}>
                    <td style={{ padding: '8px 12px' }}>{c.fecha}</td>
                    <td style={{ padding: '8px 12px' }}>{c.cantidad_ventas}</td>
                    <td style={{ padding: '8px 12px', color: '#22c55e', fontWeight: 'bold' }}>
                      S/ {Number(c.total_ventas).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
      </div>
    </div>
  )
}

export default CierreCaja