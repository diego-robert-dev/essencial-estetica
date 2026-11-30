import { useState } from 'react'
import Input from '../ui/Input'
import ServiceSelector from './ServiceSelector'
import CalendarPicker from './CalendarPicker'
import TimeSlotGrid from './TimeSlotGrid'
import { useOccupiedSlots } from '../../hooks/useOccupiedSlots'
import { useHorarios } from '../../hooks/useHorarios'
import { UploadCloud } from 'lucide-react'

export default function BookingForm({ perfil, initialValues, onFormChange, categoryFilter }) {
  const [nombre,      setNombre]      = useState(initialValues?.nombre      ?? perfil?.nombre   ?? '')
  const [telefono,    setTelefono]    = useState(initialValues?.telefono    ?? perfil?.telefono ?? '')
  const [email,       setEmail]       = useState(initialValues?.email       ?? '')
  const [servicio,    setServicio]    = useState(initialValues?.servicio    ?? null)
  const [fecha,       setFecha]       = useState(initialValues?.fecha       ?? null)
  const [hora,        setHora]        = useState(initialValues?.hora        ?? null)
  const [comprobante,       setComprobante]       = useState(null)
  const [preview,           setPreview]           = useState(null)
  const [comprobanteError,  setComprobanteError]  = useState(null)

  const occupiedSlots = useOccupiedSlots(fecha)
  const { horarios } = useHorarios()

  function handleChange(updates) {
    const next = { nombre, telefono, email, servicio, fecha, hora, comprobante, ...updates }
    onFormChange(next)
    return next
  }

  const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp']
  const TAMANO_MAX_MB = 5

  function handleComprobanteChange(file) {
    if (!file) return
    if (!TIPOS_PERMITIDOS.includes(file.type)) {
      setComprobanteError('Solo se permiten imágenes JPG, PNG o WEBP.')
      return
    }
    if (file.size > TAMANO_MAX_MB * 1024 * 1024) {
      setComprobanteError(`El archivo no puede superar ${TAMANO_MAX_MB} MB.`)
      return
    }
    setComprobanteError(null)
    setComprobante(file)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target.result)
    reader.readAsDataURL(file)
    handleChange({ comprobante: file })
  }

  return (
    <div className="booking-form">
      <section className="booking-form__step">
        <h2 className="booking-form__step-title">1. Datos Personales</h2>
        <div className="booking-form__row">
          <Input
            label="Nombre"
            id="nombre"
            placeholder="Ej. Lucía"
            value={nombre}
            onChange={(e) => { setNombre(e.target.value); handleChange({ nombre: e.target.value }) }}
          />
          <Input
            label="Teléfono"
            id="telefono"
            type="tel"
            placeholder="+56 9 0000 0000"
            value={telefono}
            onChange={(e) => { setTelefono(e.target.value); handleChange({ telefono: e.target.value }) }}
          />
        </div>
        <Input
          label="Correo Electrónico"
          id="email"
          type="email"
          placeholder="lucia@ejemplo.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); handleChange({ email: e.target.value }) }}
        />
      </section>

      <section className="booking-form__step">
        <h2 className="booking-form__step-title">2. Selección de Servicio</h2>
        <ServiceSelector
          selectedId={servicio?.id}
          onSelect={(s) => { setServicio(s); handleChange({ servicio: s }) }}
          categoryFilter={categoryFilter}
        />
      </section>

      <section className="booking-form__step">
        <h2 className="booking-form__step-title">3. Fecha y Hora</h2>
        <div className="booking-form__datetime">
          <CalendarPicker
            selectedDate={fecha}
            onSelectDate={(d) => { setFecha(d); setHora(null); handleChange({ fecha: d, hora: null }) }}
          />
          <TimeSlotGrid
            fecha={fecha}
            selectedSlot={hora}
            onSelectSlot={(h) => { setHora(h); handleChange({ hora: h }) }}
            occupiedSlots={occupiedSlots}
            horariosBase={horarios}
          />
        </div>
      </section>

      <section className="booking-form__step">
        <h2 className="booking-form__step-title">4. Comprobante de Transferencia</h2>
        <p className="booking-comprobante__desc">
          Para reservar tu hora se solicita un abono de <strong>$15.000</strong>. Realiza la transferencia
          y sube el comprobante — sin este paso no podrás confirmar tu cita.
        </p>

        <div className="booking-comprobante__bank-details">
          <p><span>Nombre:</span> <strong>Essencial Spa</strong></p>
          <p><span>RUT:</span> <strong>78.262.523-3</strong></p>
          <p><span>Banco:</span> <strong>Banco Santander</strong></p>
          <p><span>Tipo de cuenta:</span> <strong>Cuenta Corriente</strong></p>
          <p><span>N° de cuenta:</span> <strong>0-000-3752780-7</strong></p>
          <p><span>Correo:</span> <strong>Grupo.essencial17@gmail.com</strong></p>
        </div>

        <label className="booking-comprobante__drop" htmlFor="comprobante-input">
          <input
            id="comprobante-input"
            type="file"
            accept="image/*"
            className="booking-comprobante__input"
            onChange={(e) => handleComprobanteChange(e.target.files?.[0] ?? null)}
          />
          {preview ? (
            <div className="booking-comprobante__preview">
              <img src={preview} alt="Vista previa del comprobante" />
              <span className="booking-comprobante__change">Cambiar imagen</span>
            </div>
          ) : (
            <div className="booking-comprobante__placeholder">
              <UploadCloud size={32} aria-hidden="true" />
              <span>Haz clic para subir el comprobante</span>
              <span className="booking-comprobante__hint">JPG, PNG o WEBP · máx. 5 MB</span>
            </div>
          )}
        </label>

        {comprobanteError && (
          <p className="booking-comprobante__error">{comprobanteError}</p>
        )}
        {comprobante && !comprobanteError && (
          <p className="booking-comprobante__filename">
            ✓ {comprobante.name}
          </p>
        )}
      </section>
    </div>
  )
}
