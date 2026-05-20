// src/pages/Dashboard.jsx
import { useInventario } from "../context/InventarioContext";
import {
  BarChart, Bar, XAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, Legend,
  YAxis
} from 'recharts';

const COLORES = ['#a78bfa', '#22c55e', '#ef4444', '#f59e0b', '#3b82f6']

function Dashboard (){
  const { productos, categorias, movimientos, proveedores} = useInventario()

  //----ESTADISTICA-----
  const totalProductos  = productos.length 
  const stockBajo       = productos.filter(p => p.stock <= 3).length 
  const totalMovimientos= movimientos.length 
  const totalProveedores= proveedores.length

  //--- DATOS PARA GRAFICA DE BARRAS (Stock  por productos )
  const dataStock = productos.map(p => ({
    nombre: p.nombre.split(' ')[0], //solo primera palabra para quepa
    stock: p.stock
  }))

  // ---DATOS PARA GRAFICA DE PIE (PRODUCTOS POR CATEGORIA)
  const dataCategoria = categorias.map(c => ({
    name: c.nombre,
    value: productos.filter(p => p.categoria === c.nombre).length
  })).filter(c => c.value > 0)

  return (
    <div>
      <h1 style={{ marginBottom: 24}}>Dashboard</h1>

      {/* TARJETAS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32}}>
        <Tarjeta titulo="Total Productos"    valor={totalProductos}  color="#a78bfa"/>
        <Tarjeta titulo="Stock Bajo"         valor={stockBajo}  color="#ef4444"/>
        <Tarjeta titulo="Movimientos"        valor={totalMovimientos}  color="#22c55e"/>
        <Tarjeta titulo="Proveedores"        valor={totalProveedores}  color="#f59e0b"/>
      </div>

      {/* GRAFICAS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24}}>

        {/* BARAS - Stock por producto */}
        <div style={{ background: '#1e1e2e', borderRadius: 12, padding: 24}}>
          <h2 style={{ marginBottom: 16, fontSize: 16}}>Stock por Productos</h2>
          <ResponsiveContainer width= "100%" height={250}>
            <BarChart data={dataStock}>
              <XAxis dataKey="nombre" stroke="#94a3b8" tick={{ fontSize: 12}}/>
              <YAxis stroke="#94a3b8" tick= {{fontSize: 12}} />
              <Tooltip
                  contentStyle={{ background: '#0f0f1a', border: '1px solid #3e3e5e', borderRadius: 8 }}
                  labelStyle={{ color: 'white'}}
              />
               <Bar dataKey= "stock" fill="#a78bfa" radius={[6, 6, 0, 0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE - Productos por categoria*/}
        <div style={{ background: '#1e1e2e', borderRadius: 12, padding: 24}}>
          <h2 style={{ marginBottom: 16, fontSize: 16}}>Productos por Categoria</h2>
          {dataCategoria.length === 0
             ? <p style={{ color: '#94a3b8'}}>Sin datos aún</p>
             : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                <Pie
                  data= {dataCategoria}
                  cx= "50%" cy="50%"
                  outerRadius= {90}
                  dataKey= "value"
                  label={({ name, value }) => `${name}: ${value}`}
                 >
                  {dataCategoria.map((_, i) => (
                    <Cell key={i} fill= {COLORES[i % COLORES.length]}/>
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ background: '#0f0f1a', border: '1px solid #3e3e5e', borderRadius: 8}}
                   />
                   <Legend />
                </PieChart>
              </ResponsiveContainer>
             )
            }
        </div>

      </div> 

      {/* ULTIMOS MOVIMIENTOS*/}
      <div style={{ background: '#1e1e2e',  borderRadius: 12, padding: 24, marginTop: 24}}>
        <h2 style={{ marginBottom: 16, fontSize: 16}}>Últimos Movimientos</h2>
        {movimientos.length === 0
          ? <p style={{ color: '#94a3b8'}}>No hay movimiento aún</p>
          : (
            <table style={{ width: '100%', borderCollapse: 'collapse'}}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid #2e2e3e'}}>
                  <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Producto</th>
                  <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Tipo</th>
                  <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Cantidad</th>
                  <th style={{ padding: '8px 12px', color: '#94a3b8' }}>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {movimientos.slice(0, 5).map(m => (
                  <tr key={m.id}  style={{ borderBottom: '1px solid #2e2e3e'}}>
                    <td style={{ padding: '8px 12px'}}>{m.producto}</td>
                    <td style={{ padding: '8px 12px'}}>
                      <span style={{ color: m.tipo === 'entrada' ? '#22c55e': '#ef4444', fontWeight: 'bold'}}>
                        {m.tipo === 'entrada' ? 'Entrada': 'Salida'}

                      </span>
                    </td>
                    <td style={{ padding: '8px 12px'}}>{m.cantidad}</td>
                    <td style={{ padding: '8px 12px'}}>{m.fecha}</td>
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

// componente tarjeta reutilizable

function Tarjeta({ titulo, valor, color}) {
  return (
    <div style={{ background: '#1e1e2e', borderRadius: 12, padding: 20, borderLeft: `4px solid ${color}` }}>
      <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 8}}>{titulo}</p>
      <p style={{ fontSize: 32, fontWeight: 'bold', color}}>{valor}</p>
    </div>
  )
}

export default Dashboard