import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__col">
          <div className="footer__brand">
            <span className="footer__brand-line" aria-hidden="true" />
            <span className="footer__brand-text">ESSENCIAL ESTÉTICA</span>
          </div>
          <p className="footer__description">
            Belleza, bienestar y atención personalizada
          </p>
          <div className="footer__social">
            <a href="https://www.instagram.com/essencialestetica.cl/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer__social-link" style={{ display: 'flex', alignItems: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=100064370220865" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer__social-link" style={{ display: 'flex', alignItems: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@essencialestetica.cl" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="footer__social-link" style={{ display: 'flex', alignItems: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
              </svg>
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">ENLACES</h4>
          <nav className="footer__nav">
            <Link to="/nosotros">Nosotros</Link>
            <Link to="/agendar">Agendar cita</Link>
            <Link to="/productos">Tienda</Link>
            <Link to="/nosotros">Contacto</Link>
          </nav>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">SOPORTE</h4>
          <nav className="footer__nav">
            <Link to="#">Privacidad</Link>
            <Link to="#">Términos</Link>
            <Link to="#">Preguntas Frecuentes</Link>
          </nav>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© 2026 Essencial Estética. Todos los derechos reservados.</span>
          <div className="footer__bottom-links">
            <Link to="#">Privacidad</Link>
            <Link to="#">Términos</Link>
            <Link to="#">Contacto</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
