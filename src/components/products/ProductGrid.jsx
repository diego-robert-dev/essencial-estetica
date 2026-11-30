import ProductCard from './ProductCard'

export default function ProductGrid({ productos }) {
  if (productos.length === 0) {
    return <p className="product-grid__empty">No hay productos en esta categoría.</p>
  }

  return (
    <div className="product-grid">
      {productos.map((p) => (
        <ProductCard key={p.id} producto={p} />
      ))}
    </div>
  )
}
