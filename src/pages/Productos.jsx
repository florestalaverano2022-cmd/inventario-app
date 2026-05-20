
import { useState } from "react";
import { useInventario} from '../context/InventarioContext'


function Productos() {
  const { productos, agregarProducto, eliminarProducto, categorias } = useInventario()
  const [form, setForm] = useState({ nombre: '', categoria: '', stock: '', precio: ''})
   
  const handleAgregar = () => {
    if (!form.nombre  || !form.stock) return
    agregarProducto({ ...form, stock: Number(form.stock), precio: Number(form.precio)})
    setForm({ nombre: '', categoria: '', stock: '', precio: ''})
  }

  //Estado
  const [busqueda, setBusqueda] = useState('')

  //Filtrar los productos segun la busqueda
  const productosFiltrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )


  return (
    <div>
      <h1 style={{marginBottom: 24}}>Productos</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap'}}>
        <input
           placeholder="Nombre" 
           value = {form.nombre}
           onChange=  {e => setForm({...form, nombre: e.target.value})}
           style = {{padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white'}}
        />
          
        <select 
           value = {form.categoria}
           onChange=  {e => setForm({...form, categoria: e.target.value})}
           style = {{padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white'}}
         >
          <option value=""> -- Categoria --</option>
          {categorias.map(c => (
            <option key={c.id} value={c.nombre}>{c.nombre}</option>
          ))}

         </select>
          
         <input
           placeholder="Stock" 
           value = {form.stock}
           onChange=  {e => setForm({...form, stock: e.target.value})}
           style = {{padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white', width: 80}}
         />
         <input
           placeholder="Precio" 
           value = {form.precio}
           onChange=  {e => setForm({...form, precio: e.target.value})}
           style = {{padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white', width: 100}}
          />

        <button  onClick={handleAgregar}
          style= {{ background: '#386b0e', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 6, cursor: 'pointer'}}>
          +Agregar
        </button>
      </div>

      <input 
      placeholder="  Buscar Productos..."
      value={busqueda}
      onChange={e => setBusqueda(e.target.value)}
      style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #3e3e5e', background: '#1e1e2e', color: 'white', marginBottom: 16, width: 250}} />


      <table style={{width: '100%', borderCollapse: 'collapse'}}>
        <thead>
          <tr style={{background: '#daf3be', textAlign: 'left'}}>
            <th style={{ padding: '12px'}}>Nombre</th>
            <th style={{ padding: '12px'}}>categoria</th>
            <th style={{ padding: '12px'}}>stock</th>
            <th style={{ padding: '12px'}}>precio</th>
            <th style={{ padding: '12px'}}>Acciones</th>

          </tr>
        </thead>
        <tbody>
          {productosFiltrados.map(p => (
            <tr key={p.id} style={{ borderBottom: '1px solid #2e2e3e'}}>
              <td style={{ padding: '12px'}}>{p.nombre}</td>
              <td style={{ padding: '12px'}}>{p.categoria}</td>
              <td style={{ padding: '12px'}}>{p.stock}</td>
              <td style={{ padding: '12px'}}>S/ {Number(p.precio).toFixed(2)}</td>
              <td style={{ padding: '12px'}}>
                <button onClick={() => eliminarProducto(p.id)}
                  style={{background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer'}}>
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

export default Productos