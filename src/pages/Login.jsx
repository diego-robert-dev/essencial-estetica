import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabaseClient'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import SEO from '../components/seo/SEO'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname ?? '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { data, error: err } = await signIn(email, password)
    if (err) {
      setLoading(false)
      setError('Credenciales incorrectas. Inténtalo de nuevo.')
      return
    }
    const { data: perfil } = await supabase
      .from('perfiles')
      .select('rol')
      .eq('id', data.user.id)
      .single()
    setLoading(false)
    navigate(perfil?.rol === 'admin' ? '/admin' : from, { replace: true })
  }

  return (
    <div className="auth-page">
      <SEO title="Iniciar Sesión" noindex />
      <div className="auth-card">
        <Link to="/" className="auth-back">← Volver al inicio</Link>
        <div className="auth-brand">
          <img src="/logo_transparente.png" alt="Essencial Estética" className="auth-brand__logo" />
        </div>
        <h1 className="auth-title">Iniciar Sesión</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          <Input
            label="Correo Electrónico"
            id="email"
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Contraseña"
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            endIcon={showPassword ? EyeOff : Eye}
            onEndIconClick={() => setShowPassword(!showPassword)}
          />
          {error && <p className="auth-error">{error}</p>}
          <Button variant="primary" size="lg" fullWidth type="submit" disabled={loading}>
            {loading ? 'Iniciando sesión...' : 'INICIAR SESIÓN'}
          </Button>
        </form>

        <p className="auth-footer">
          ¿No tienes cuenta?{' '}
          <Link to="/register" className="auth-link">Crear cuenta</Link>
        </p>
      </div>
    </div>
  )
}
