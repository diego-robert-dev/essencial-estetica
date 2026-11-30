import AdminSidebar from '../../components/layout/AdminSidebar'
import MetricCard from '../../components/admin/MetricCard'
import AppointmentsTable from '../../components/admin/AppointmentsTable'
import { useAuth } from '../../context/AuthContext'
import { useAppointments } from '../../hooks/useAppointments'
import { useAdminMetrics } from '../../hooks/useAdminMetrics'
import { useProducts } from '../../hooks/useProducts'
import { formatCLP } from '../../utils/formatCLP'
import { CalendarDays, DollarSign, Users, BadgeCheck } from 'lucide-react'

const metricsConfig = [
  { key: 'total_reservas_mes',   titulo: 'Total Reservas (Mes)',   varKey: 'total_reservas_variacion', icono: <CalendarDays size={20} /> },
  { key: 'abonos_recibidos',     titulo: 'Abonos Recibidos',       varKey: 'abonos_variacion',         icono: <BadgeCheck size={20} />, isCLP: true },
  { key: 'ingresos_completados', titulo: 'Ingresos Completados',   varKey: 'ingresos_variacion',       icono: <DollarSign size={20} />, isCLP: true },
  { key: 'nuevos_clientes',      titulo: 'Nuevos Clientes',        varKey: 'clientes_variacion',       icono: <Users size={20} /> },
]

export default function AdminDashboard() {
  const { perfil } = useAuth()
  const { citas, updateEstado, updateServicio } = useAppointments()
  const { metricas } = useAdminMetrics()
  const { productos } = useProducts()

  const proximas       = citas.filter(c => c.cliente_nombre !== 'BLOQUEO_DIA').slice(0, 4)
  const inventarioBajo = productos
    .filter((p) => p.activo && (p.stock ?? 0) <= 5)
    .sort((a, b) => (a.stock ?? 0) - (b.stock ?? 0))
    .slice(0, 5)

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <h1 className="admin-header__title">
              Bienvenida, {perfil?.nombre_completo?.split(' ')[0]}
            </h1>
            <p className="admin-header__sub">Resumen del {new Date().toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
        </header>

        <div className="admin-content">
          {metricas && (
            <section className="admin-metrics">
              {metricsConfig.map((m) => (
                <MetricCard
                  key={m.key}
                  titulo={m.titulo}
                  valor={
                    m.isCLP
                      ? formatCLP(metricas[m.key])
                      : `${metricas[m.key]}${m.suffix ?? ''}`
                  }
                  variacion={metricas[m.varKey]}
                  icono={m.icono}
                />
              ))}
            </section>
          )}

          <section className="admin-section">
            <div className="admin-section__header">
              <div>
                <h2 className="admin-section__title">Próximas Citas</h2>
                <span className="admin-section__badge">
                  {citas.filter((c) => c.estado === 'pendiente').length} Pendientes
                </span>
              </div>
              <a href="/admin/reservas" className="admin-section__link">Ver todo el historial →</a>
            </div>
            <div className="admin-section__body">
              <AppointmentsTable
                citas={proximas}
                onAccept={(id) => updateEstado(id, 'confirmada')}
                onDeny={(id) => updateEstado(id, 'cancelada')}
                onComplete={(id) => updateEstado(id, 'completada')}
                onUpdateServicio={updateServicio}
              />
            </div>
          </section>

          <div className="admin-bottom">
            <section className="admin-section admin-inventario">
              <div className="admin-section__header">
                <h2 className="admin-section__title">Inventario Bajo</h2>
                <button className="admin-section__icon-btn" aria-label="Editar inventario">⊕</button>
              </div>
              <div className="admin-inventario__list">
                {inventarioBajo.length === 0 ? (
                  <p className="admin-inventario__empty">Sin productos con stock bajo.</p>
                ) : inventarioBajo.map((p) => (
                  <div key={p.id} className="admin-inventario__item">
                    {p.url_imagen
                      ? <img src={p.url_imagen} alt={p.nombre} className="admin-inventario__img" />
                      : <div className="admin-inventario__img admin-inventario__img--placeholder" aria-hidden="true" />
                    }
                    <div className="admin-inventario__info">
                      <p className="admin-inventario__nombre">{p.nombre}</p>
                      <p className="admin-inventario__stock">Quedan {p.stock ?? 0} unidades</p>
                    </div>
                    <a href="/admin/productos" className="admin-inventario__btn">Editar</a>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className="admin-footer">
          <p>© 2026 Essencial Estética. Todos los derechos reservados.</p>
        </footer>
      </div>
    </div>
  )
}
