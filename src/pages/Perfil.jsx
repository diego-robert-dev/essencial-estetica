import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, CalendarDays, LogOut } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import EditPerfilModal from '../components/perfil/EditPerfilModal'
import { useAuth } from '../context/AuthContext'
import { useAppointments } from '../hooks/useAppointments'
import { useProducts } from '../hooks/useProducts'
import { formatDateFull } from '../utils/formatDate'
import { formatCLP } from '../utils/formatCLP'

const PRODUCT_IMGS = [
  'https://images.unsplash.com/photo-1532413992378-f169ac26fff0?w=400&q=80',
  'https://images.unsplash.com/photo-1778409762668-cf893875d611?w=400&q=80',
  'https://images.unsplash.com/photo-1743309026555-97f545a08490?w=400&q=80',
]

export default function Perfil() {
  const { user, perfil, signOut, refreshPerfil } = useAuth()
  const navigate = useNavigate()
  const [editOpen, setEditOpen]   = useState(false)
  const [infoOpen, setInfoOpen]   = useState(false)
  const { citas, loading: citasLoading } = useAppointments(user?.id)
  const { productos } = useProducts()

  const proximasCitas = citas.filter((c) => ['pendiente', 'comprobante_enviado', 'confirmada'].includes(c.estado))
  const historial     = citas.filter((c) => ['completada', 'cancelada'].includes(c.estado))
  const sugeridos     = productos.slice(0, 3)

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <div className="page-layout">
      <SEO title="Mi Perfil" noindex />
      <Navbar />
      <main className="perfil">
        <section className="perfil-header container">
          <div className="perfil-header__inner">
            <div className="perfil-header__avatar" aria-hidden="true">
              {perfil?.url_avatar
                ? <img src={perfil.url_avatar} alt={perfil.nombre_completo} className="perfil-header__avatar-img" />
                : (perfil?.nombre?.charAt(0) ?? 'U')
              }
            </div>
            <div className="perfil-header__info">
              <h1 className="perfil-header__name">{perfil?.nombre_completo}</h1>
              <div className="perfil-header__meta">
                <span className="perfil-header__since">
                  Miembro desde {formatDateFull(perfil?.creado_en ?? new Date().toISOString())}
                </span>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setEditOpen(true)}>EDITAR PERFIL</Button>
          </div>
        </section>

        <div className="perfil-layout container">
          <div className="perfil-main">
            <section className="perfil-section">
              <div className="perfil-section__header">
                <h2 className="perfil-section__title">Mis Próximas Citas</h2>
              </div>
              {citasLoading ? (
                <p className="perfil-empty">Cargando citas…</p>
              ) : proximasCitas.length === 0 ? (
                <p className="perfil-empty">No tienes citas próximas.</p>
              ) : (
                <div className="perfil-citas">
                  {proximasCitas.map((c) => (
                    <div key={c.id} className="perfil-cita">
                      <div className="perfil-cita__date">
                        <span className="perfil-cita__day">{c.fecha.split('-')[2]}</span>
                        <span className="perfil-cita__month">
                          {new Date(c.fecha + 'T00:00:00').toLocaleString('es', { month: 'short' }).toUpperCase()}
                        </span>
                      </div>
                      <div className="perfil-cita__info">
                        <p className="perfil-cita__servicio">{c.servicio?.nombre}</p>
                        <p className="perfil-cita__meta">⏱ {c.hora} · {c.servicio?.duracion_min} min</p>
                      </div>
                      <div className="perfil-cita__actions">
                        <Badge estado={c.estado}>{c.estado.replace('_', ' ')}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {historial.length > 0 && (
              <section className="perfil-section">
                <h2 className="perfil-section__title">Historial de Tratamientos</h2>
                <div className="perfil-historial">
                  {historial.map((c) => (
                    <div key={c.id} className={`perfil-historial__card perfil-historial__card--${c.estado}`}>
                      <div className="perfil-historial__top">
                        <p className="perfil-historial__fecha">{formatDateFull(c.fecha)}</p>
                        <Badge estado={c.estado}>{c.estado.replace(/_/g, ' ')}</Badge>
                      </div>
                      <h3 className="perfil-historial__nombre">{c.servicio?.nombre}</h3>
                      <p className="perfil-historial__meta">⏱ {c.hora} · {c.servicio?.duracion_min} min</p>
                      {c.estado === 'completada' && (
                        <p className="perfil-historial__precio">{formatCLP(c.servicio?.precio)}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="perfil-section">
              <h2 className="perfil-section__title">Productos Recomendados</h2>
              {sugeridos.length === 0 ? (
                <p className="perfil-empty">No hay productos disponibles por el momento.</p>
              ) : (
                <div className="perfil-favoritos">
                  {sugeridos.map((p, i) => (
                    <div key={p.id} className="perfil-favorito">
                      <div className="perfil-favorito__img-wrap">
                        <img
                          src={p.url_imagen ?? PRODUCT_IMGS[i % PRODUCT_IMGS.length]}
                          alt={p.nombre}
                          className="perfil-favorito__img"
                          loading="lazy"
                        />
                      </div>
                      <p className="perfil-favorito__nombre">{p.nombre}</p>
                      <p className="perfil-favorito__precio">{formatCLP(p.precio)}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside className="perfil-sidebar">
            <div className="perfil-config">
              <h3 className="perfil-config__title">Mi Cuenta</h3>
              <nav className="perfil-config__nav">

                <button
                  className={`perfil-config__item ${infoOpen ? 'perfil-config__item--active' : ''}`}
                  onClick={() => setInfoOpen((v) => !v)}
                >
                  <span className="perfil-config__item-icon"><User size={15} /></span>
                  <span className="perfil-config__item-label">Información Personal</span>
                  <span className="perfil-config__item-chevron">{infoOpen ? '▴' : '▾'}</span>
                </button>

                {infoOpen && (
                  <div className="perfil-config__info-panel">
                    <div className="perfil-config__info-row">
                      <span className="perfil-config__info-key">Nombre</span>
                      <span className="perfil-config__info-val">{perfil?.nombre_completo ?? '—'}</span>
                    </div>
                    <div className="perfil-config__info-row">
                      <span className="perfil-config__info-key">Teléfono</span>
                      <span className="perfil-config__info-val">{perfil?.telefono ?? '—'}</span>
                    </div>
                    <div className="perfil-config__info-row">
                      <span className="perfil-config__info-key">Correo</span>
                      <span className="perfil-config__info-val perfil-config__info-val--break">{user?.email ?? '—'}</span>
                    </div>
                    <button className="perfil-config__info-edit" onClick={() => setEditOpen(true)}>
                      Editar datos
                    </button>
                  </div>
                )}

                <div className="perfil-config__divider" />

                <Link to="/agendar" className="perfil-config__item">
                  <span className="perfil-config__item-icon"><CalendarDays size={15} /></span>
                  <span className="perfil-config__item-label">Agendar una Cita</span>
                  <span className="perfil-config__item-chevron">›</span>
                </Link>

              </nav>

              <div className="perfil-config__divider" />
              <button className="perfil-config__signout" onClick={handleSignOut}>
                <LogOut size={14} /> Cerrar Sesión
              </button>
            </div>
          </aside>
        </div>
      </main>
      <Footer />

      {editOpen && (
        <EditPerfilModal
          perfil={perfil}
          user={user}
          onClose={() => setEditOpen(false)}
          onSaved={refreshPerfil}
        />
      )}
    </div>
  )
}
