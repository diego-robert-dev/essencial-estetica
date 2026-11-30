import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import heroImage from '../../assets/images/essencial-estetica-home.jpeg'

export default function HeroSection() {
  const navigate = useNavigate()

  return (
    <section className="hero" aria-label="Presentación principal">
      <div className="hero__bg">
        <img
          src={heroImage}
          alt=""
          className="hero__bg-img"
        />
        <div className="hero__bg-overlay" aria-hidden="true" />
      </div>
      <div className="hero__content">
        <div className="hero__card">
          <span className="hero__tag">BIENVENIDO A LA EXCELENCIA</span>
          <h1 className="hero__title">
            Tu esencia, <br />
            <em>nuestro cuidado</em>
          </h1>
          <p className="hero__desc">
            Tratamientos estéticos personalizados enfocados en bienestar, tecnología y cuidado consciente.
          </p>
          <div className="hero__actions">
            <Button variant="primary" size="lg" disabled>
              Agendar Cita
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/productos')}>
              Ver Productos
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
