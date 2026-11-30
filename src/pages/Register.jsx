import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import SEO from '../components/seo/SEO'

const PASSWORD_RULES = [
  { id: 'length',    label: 'Mínimo 8 caracteres',          test: (p) => p.length >= 8 },
  { id: 'upper',     label: 'Al menos una mayúscula (A–Z)',  test: (p) => /[A-Z]/.test(p) },
  { id: 'lower',     label: 'Al menos una minúscula (a–z)',  test: (p) => /[a-z]/.test(p) },
  { id: 'number',    label: 'Al menos un número (0–9)',      test: (p) => /[0-9]/.test(p) },
  { id: 'special',   label: 'Al menos un carácter especial (#, ., !, @, $…)', test: (p) => /[#.!@$%&*\-_]/.test(p) },
]

function passwordValid(p) {
  return PASSWORD_RULES.every((r) => r.test(p))
}

export default function Register() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [nombre,   setNombre]   = useState('')
  const [apellido, setApellido] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [touched,  setTouched]  = useState(false)
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  const isValid = passwordValid(password)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!isValid) return
    setError('')
    setLoading(true)
    const { error: err } = await signUp(email, password, { nombre, apellido, telefono })
    setLoading(false)
    if (err) {
      setError(err.message)
      return
    }
    const hasDraft = !!sessionStorage.getItem('essencial_booking_draft')
    navigate(hasDraft ? '/agendar' : '/perfil')
  }

  return (
    <div className="auth-page">
      <SEO title="Crear Cuenta" noindex />
      <div className="auth-card">
        <Link to="/" className="auth-back">← Volver al inicio</Link>
        <Link to="/" className="auth-brand">
          <img src="/logo_transparente.png" alt="Essencial Estética" className="auth-brand__logo" />
        </Link>
        <h1 className="auth-title">Crear Cuenta</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-name-row">
            <Input
              label="Nombre"
              id="nombre"
              placeholder="Ej. Lucía"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
            <Input
              label="Apellido"
              id="apellido"
              placeholder="Ej. García"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
              required
            />
          </div>
          <Input
            label="Teléfono"
            id="telefono"
            type="tel"
            placeholder="+56 9 0000 0000"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
          <Input
            label="Correo Electrónico"
            id="email"
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div>
            <Input
              label="Contraseña"
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Crea tu contraseña"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setTouched(true) }}
              required
              endIcon={showPassword ? EyeOff : Eye}
              onEndIconClick={() => setShowPassword(!showPassword)}
            />
            {touched && (
              <ul className="password-rules" aria-label="Requisitos de contraseña">
                {PASSWORD_RULES.map((rule) => {
                  const ok = rule.test(password)
                  return (
                    <li key={rule.id} className={`password-rules__item ${ok ? 'password-rules__item--ok' : ''}`}>
                      <span className="password-rules__icon" aria-hidden="true">{ok ? '✓' : '○'}</span>
                      {rule.label}
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {error && <p className="auth-error">{error}</p>}
          <Button variant="primary" size="lg" fullWidth type="submit" disabled={loading || !isValid}>
            {loading ? 'Creando cuenta...' : 'CREAR CUENTA'}
          </Button>
        </form>

        <p className="auth-footer">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="auth-link">Iniciar sesión</Link>
        </p>
      </div>
    </div>
  )
}
