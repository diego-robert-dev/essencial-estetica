import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LayoutDashboard, CalendarDays, Users, Package, Sparkles, LogOut, Menu } from 'lucide-react'

const navItems = [
  { to: '/admin',            label: 'Dashboard',  Icon: LayoutDashboard, end: true },
  { to: '/admin/reservas',   label: 'Reservas',   Icon: CalendarDays },
  { to: '/admin/clientes',   label: 'Clientes',   Icon: Users },
  { to: '/admin/servicios',  label: 'Servicios',  Icon: Sparkles },
  { to: '/admin/productos',  label: 'Inventario', Icon: Package },
  { to: '/admin/resultados', label: 'Casos',      Icon: Sparkles }, // Reutilizamos Sparkles o podríamos usar Image, pero mantengamos el layout
]

export default function AdminSidebar() {
  const { perfil, signOut } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  const close = () => setMobileOpen(false)

  return (
    <>
      <button
        className="admin-sidebar__mobile-trigger"
        onClick={() => setMobileOpen(true)}
        aria-label="Abrir menú"
      >
        <Menu size={20} />
      </button>

      {mobileOpen && (
        <div className="admin-sidebar__overlay" onClick={close} aria-hidden="true" />
      )}

      <aside className={`admin-sidebar${mobileOpen ? ' admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__brand">
          <img src="/logo_transparente.png" alt="Essencial Estética" className="admin-sidebar__logo" />
        </div>

        <nav className="admin-sidebar__nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={close}
              className={({ isActive }) =>
                ['admin-sidebar__link', isActive ? 'admin-sidebar__link--active' : ''].join(' ')
              }
            >
              <span className="admin-sidebar__icon" aria-hidden="true"><item.Icon /></span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <div className="admin-sidebar__user">
            <div className="admin-sidebar__avatar" aria-hidden="true">
              {perfil?.nombre_completo?.charAt(0) ?? 'A'}
            </div>
            <div>
              <p className="admin-sidebar__user-name">Admin {perfil?.nombre_completo?.split(' ')[0]}</p>
            </div>
          </div>
          <button className="admin-sidebar__signout" onClick={handleSignOut}>
            <LogOut size={15} /> Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  )
}
