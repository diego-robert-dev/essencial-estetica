import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export default function NotFound() {
  return (
    <div className="page-layout">
      <Navbar />
      <main className="not-found">
        <div className="not-found__inner container">
          <span className="not-found__code">404</span>
          <h1 className="not-found__title">Página no encontrada</h1>
          <p className="not-found__desc">
            La página que buscas no existe o fue movida.<br />
            Vuelve al inicio y continúa tu experiencia.
          </p>
          <Link to="/" className="not-found__btn">Volver al inicio</Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
