import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import BookingForm from '../components/booking/BookingForm'
import BookingSummary from '../components/booking/BookingSummary'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabaseClient'
import SEO from '../components/seo/SEO'

const DRAFT_KEY = 'essencial_booking_draft'

function loadDraft() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const draft = JSON.parse(raw)
    if (draft.fecha) draft.fecha = new Date(draft.fecha)
    sessionStorage.removeItem(DRAFT_KEY)
    return draft
  } catch {
    return null
  }
}

export default function Agendar() {
  const { user, perfil, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const queryParams = new URLSearchParams(location.search)
  const categoryFilter = queryParams.get('cat')
  const preselectedServiceId = queryParams.get('servicio_id')

  const draft = loadDraft()

  const [formData, setFormData] = useState({
    nombre: draft?.nombre ?? perfil?.nombre ?? '',
    telefono: draft?.telefono ?? perfil?.telefono ?? '',
    email: draft?.email ?? user?.email ?? '',
    servicio: draft?.servicio ?? null,
    fecha: draft?.fecha ?? null,
    hora: draft?.hora ?? null,
    comprobante: null,
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)

  // Cargar el servicio completo si viene el ID por URL y no hay uno seleccionado
  useEffect(() => {
    if (preselectedServiceId && !formData.servicio) {
      supabase
        .from('servicios')
        .select('*')
        .eq('id', preselectedServiceId)
        .single()
        .then(({ data }) => {
          if (data) {
            setFormData(prev => ({ ...prev, servicio: data }))
          }
        })
    }
  }, [preselectedServiceId, formData.servicio])

  async function handleConfirm() {
    if (!formData.comprobante) return
    setLoading(true)
    setError(null)

    const fecha = formData.fecha instanceof Date
      ? formData.fecha.toISOString().split('T')[0]
      : formData.fecha

    // 1. Insertar la cita para obtener su ID
    const { data: cita, error: citaError } = await supabase
      .from('citas')
      .insert([{
        id_usuario: user?.id || null,
        cliente_nombre: formData.nombre,
        cliente_telefono: formData.telefono,
        cliente_email: formData.email,
        id_servicio: formData.servicio.id,
        fecha,
        hora: formData.hora,
        estado: 'pendiente',
        notas: '',
        monto_abono: 15000,
      }])
      .select('id')
      .single()

    if (citaError) {
      setError(
        citaError.code === '23505'
          ? 'Ese horario acaba de ser reservado por otra persona. Por favor elige otra hora.'
          : citaError.message
      )
      setLoading(false)
      return
    }

    // 2. Subir el comprobante con el ID de la cita como nombre (1 archivo por reserva)
    const ext = formData.comprobante.name.split('.').pop()
    const folder = user?.id || 'invitados'
    const filePath = `${folder}/${cita.id}.${ext}`

    const { error: uploadError } = await supabase.storage
      .from('comprobantes')
      .upload(filePath, formData.comprobante, { upsert: false })

    if (uploadError) {
      // Revertir la cita si el upload falla
      await supabase.from('citas').delete().eq('id', cita.id)
      setError('Error al subir el comprobante: ' + uploadError.message)
      setLoading(false)
      return
    }

    // 3. Guardar el path (no la URL) para generar URLs firmadas on-demand
    const { error: updateError } = await supabase
      .from('citas')
      .update({ url_comprobante: filePath, estado: 'comprobante_enviado' })
      .eq('id', cita.id)

    setLoading(false)

    if (updateError) {
      setError(updateError.message)
      return
    }

    setSuccess(true)
    setTimeout(() => navigate('/'), 1800)
  }

  if (success) {
    return (
      <div className="page-layout">
        <Navbar />
        <main className="agendar-success">
          <div className="agendar-success__card">
            <span className="agendar-success__icon">✓</span>
            <h2>¡Comprobante enviado!</h2>
            <p>Recibimos tu comprobante. Confirmaremos tu cita a la brevedad. Te redirigiremos a la página principal.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="page-layout">
      <SEO
        title="Agendar Cita"
        description="Reserva tu tratamiento facial en Essencial Estética. Elige servicio, fecha y hora disponible en línea."
        canonical="/agendar"
      />
      <Navbar />
      <main>
        <div className="agendar-header container">
          <span className="agendar-header__label">RESERVA TU TRATAMIENTO</span>
          <h1 className="agendar-header__title">Agenda tu Cita</h1>
          <p className="agendar-header__desc">
            Completa el formulario y encuentra el momento perfecto para tu bienestar.
          </p>
          <div className="agendar-header__divider" aria-hidden="true" />
        </div>

        <div className="agendar-layout container">
          <BookingForm
            perfil={perfil}
            initialValues={formData}
            onFormChange={setFormData}
            categoryFilter={categoryFilter}
          />
          <BookingSummary
            perfil={perfil}
            servicio={formData.servicio}
            fecha={formData.fecha}
            hora={formData.hora}
            nombre={formData.nombre}
            telefono={formData.telefono}
            email={formData.email}
            hasComprobante={!!formData.comprobante}
            onConfirm={handleConfirm}
            loading={loading}
            error={error}
          />
        </div>

        <section className="agendar-politicas container">
          <div className="agendar-politicas__col">
            <h2 className="agendar-politicas__title">¿Cómo agendar tu cita?</h2>
            <ol className="agendar-pasos">
              <li className="agendar-pasos__item">
                <span className="agendar-pasos__num">1</span>
                <p>Selecciona el servicio, la fecha y el horario de tu preferencia directamente en el formulario de esta página.</p>
              </li>
              <li className="agendar-pasos__item">
                <span className="agendar-pasos__num">2</span>
                <p>Para reservar tu hora se solicita un abono de <strong className="agendar-pasos__highlight">$15.000</strong>, descontable del valor total del servicio.</p>
                <p className="agendar-pasos__nota">Este abono asegura la reserva exclusiva de tu hora, por lo que <strong className="agendar-pasos__highlight">no tiene devolución</strong>.</p>
              </li>
              <li className="agendar-pasos__item">
                <span className="agendar-pasos__num">3</span>
                <p>Para confirmar tu cita, envía el comprobante del abono junto a los datos solicitados.</p>
              </li>
              <li className="agendar-pasos__item">
                <span className="agendar-pasos__num">4</span>
                <p>Una vez recibido el comprobante y los datos, te confirmaremos tu cita.</p>
              </li>
            </ol>
          </div>

          <div className="agendar-politicas__col">
            <h2 className="agendar-politicas__title">Políticas y Condiciones</h2>
            <ol className="agendar-reglas" style={{ listStyleType: 'decimal', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li className="agendar-reglas__item" style={{ paddingLeft: '0.5rem' }}>
                <strong>Cancelaciones y reprogramaciones:</strong> Las cancelaciones o reprogramaciones deben informarse con al menos 24 horas de anticipación.
              </li>
              <li className="agendar-reglas__item" style={{ paddingLeft: '0.5rem' }}>
                <strong>Inasistencia:</strong> En caso de no asistir a la cita o cancelar fuera del plazo establecido, el abono se perderá y no será reembolsable.
              </li>
              <li className="agendar-reglas__item" style={{ paddingLeft: '0.5rem' }}>
                <strong>Vigencia de la reserva:</strong> La reserva tiene una vigencia de 30 días y permite una única reprogramación.
              </li>
              <li className="agendar-reglas__item" style={{ paddingLeft: '0.5rem' }}>
                <strong>Puntualidad y asistencia:</strong> Se solicita llegar 15 minutos antes de la hora agendada. El tiempo máximo de espera será de 15 minutos. Pasado este tiempo, la cita deberá ser reprogramada según disponibilidad.
              </li>
              <li className="agendar-reglas__item" style={{ paddingLeft: '0.5rem' }}>
                <strong>Menores de edad:</strong> Los menores de edad deben asistir acompañados por su padre, madre o tutor legal.
              </li>
              <li className="agendar-reglas__item" style={{ paddingLeft: '0.5rem' }}>
                <strong>Información médica previa:</strong> Es importante informar sobre alergias, medicamentos, embarazo o cualquier condición médica relevante.
              </li>
              <li className="agendar-reglas__item" style={{ paddingLeft: '0.5rem' }}>
                <strong>Confirmación de asistencia:</strong> La cita deberá ser confirmada al recibir el recordatorio enviado por WhatsApp o correo electrónico.
              </li>
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
