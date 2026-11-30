import AdminSidebar from '../../components/layout/AdminSidebar'
import { useClientes } from '../../hooks/useClientes'
import { formatDateFull } from '../../utils/formatDate'

export default function AdminClientes() {
  const { clientes, loading } = useClientes()

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <h1 className="admin-header__title">Clientes</h1>
            <p className="admin-header__sub">
              {loading ? 'Cargando…' : `${clientes.length} clientes registrados`}
            </p>
          </div>
        </header>

        <div className="admin-content">
          {loading ? (
            <p style={{ color: 'var(--color-text-muted)' }}>Cargando clientes…</p>
          ) : (
            <div className="clientes-grid">
              {clientes.map((cliente) => {
                const citas = cliente.citas ?? []
                const completadas = citas.filter((c) => c.estado === 'completada').length
                const ultimaCita  = citas.at(-1)

                return (
                  <div key={cliente.id} className="cliente-card">
                    <div className="cliente-card__header">
                      <div className="cliente-card__avatar">
                        {(cliente.nombre ?? '?').charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="cliente-card__nombre">{cliente.nombre_completo}</h3>
                      </div>
                    </div>

                    <div className="cliente-card__stats">
                      <div className="cliente-card__stat">
                        <span className="cliente-card__stat-val">{citas.length}</span>
                        <span className="cliente-card__stat-label">Total citas</span>
                      </div>
                      <div className="cliente-card__stat">
                        <span className="cliente-card__stat-val">{completadas}</span>
                        <span className="cliente-card__stat-label">Completadas</span>
                      </div>
                    </div>

                    <div className="cliente-card__info">
                      <p className="cliente-card__tel">{cliente.telefono ?? '—'}</p>
                      <p className="cliente-card__fecha">
                        Miembro desde {formatDateFull(cliente.creado_en)}
                      </p>
                    </div>

                    {ultimaCita && (
                      <div className="cliente-card__historial">
                        <p className="cliente-card__historial-label">Último tratamiento</p>
                        <p className="cliente-card__historial-servicio">
                          {ultimaCita.servicio?.nombre ?? '—'}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <footer className="admin-footer">
          <p>© 2026 Essencial Estética. Todos los derechos reservados.</p>
        </footer>
      </div>
    </div>
  )
}
