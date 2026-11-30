import { useNavigate } from 'react-router-dom'
import { useProducts } from '../../hooks/useProducts'
import { formatCLP } from '../../utils/formatCLP'

const PRODUCT_IMGS = [
  'https://images.unsplash.com/photo-1532413992378-f169ac26fff0?w=600&q=80',
  'https://images.unsplash.com/photo-1778409762668-cf893875d611?w=600&q=80',
  'https://images.unsplash.com/photo-1743309026555-97f545a08490?w=600&q=80',
  'https://images.unsplash.com/photo-1761864293818-603c23655cee?w=600&q=80',
]

export default function FeaturedProducts() {
  const navigate = useNavigate()
  const { productos } = useProducts()
  const destacados = productos.filter((p) => p.destacado).slice(0, 3)

  if (destacados.length === 0) return null

  return (
    <section className="featured" aria-labelledby="featured-heading">
      <div className="container">
        <div className="featured__header">
          <div>
            <span className="featured__label">LÍNEA ORGÁNICA</span>
            <h2 id="featured-heading" className="featured__title">Productos Destacados</h2>
          </div>
          <button className="featured__view-all" onClick={() => navigate('/productos')}>
            VER TODA LA TIENDA →
          </button>
        </div>
        <div className="featured__grid">
          {destacados.map((p, i) => (
            <article key={p.id} className="featured__card">
              <div className="featured__card-img-wrap">
                <img
                  src={p.url_imagen || PRODUCT_IMGS[parseInt(String(p.id).replace(/\D/g, '') || '0', 10) % PRODUCT_IMGS.length]}
                  alt={p.nombre}
                  className="featured__card-img"
                  loading="lazy"
                />
              </div>
              <div className="featured__card-body">
                <h3 className="featured__card-name">{p.nombre}</h3>
                <p className="featured__card-subtitle">{p.subtitulo}</p>
                <p className="featured__card-price">{formatCLP(p.precio)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
