import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../supabase'

const InventarioContext = createContext()

export function InventarioProvider({ children }) {
  const [categorias,  setCategorias]  = useState([])
  const [productos,   setProductos]   = useState([])
  const [movimientos, setMovimientos] = useState([])
  const [proveedores, setProveedores] = useState([])

  // CARGAR DATOS AL INICIAR
  useEffect(() => {
    cargarCategorias()
    cargarProductos()
    cargarMovimientos()
    cargarProveedores()
  }, [])

  const cargarCategorias = async () => {
    const { data } = await supabase.from('categorias').select('*').order('created_at')
    if (data) setCategorias(data)
  }

  const cargarProductos = async () => {
    const { data } = await supabase.from('productos').select('*').order('created_at')
    if (data) setProductos(data)
  }

  const cargarMovimientos = async () => {
    const { data } = await supabase.from('movimientos').select('*').order('created_at', { ascending: false })
    if (data) setMovimientos(data)
  }

  const cargarProveedores = async () => {
    const { data } = await supabase.from('proveedores').select('*').order('created_at')
    if (data) setProveedores(data)
  }

  // CATEGORIAS
  const agregarCategoria = async (nombre) => {
    const { data } = await supabase.from('categorias').insert({ nombre }).select()
    if (data) setCategorias([...categorias, ...data])
  }

  const eliminarCategoria = async (id) => {
    await supabase.from('categorias').delete().eq('id', id)
    setCategorias(categorias.filter(c => c.id !== id))
  }

  // PRODUCTOS
  const agregarProducto = async (producto) => {
    const { data } = await supabase.from('productos').insert(producto).select()
    if (data) setProductos([...productos, ...data])
  }

  const eliminarProducto = async (id) => {
    await supabase.from('productos').delete().eq('id', id)
    setProductos(productos.filter(p => p.id !== id))
  }

  // MOVIMIENTOS
  const registrarMovimiento = async (productoId, tipo, cantidad) => {
    const producto = productos.find(p => p.id === productoId)
    if (!producto) return

    const nuevoStock = tipo === 'entrada'
      ? producto.stock + cantidad
      : producto.stock - cantidad

    await supabase.from('productos').update({ stock: nuevoStock }).eq('id', productoId)
    setProductos(productos.map(p => p.id === productoId ? { ...p, stock: nuevoStock } : p))

    const nuevoMovimiento = {
      producto: producto.nombre,
      tipo,
      cantidad,
      precio: producto.precio,
      total: tipo === 'salida' ? producto.precio * cantidad : 0,
      fecha: new Date().toLocaleDateString()
    }
    const { data } = await supabase.from('movimientos').insert(nuevoMovimiento).select()
    if (data) setMovimientos([...data, ...movimientos])
  }

  // PROVEEDORES
  const agregarProveedor = async (proveedor) => {
    const { data } = await supabase.from('proveedores').insert(proveedor).select()
    if (data) setProveedores([...proveedores, ...data])
  }

  const eliminarProveedor = async (id) => {
    await supabase.from('proveedores').delete().eq('id', id)
    setProveedores(proveedores.filter(p => p.id !== id))
  }

  return (
    <InventarioContext.Provider value={{
      categorias,  agregarCategoria,  eliminarCategoria,
      productos,   agregarProducto,   eliminarProducto,
      movimientos, registrarMovimiento,
      proveedores, agregarProveedor,  eliminarProveedor
    }}>
      {children}
    </InventarioContext.Provider>
  )
}

export function useInventario() {
  return useContext(InventarioContext)
}