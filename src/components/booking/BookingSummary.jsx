import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import Button from '../ui/Button'
import { formatCLP } from '../../utils/formatCLP'
import { User, Leaf, CalendarDays } from 'lucide-react'

export default function BookingSummary({ perfil, servicio, fecha, hora, nombre, telefono, email, hasComprobante, isAuthenticated, onConfirm, onLoginRequired, loading, error }) {
  const fechaFormateada = fecha
    ? format(fecha, "EEEE, dd 'de' MMMM, yyyy", { locale: es })
    : null

  const datosPersonales    = nombre?.trim() && telefono?.trim() && email?.trim()
  const seleccionCompleta  = servicio && fecha && hora
  const listo = datosPersonales && seleccionCompleta && hasComprobante

  return (
    <aside className="booking-summary">
      <div className="booking-summary__card">
        <h3 className="booking-summary__title">Resumen de Cita</h3>
        <div className="booking-summary__divider" />

        <div className="booking-summary__row">
          <span className="booking-summary__row-label">
            <User size={14} /> CLIENTE
          </span>
          <div className="booking-summary__row-content">
            <p className="booking-summary__row-value">{perfil?.nombre_completo ?? '—'}</p>
          </div>
        </div>

        <div className="booking-summary__row">
          <span className="booking-summary__row-label">
            <Leaf size={14} /> SERVICIO
          </span>
          <div className="booking-summary__row-content">
            <p className="booking-summary__row-value">{servicio?.nombre ?? '—'}</p>
            {servicio && (
              <p className="booking-summary__row-sub">
                {servicio.duracion_min} MIN · {formatCLP(servicio.precio)}
              </p>
            )}
          </div>
        </div>

        <div className="booking-summary__row">
          <span className="booking-summary__row-label">
            <CalendarDays size={14} /> FECHA Y HORA
          </span>
          <div className="booking-summary__row-content">
            <p className="booking-summary__row-value">{fechaFormateada ?? '—'}</p>
            {hora && <p className="booking-summary__row-sub">{hora}</p>}
          </div>
        </div>

        <div className="booking-summary__divider" />

        <div className="booking-summary__total">
          <span>Total</span>
          <span className="booking-summary__total-price">
            {servicio ? formatCLP(servicio.precio) : '—'}
          </span>
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!listo || loading}
          onClick={onConfirm}
          type="button"
        >
          {loading ? 'Confirmando...' : 'CONFIRMAR RESERVA'}
        </Button>

        {error && (
          <p style={{ color: 'red', marginTop: '1rem', fontSize: '0.875rem', textAlign: 'center' }}>
            {error}
          </p>
        )}

        <p className="booking-summary__policy">
          Al confirmar, aceptas nuestras políticas de cancelación.
        </p>
      </div>

      <div className="booking-summary__deco">
        <img
          src="https://images.unsplash.com/photo-1758534272283-bbbeacf06b2d?w=800&q=80"
          alt="Ambiente spa Essencial Estética"
          className="booking-summary__deco-img"
          loading="lazy"
        />
        <span className="booking-summary__deco-label">Bienestar Natural</span>
      </div>
    </aside>
  )
}
