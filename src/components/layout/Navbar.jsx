import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'
import { LogOut, Menu, X } from 'lucide-react'


export default function Navbar() {
  const { isAuthenticated, isAdmin, signOut } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  async function handleSignOut() {
    await signOut()
    navigate('/')
    setMenuOpen(false)
  }

  const close = () => setMenuOpen(false)

  const linkClass = ({ isActive }) =>
    isActive ? 'navbar__link navbar__link--active' : 'navbar__link'

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand" onClick={close}>
          <img src="/logo_transparente.png" alt="Essencial Estética" className="navbar__logo" />
        </Link>

        <nav className="navbar__nav" aria-label="Navegación principal">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/agendar" className={linkClass}>Agendar</NavLink>
          <NavLink to="/servicios" className={linkClass}>Servicios</NavLink>
          <NavLink to="/productos" className={linkClass}>Productos</NavLink>
          <NavLink to="/resultados" className={linkClass}>Resultados</NavLink>
          <NavLink to="/nosotros" className={linkClass}>Nosotros</NavLink>
        </nav>

        <div className="navbar__actions">
          {isAuthenticated ? (
            <>
              {isAdmin
                ? <NavLink to="/admin" className="navbar__link">Panel de Control</NavLink>
                : <NavLink to="/perfil" className="navbar__link">Perfil</NavLink>
              }
              <button className="navbar__signout" onClick={handleSignOut} aria-label="Cerrar sesión" title="Cerrar sesión">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="navbar__link">Iniciar Sesión</NavLink>
              <Button variant="primary" size="sm" disabled>
                Reservar Ahora
              </Button>
            </>
          )}
        </div>

        <button
          className="navbar__burger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="navbar__mobile-menu">
          <nav className="navbar__mobile-nav">
            <NavLink to="/" end className={linkClass} onClick={close}>Home</NavLink>
            <NavLink to="/agendar" className={linkClass} onClick={close}>Agendar</NavLink>
            <NavLink to="/servicios" className={linkClass} onClick={close}>Servicios</NavLink>
            <NavLink to="/productos" className={linkClass} onClick={close}>Productos</NavLink>
            <NavLink to="/resultados" className={linkClass} onClick={close}>Resultados</NavLink>
            <NavLink to="/nosotros" className={linkClass} onClick={close}>Nosotros</NavLink>
          </nav>
          <div className="navbar__mobile-actions">
            {isAuthenticated ? (
              <>
                {isAdmin
                  ? <NavLink to="/admin" className="navbar__link" onClick={close}>Panel de Control</NavLink>
                  : <NavLink to="/perfil" className="navbar__link" onClick={close}>Perfil</NavLink>
                }
                <button className="navbar__link navbar__signout-mobile" onClick={handleSignOut}>Cerrar Sesión</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="navbar__link" onClick={close}>Iniciar Sesión</NavLink>
                <Button variant="primary" size="sm" disabled>
                  Reservar Ahora
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
