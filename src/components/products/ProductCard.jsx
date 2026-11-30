import Badge from '../ui/Badge'
import { formatCLP } from '../../utils/formatCLP'

const PRODUCT_IMGS = [
  'https://images.unsplash.com/photo-1532413992378-f169ac26fff0?w=600&q=80',
  'https://images.unsplash.com/photo-1778409762668-cf893875d611?w=600&q=80',
  'https://images.unsplash.com/photo-1743309026555-97f545a08490?w=600&q=80',
  'https://images.unsplash.com/photo-1761864293818-603c23655cee?w=600&q=80',
]

function getImg(id) {
  const n = parseInt(String(id).replace(/\D/g, ''), 10) || 0
  return PRODUCT_IMGS[n % PRODUCT_IMGS.length]
}

export default function ProductCard({ producto }) {
  return (
    <article className="product-card">
      <div className="product-card__img-wrap">
        <img
          src={producto.url_imagen || getImg(producto.id)}
          alt={producto.nombre}
          className="product-card__img"
          loading="lazy"
        />
        {producto.destacado && (
          <Badge estado="best-seller">BEST SELLER</Badge>
        )}
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{producto.nombre}</h3>
        <p className="product-card__subtitle">{producto.subtitulo}</p>
        <p className="product-card__desc">{producto.descripcion}</p>
        <p className="product-card__price">{formatCLP(producto.precio)}</p>
      </div>
    </article>
  )
}
