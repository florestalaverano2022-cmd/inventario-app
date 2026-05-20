// src/pages/Proveedores.jsx
import { useState } from "react";
import { useInventario } from "../context/InventarioContext";

function Proveedores() {
  const { proveedores, agregarProveedor, eliminarProveedor} = useInventario() 
  const [ form, setForm] = useState ({ nombre: '', telefono: '', producto: ''})

  const handleAgregar = () => {
    if (!form.nombre) return
    agregarProveedor(form)
    setForm({ nombre: '', telefono: '', producto: ''})
  }

  return (
    <div>
      <h1 style={{ marginBottom: 24, }}>Proveedores</h1>
      {/* Formulario*/}
       <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap'}}>
          <input 
          placeholder="Nombre empresa"
          value={form.nombre}
          onChange={e => setForm({ ...form, nombre: e.target.value})}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white'}}            
        />
          <input 
          placeholder="Telefono"
          value={form.telefono}
          onChange={e => setForm({ ...form, telefono: e.target.value})}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white'}}  
        />
          <input 
          placeholder="Producto que suministra"
          value={form.producto}
          onChange={e => setForm({ ...form, producto: e.target.value})}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white'}}  
        />
        <button onClick={handleAgregar}
          style={{ background: '#386b0e', color: 'white', border: 'none', padding: '8px 20px', borderRadius: 6, cursor: 'pointer'}}>
          + Agregar
        </button>
       </div>

       {/* Tabla */}
    <table style={{ width: '100%', borderCollapse: 'collapse'}}>
       <thead>
         <tr style={{ background: '#daf3be', textAlign: 'left'}}>
           <th style={{ padding: '12px'}}>Empresa</th>
           <th style={{ padding: '12px'}}>Telefono</th>
           <th style={{ padding: '12px'}}>Suministra</th>
           <th style={{ padding: '12px'}}>Acciones</th>
         </tr>
       </thead>
       <tbody>
         {proveedores.map(p => (
          <tr key={p.id} style={{ borderBottom: '1px solid #2e2e3e'}}>
             <td style={{ padding: '12px'}}>{p.nombre}</td>
             <td style={{ padding: '12px'}}>{p.telefono}</td>
             <td style={{ padding: '12px'}}>{p.producto}</td>
             <td style={{ padding: '12px'}}>
                <button onClick={() => eliminarProveedor(p.id)}
                  style={{background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer' }}>
                  Eliminar
                </button>
              </td> 
          </tr>
         ))}
       </tbody>
    </table>
  </div> 
  )
}

export default Proveedores