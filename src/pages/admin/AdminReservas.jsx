import { useState } from 'react'
import AdminSidebar from '../../components/layout/AdminSidebar'
import AppointmentsTable from '../../components/admin/AppointmentsTable'
import AppointmentsCalendar from '../../components/admin/AppointmentsCalendar'
import ViewToggle from '../../components/admin/ViewToggle'
import HorariosManager from '../../components/admin/HorariosManager'
import { useAppointments } from '../../hooks/useAppointments'
import { supabase } from '../../lib/supabaseClient'

const ESTADOS = ['todos', 'pendiente', 'comprobante_enviado', 'confirmada', 'completada', 'cancelada']

const LABEL_ESTADO = {
  todos: 'Todos',
  pendiente: 'Pendiente',
  comprobante_enviado: 'Comprobante enviado',
  confirmada: 'Confirmada',
  completada: 'Completada',
  cancelada: 'Cancelada',
}

export default function AdminReservas() {
  const { citas, updateEstado, updateServicio } = useAppointments()
  const [view, setView] = useState('lista')
  const [filtroEstado, setFiltroEstado] = useState('todos')
  const [filtroFecha, setFiltroFecha] = useState('')
  const [loadingBlock, setLoadingBlock] = useState(false)
  const [showConfig, setShowConfig] = useState(false)

  const isBlocked = filtroFecha && citas.some((c) => c.cliente_nombre === 'BLOQUEO_DIA' && c.fecha === filtroFecha)

  async function handleToggleBlock() {
    if (!filtroFecha) return
    setLoadingBlock(true)
    if (isBlocked) {
      const blockCita = citas.find((c) => c.cliente_nombre === 'BLOQUEO_DIA' && c.fecha === filtroFecha)
      if (blockCita) {
        await supabase.from('citas').delete().eq('id', blockCita.id)
      }
    } else {
      const { data } = await supabase.from('servicios').select('id').limit(1)
      const serviceId = data?.[0]?.id
      if (serviceId) {
        await supabase.from('citas').insert([{
          id_servicio: serviceId,
          fecha: filtroFecha,
          hora: '00:00:00',
          estado: 'cancelada',
          cliente_nombre: 'BLOQUEO_DIA',
          cliente_telefono: '000',
          cliente_email: 'bloqueo@essencial.cl'
        }])
      }
    }
    window.location.reload()
  }

  const filtradas = citas.filter((c) => {
    const estadoOk = filtroEstado === 'todos' || c.estado === filtroEstado
    const fechaOk = !filtroFecha || c.fecha === filtroFecha
    const noEsBloqueo = c.cliente_nombre !== 'BLOQUEO_DIA'
    return estadoOk && fechaOk && noEsBloqueo
  })

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <h1 className="admin-header__title">Reservas</h1>
            <p className="admin-header__sub">{filtradas.length} citas encontradas</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
              onClick={() => setShowConfig(!showConfig)}
              style={{
                backgroundColor: showConfig ? 'var(--color-bg-muted)' : 'transparent',
                border: '1px solid var(--color-border)',
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                color: 'var(--color-text)'
              }}
            >
              ⚙️ Configurar Horarios
            </button>
            <ViewToggle view={view} onChange={setView} />
          </div>
        </header>

        <div className="admin-content">
          {showConfig && <HorariosManager />}
          {view === 'lista' && (
            <>
              <div className="reservas-filtros">
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="date"
                    className="reservas-filtros__input"
                    value={filtroFecha}
                    onChange={(e) => setFiltroFecha(e.target.value)}
                    aria-label="Filtrar por fecha"
                  />
                  {filtroFecha && (
                    <button
                      className="reservas-filtros__estado-btn"
                      style={{
                        backgroundColor: isBlocked ? 'var(--color-primary)' : 'var(--color-badge-cancelada-text)',
                        color: 'white',
                        borderColor: 'transparent'
                      }}
                      onClick={handleToggleBlock}
                      disabled={loadingBlock}
                    >
                      {loadingBlock ? '...' : (isBlocked ? 'Desbloquear Día' : 'Bloquear Día')}
                    </button>
                  )}
                </div>
                <div className="reservas-filtros__estados">
                  {ESTADOS.map((e) => (
                    <button
                      key={e}
                      className={[
                        'reservas-filtros__estado-btn',
                        filtroEstado === e ? 'reservas-filtros__estado-btn--active' : '',
                      ].join(' ')}
                      onClick={() => setFiltroEstado(e)}
                    >
                      {LABEL_ESTADO[e]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-section__body">
                <AppointmentsTable
                  citas={filtradas}
                  onAccept={(id) => updateEstado(id, 'confirmada')}
                  onDeny={(id) => updateEstado(id, 'cancelada')}
                  onComplete={(id) => updateEstado(id, 'completada')}
                  onUpdateServicio={updateServicio}
                />
              </div>
            </>
          )}

          {view === 'calendario' && (
            <AppointmentsCalendar
              citas={citas}
              onAccept={(id) => updateEstado(id, 'confirmada')}
              onDeny={(id) => updateEstado(id, 'cancelada')}
              onComplete={(id) => updateEstado(id, 'completada')}
            />
          )}
        </div>

        <footer className="admin-footer">
          <p>© 2026 Essencial Estética. Todos los derechos reservados.</p>
        </footer>
      </div>
    </div>
  )
}
