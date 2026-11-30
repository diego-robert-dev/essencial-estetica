import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { supabase } from '../../lib/supabaseClient'

export default function DayDrawer({ day, citas, onClose, onAccept, onDeny, onComplete }) {
  const [loadingBlock, setLoadingBlock] = useState(false)
  const dayStr = format(day, 'yyyy-MM-dd')
  const isBlocked = citas.some((c) => c.cliente_nombre === 'BLOQUEO_DIA')

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  async function handleToggleBlock() {
    setLoadingBlock(true)
    if (isBlocked) {
      const blockCita = citas.find((c) => c.cliente_nombre === 'BLOQUEO_DIA')
      if (blockCita) {
        await supabase.from('citas').delete().eq('id', blockCita.id)
      }
    } else {
      const { data } = await supabase.from('servicios').select('id').limit(1)
      const serviceId = data?.[0]?.id
      if (serviceId) {
        await supabase.from('citas').insert([{
          id_servicio: serviceId,
          fecha: dayStr,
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

  const visibleCitas = citas.filter((c) => c.cliente_nombre !== 'BLOQUEO_DIA')

  return (
    <>
      <div className="day-drawer-overlay" onClick={onClose} aria-hidden="true" />
      <aside className="day-drawer" role="complementary" aria-label="Citas del día">
        <div className="day-drawer__header">
          <h3 className="day-drawer__title">
            {format(day, "EEEE dd 'de' MMMM", { locale: es })}
          </h3>
          <button className="day-drawer__close" onClick={onClose} aria-label="Cerrar panel">&times;</button>
        </div>

        <div style={{ padding: '0 var(--space-6) var(--space-4)' }}>
          <Button 
            variant={isBlocked ? "primary" : "danger"} 
            size="sm" 
            fullWidth 
            onClick={handleToggleBlock}
            disabled={loadingBlock}
          >
            {loadingBlock ? 'Procesando...' : (isBlocked ? 'Desbloquear este día' : 'Bloquear este día')}
          </Button>
        </div>

        <div className="day-drawer__list">
          {visibleCitas.length === 0 ? (
            <p className="day-drawer__empty">No hay citas para este día.</p>
          ) : (
            visibleCitas.map((cita) => (
              <div key={cita.id} className="day-drawer__item">
                <div className="day-drawer__item-top">
                  <span className="day-drawer__hora">{cita.hora}</span>
                  <Badge estado={cita.estado}>{cita.estado}</Badge>
                </div>
                <p className="day-drawer__cliente">{cita.perfil.nombre_completo}</p>
                <p className="day-drawer__servicio">{cita.servicio.nombre}</p>
                <p className="day-drawer__especialista">{cita.especialista}</p>
                {(cita.estado === 'pendiente' || cita.estado === 'comprobante_enviado') && (
                  <div className="day-drawer__actions">
                    <Button variant="primary" size="sm" onClick={() => onAccept?.(cita.id)}>Confirmar</Button>
                    <Button variant="danger" size="sm" onClick={() => onDeny?.(cita.id)}>Cancelar</Button>
                  </div>
                )}
                {cita.estado === 'confirmada' && (
                  <div className="day-drawer__actions">
                    <Button variant="success" size="sm" onClick={() => onComplete?.(cita.id)}>Completar</Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  )
}
