// src/pages/Categorias.jsx

import { useState } from "react";
import { useInventario } from '../context/InventarioContext'

function Categorias() {
  const { categorias, agregarCategoria, eliminarCategoria } =  useInventario()
  const [nombre,  setNombre]  = useState('')

  const handleAgregar =  () => {
    if (!nombre.trim() ) return
    agregarCategoria(nombre)
    setNombre('')
  }
  
  return (
    <>
    <div style={{ display: 'flex', gap: 8, marginBottom: 24}}>
      <input
         placeholder="Nueva categoria..." 
         value= {nombre}
         onChange= {e => setNombre(e.target.value)}
         style = {{ padding: '8px 12px', borderRadius: 6, border: '1px slid #3e3e5e', background: '#1e1e2e', color: 'white'}}
      />
      <button onClick={handleAgregar}
        style= {{ background: '#386b0e', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 6, cursor: 'pointer'}}>
         +Agregar
      </button>
    </div>


    <div style={{ display: 'flex', flexDirection: 'column', page: 8}}>
      {categorias.map( c => (
        <div key={c.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#daf3be', padding: '12px 16px', borderRadius: 8}}>
          <span>{c.nombre}</span>
          <button onClick={() => eliminarCategoria(c.id)}
            style={{background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer'}}>
            Eliminar
          </button>
        </div>
      ))}
    </div>
    </>
  )
}

export default Categorias