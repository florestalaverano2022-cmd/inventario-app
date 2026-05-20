// src/pages/Movimientos.jsx
import { useState } from "react";
import { useInventario } from "../context/InventarioContext";

function Movimientos(){
  const { productos, movimientos, registrarMovimiento} = useInventario()
  const [form, setForm] = useState({ productoId: '', tipo: 'entrada', cantidad: ''})

  const handleRegistrar = () => {
    if (!form.productoId || !form.cantidad) return 
    registrarMovimiento(form.productoId, form.tipo, Number(form.cantidad))
    setForm({ productoId: '', tipo: 'entrada', cantidad: ''})
  }

  return (
    <div style={{ paddingLeft: 0, marginLeft:0}}>
      <h1 style={{ marginBottom: 24}}>Movimientos</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap'}}>
  
        <select
           value={form.productoId}
           onChange={e => setForm({ ...form, productoId: e.target.value})}
           style = {{ padding: '8px 12px', borderRadius: 6, border: ' 1px solid #3e3e5e', background: '#1e1e2e', color: 'white'}}
         > 
           <option value= "">-- Producto --</option>
           {productos.map(p => (
              <option key={p.id}  value={p.id}>{p.nombre} (stock: {p.stock})</option>
           ))}
         </select>

         
        <select
           value={form.tipo}
           onChange={e => setForm({ ...form, tipo: e.target.value})}
           style = {{ padding: '8px 12px', borderRadius: 6, border: ' 1px solid #3e3e5e', background: '#1e1e2e', color: 'white'}}
        > 
           <option value= "entrada">-- Entrada --</option>           
           <option value= "salida"> --salida---</option>
        </select>

        <input 
          placeholder="Cantidad" type="number"
          value={form.cantidad}
          onChange={e => setForm({ ...form, cantidad: e.target.value})}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white', width: 100 }}  
        />

        <button onClick={handleRegistrar}
         style={{ background: '#386b0e', color: 'white', border: 'none', padding: '8px 20px', borderRadius: 6, cursor: 'pointer'}}>          
          Registrar
        </button>
      </div>
      {/*HISTORIAL*/}
      <h2 style={{marginBottom: 16}}>Historial</h2>
      {movimientos.length === 0 
         ? <p style={{ color: '#94a3b8'}}>No hay movimiento aún</p>
         : (
          <table style={{ width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{ background: '#daf3be', textAlign: 'left'}}>
                <th style={{ padding: '12px'}}>Producto</th>
                <th style={{ padding: '12px'}}>Tipo</th>
                <th style={{ padding: '12px'}}>Cantidad</th>
                <th style={{ padding: '12px'}}>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {movimientos.map(m => (
                <tr key={m.id} style={{ borderBottom: '1px solid #2e2e3e'}}>
                  <td style={{ padding: '12px'}}>{m.producto}</td>
                  <td style={{ padding: '12px'}}>
                    <span style={{
                      color: m.tipo === 'entrada' ? '#22c55e' : '#ef4444',
                      fontWeight: 'bold'
                    }}>
                      {m.tipo === 'entrada' ? 'Entrada': 'Salida'}
                    </span>
                  </td>

                  <td style={{ padding: '12px'}}>{m.cantidad}</td>
                  <td style={{ padding: '12px'}}>{m.fecha}</td>
                </tr>
              ))}
            </tbody>
          </table>
         )
      }
    </div>
  )
}

export default Movimientos