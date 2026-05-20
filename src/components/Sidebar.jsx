import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import developer from '../assets/developer.jpg'

const links = [
  { to: '/',            label: ' Dashboard' },
  { to: '/productos',   label: ' Productos' },
  { to: '/categorias',  label: ' Categorías' },
  { to: '/movimientos', label: ' Movimientos' },
  { to: '/proveedores', label: ' Proveedores' },
  { to: '/cierre-caja', label: ' Ciere de caja'},
]

function Sidebar() {
  const { logout, usuario } = useAuth()
  const [hover, setHover] = useState(null)

  return (
    <aside style={{ width: 220, minHeight: '100vh', background: '#020201', padding: '24px 16px', display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ color: 'white', marginBottom: 32, textAlign: 'center'}}>MundoMOVILIZ</h2>
      {/*USUARIO*/}
      <div style={{textAlign: 'center', marginBottom:'24', padding: '8px', background: 'rgba(255,255,255, 0.05)', borderRadius: 8}}>
        <div style={{ fontSize: 24, marginBottom: 4}}>😁</div>
        <p style={{ color: '#94a3b8', fontSize: 11, marginBottom: 4}}>Bienvenido(a)</p>
        <p style={{ color: '#a78bfa', fontSize: 14, fontWeight: 'bold'}}>
          {usuario?.user_metadata?.nombre || usuario?.email}
        </p>
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onMouseEnter={() => setHover(link.to)}
            onMouseLeave={() => setHover(null)}
            style={({ isActive }) => ({
              color: isActive ? '#eeeef0' : '#eff2f7',
              textDecoration: 'none',
              padding: '10px 12px',
              borderRadius: 8,
              background: isActive 
                  ? 'rgba(201, 55, 45, 0.1)'
                  : hover === link.to
                  ? 'rgba(255,255,255,0.05)'
                  : 'transparent',
              fontWeight: 'bold',
              transform: hover === link.to ? 'translateX(6px)' : 'translateX(0)', 
              transition: 'all 0.2s ease',
              display: 'block'
            })}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div style={{
        textAlign: 'center',
        marginTop: 12,
        padding: '8px',
        borderTop: '1px solid rgba(255,255,255, 0.1)',
        marginBottom: 8
      }}>
        <img  
            src= {developer}
            alt="Desarrolador" 
            style = {{
              width: 50,
              height: 50,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #f0420d',
              marginBottom: 6
            }}
            />
        <p style={{ color: '#ec0a0a', fontSize: 10}}>Desarrollado por</p>
        <p style={{ color: '#f30707'}}>FLORES TALAVERANO Jhon Gabriel</p>
        <p>© 2026</p>
      </div>


      <button
       onClick={logout}
       onMouseEnter={e => e.target.style.background = 'rgba(239,68,68,0.2)'}
       onMouseLeave={e => e.target.style.background = 'transparent'}
        style={{ background: 'transparent', color: '#ef4444', border: '1px solid #ef4444', padding: '8px 12px', borderRadius: 8, cursor: 'pointer', width: '100%', marginTop: 16, transition: 'all 0.2s ease'}}>
        🚪 Cerrar sesión
      </button>
    </aside>
  )
}

export default Sidebar