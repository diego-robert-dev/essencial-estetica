import { useNavigate } from 'react-router-dom'
import { useCategoriasServicios } from '../../hooks/useCategoriasServicios'

export default function ServicesSection() {
  const navigate = useNavigate()
  const { categorias, loading } = useCategoriasServicios()

  if (loading || !categorias.length) return null

  return (
    <section className="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="services__header">
          <h2 id="services-heading" className="services__title">Nuestros Servicios</h2>
        </div>
        <div className="services__grid">
          {categorias.map((c) => (
            <article key={c.id} className="services__card">
              <div className="services__card-img-wrap">
                {c.url_imagen
                  ? <img src={c.url_imagen} alt={c.nombre} className="services__card-img" loading="lazy" />
                  : <div className="services__card-img-placeholder" aria-hidden="true" />
                }
              </div>
              <h3 className="services__card-title">{c.nombre}</h3>
              <p className="services__card-desc">{c.descripcion}</p>
              <button className="services__card-link" onClick={() => navigate(`/categoria/${c.id}`)}>
                DESCUBRIR MÁS
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
