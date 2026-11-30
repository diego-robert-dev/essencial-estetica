import { useState } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ProductGrid from '../components/products/ProductGrid'
import CategoryFilter from '../components/products/CategoryFilter'
import { useProducts } from '../hooks/useProducts'
import { useCategorias } from '../hooks/useCategorias'
import SEO from '../components/seo/SEO'

export default function Productos() {
  const [categoria, setCategoria] = useState('todos')
  const { productos, loading } = useProducts()
  const { categorias } = useCategorias()

  const filtrados = categoria === 'todos'
    ? productos
    : productos.filter((p) => p.id_categoria === categoria)

  return (
    <div className="page-layout">
      <SEO
        title="Tienda Essencial"
        description="Productos seleccionados para complementar tu rutina de cuidado y bienestar."
        canonical="/productos"
      />
      <Navbar />
      <main>
        <section className="productos-header">
          <div className="container">
            <h1 className="productos-header__title">TIENDA ESSENCIAL</h1>
            <p className="productos-header__subtitle">
              <em>Productos seleccionados para complementar tu rutina de cuidado y bienestar.</em>
            </p>
          </div>
        </section>

        <section className="productos-main container">
          <CategoryFilter categorias={categorias} selected={categoria} onChange={setCategoria} />
          {loading ? (
            <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '3rem 0' }}>
              Cargando productos…
            </p>
          ) : (
            <ProductGrid productos={filtrados} />
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
