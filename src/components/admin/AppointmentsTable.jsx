import { useState } from 'react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatShortDate } from '../../utils/formatDate'
import { supabase } from '../../lib/supabaseClient'
import { Edit2, Check, X } from 'lucide-react'
import { useServicios } from '../../hooks/useServicios'

function getInitials(name = '') {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
}

function ComprobanteModal({ url, onClose }) {
  return (
    <div className="comprobante-modal__overlay" onClick={onClose}>
      <div className="comprobante-modal" onClick={(e) => e.stopPropagation()}>
        <button className="comprobante-modal__close" onClick={onClose} aria-label="Cerrar">✕</button>
        <img src={url} alt="Comprobante de transferencia" className="comprobante-modal__img" />
      </div>
    </div>
  )
}

export default function AppointmentsTable({ citas, onAccept, onDeny, onComplete, onUpdateServicio }) {
  const [comprobanteUrl, setComprobanteUrl] = useState(null)
  const [loadingComprobante, setLoadingComprobante] = useState(false)
  const [editingCitaId, setEditingCitaId] = useState(null)
  const [selectedServicioId, setSelectedServicioId] = useState('')
  const { servicios } = useServicios()

  async function handleVerComprobante(filePath) {
    setLoadingComprobante(true)
    const { data, error } = await supabase.storage
      .from('comprobantes')
      .createSignedUrl(filePath, 600) // válida 10 minutos
    setLoadingComprobante(false)
    if (error || !data?.signedUrl) return
    setComprobanteUrl(data.signedUrl)
  }

  async function handleSaveServicio(citaId) {
    if (!selectedServicioId) {
      setEditingCitaId(null)
      return
    }
    const serv = servicios.find(s => s.id === selectedServicioId)
    if (serv && onUpdateServicio) {
      await onUpdateServicio(citaId, serv.id, { nombre: serv.nombre, duracion_min: serv.duracion_min, precio: serv.precio })
    }
    setEditingCitaId(null)
  }

  return (
    <>
      <div className="appointments-table-wrap">
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Servicio</th>
              <th>Fecha y Hora</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {citas.map((cita) => {
              const nombre = cita.perfil?.nombre_completo ?? '—'
              const isEditing = editingCitaId === cita.id
              
              return (
                <tr key={cita.id}>
                  <td>
                    <div className="appointments-table__client">
                      <span className="appointments-table__avatar">{getInitials(nombre)}</span>
                      <span>{nombre}</span>
                    </div>
                  </td>
                  <td>
                    {isEditing ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <select 
                          className="form-select"
                          value={selectedServicioId} 
                          onChange={(e) => setSelectedServicioId(e.target.value)}
                          style={{ padding: '0.25rem', fontSize: '0.875rem' }}
                        >
                          <option value="">Selecciona un servicio</option>
                          {servicios.map(s => (
                            <option key={s.id} value={s.id}>{s.nombre} ({s.duracion_min} min)</option>
                          ))}
                        </select>
                        <button onClick={() => handleSaveServicio(cita.id)} title="Guardar" style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#10b981' }}>
                          <Check size={16} />
                        </button>
                        <button onClick={() => setEditingCitaId(null)} title="Cancelar" style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#ef4444' }}>
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div>
                          <p className="appointments-table__service-name">{cita.servicio?.nombre ?? '—'}</p>
                          <p className="appointments-table__service-sub">{cita.servicio?.duracion_min} min</p>
                        </div>
                        <button 
                          onClick={() => {
                            setEditingCitaId(cita.id)
                            setSelectedServicioId(cita.id_servicio || '')
                          }}
                          title="Cambiar servicio"
                          style={{ cursor: 'pointer', background: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '4px', padding: '0.25rem 0.5rem', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 'bold' }}
                        >
                          <Edit2 size={14} /> Editar
                        </button>
                      </div>
                    )}
                  </td>
                  <td>
                    <p className="appointments-table__date">{formatShortDate(cita.fecha)}</p>
                    <p className="appointments-table__service-sub">{cita.hora}</p>
                  </td>
                  <td>
                    <Badge estado={cita.estado}>{cita.estado.replace(/_/g, ' ')}</Badge>
                  </td>
                  <td>
                    <div className="appointments-table__actions">
                      {cita.url_comprobante && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleVerComprobante(cita.url_comprobante)}
                          disabled={loadingComprobante}
                        >
                          {loadingComprobante ? 'Cargando…' : 'Ver comprobante'}
                        </Button>
                      )}
                      {(cita.estado === 'pendiente' || cita.estado === 'comprobante_enviado') && (
                        <>
                          <Button variant="primary" size="sm" onClick={() => onAccept?.(cita.id)}>
                            Confirmar
                          </Button>
                          <Button variant="danger" size="sm" onClick={() => onDeny?.(cita.id)}>
                            Cancelar
                          </Button>
                        </>
                      )}
                      {cita.estado === 'confirmada' && (
                        <Button variant="success" size="sm" onClick={() => onComplete?.(cita.id)}>
                          Completar
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {comprobanteUrl && (
        <ComprobanteModal url={comprobanteUrl} onClose={() => setComprobanteUrl(null)} />
      )}
    </>
  )
}
