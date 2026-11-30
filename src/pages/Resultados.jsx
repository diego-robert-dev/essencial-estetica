import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { useCasosClinicos } from '../hooks/useCasosClinicos'

export default function Resultados() {
  const { casos, loading } = useCasosClinicos()
  
  // Filtrar solo los casos activos para la vista pública
  const casosActivos = casos.filter(caso => caso.activo)

  return (
    <div className="page-layout">
      <SEO
        title="Antes y Después"
        description="Resultados reales y personalizados. Cada tratamiento es personalizado según las necesidades de cada paciente."
        canonical="/resultados"
      />
      <Navbar />
      <main>
        <section className="resultados-header">
          <div className="container">
            <span className="resultados-header__label">ANTES Y DESPUÉS</span>
            <h1 className="resultados-header__title">Resultados reales y personalizados.</h1>
            <p className="resultados-header__subtitle">
              <em>Cada tratamiento es personalizado según las necesidades de cada paciente.</em>
            </p>
          </div>
        </section>

        <section className="resultados-main container">
          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>Cargando trabajos...</p>
          ) : casosActivos.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>Próximamente compartiremos más experiencias Essencial.</p>
          ) : (
            <div className="resultados-grid">
              {casosActivos.map((resultado) => (
                <article key={resultado.id} className="resultado-card">
                  <div className="resultado-card__images">
                    <div className="resultado-card__image-wrapper">
                      <span className="resultado-card__label">Antes</span>
                      <img 
                        src={resultado.url_antes} 
                        alt={`Antes de ${resultado.titulo}`} 
                        className="resultado-card__image"
                        loading="lazy"
                      />
                    </div>
                    <div className="resultado-card__image-wrapper">
                      <span className="resultado-card__label">Después</span>
                      <img 
                        src={resultado.url_despues} 
                        alt={`Después de ${resultado.titulo}`} 
                        className="resultado-card__image"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="resultado-card__content">
                    <h3 className="resultado-card__title">{resultado.titulo}</h3>
                    <p className="resultado-card__description">{resultado.descripcion}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
