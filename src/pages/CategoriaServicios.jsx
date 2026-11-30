import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { formatCLP } from '../utils/formatCLP'

export default function CategoriaServicios() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [categoria, setCategoria] = useState(null)
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      // 1. Cargar datos de la categoría
      const { data: catData, error: catError } = await supabase
        .from('categorias_servicios')
        .select('*')
        .eq('id', id)
        .single()

      if (!catError && catData) {
        setCategoria(catData)
      } else {
        // Podríamos redirigir a 404 si no existe
        setLoading(false)
        return
      }

      // 2. Cargar servicios de esta categoría
      const { data: servData } = await supabase
        .from('servicios')
        .select('*')
        .eq('categoria_id', id)
        .eq('activo', true)
        .order('nombre', { ascending: true })

      if (servData) {
        setServicios(servData)
      }

      setLoading(false)
    }

    loadData()
  }, [id])

  if (loading) {
    return (
      <div className="page-layout">
        <Navbar />
        <main className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
          <p>Cargando servicios...</p>
        </main>
        <Footer />
      </div>
    )
  }

  if (!categoria) {
    return (
      <div className="page-layout">
        <Navbar />
        <main className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
          <h2>Categoría no encontrada</h2>
          <button onClick={() => navigate('/')} style={{ marginTop: '1rem', padding: '0.5rem 1rem', cursor: 'pointer' }}>
            Volver al inicio
          </button>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="page-layout">
      <SEO
        title={`${categoria.nombre} | Essencial Estética`}
        description={categoria.descripcion || `Explora nuestros servicios de ${categoria.nombre}`}
      />
      <Navbar />
      
      <main>
        {/* Encabezado de la categoría */}
        <section className="category-hero" style={{ 
          backgroundColor: 'var(--color-bg-alt)', 
          padding: '4rem 1rem',
          textAlign: 'center'
        }}>
          <div className="container">
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
              {categoria.nombre}
            </h1>
            {categoria.descripcion && (
              <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                {categoria.descripcion}
              </p>
            )}
          </div>
        </section>

        {/* Lista de Servicios */}
        <section className="container" style={{ padding: '4rem 1rem' }}>
          {servicios.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                Pronto agregaremos tratamientos a esta categoría.
              </p>
              <button 
                onClick={() => navigate('/')}
                style={{ 
                  backgroundColor: 'var(--color-primary)', 
                  color: 'white', 
                  border: 'none', 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '4px',
                  cursor: 'pointer' 
                }}
              >
                Ver otras opciones
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '2rem'
            }}>
              {servicios.map(s => (
                <article key={s.id} style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.06)',
                  border: '1px solid rgba(0,0,0,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)'
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.06)'
                }}>
                  {s.url_imagen ? (
                    <img 
                      src={s.url_imagen} 
                      alt={s.nombre} 
                      style={{ 
                        width: '100%', 
                        height: '300px', 
                        objectFit: 'cover',
                        borderBottom: '1px solid rgba(0,0,0,0.05)'
                      }} 
                    />
                  ) : (
                    <div style={{ 
                      width: '100%', 
                      height: '220px', 
                      backgroundColor: '#f8f4f0', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      borderBottom: '1px solid rgba(0,0,0,0.03)'
                    }}>
                      <span style={{ color: 'var(--color-primary)', opacity: 0.5, fontSize: '2rem' }}>✨</span>
                    </div>
                  )}
                  
                  <div style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--color-primary)' }}>
                      {s.nombre}
                    </h3>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        {s.duracion_min} min
                      </span>
                      <span style={{ fontWeight: '600', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><path d="M12 12h.01"></path><path d="M17 12h.01"></path><path d="M7 12h.01"></path></svg>
                        {formatCLP(s.precio)}
                      </span>
                    </div>
                    {s.descripcion && (
                      <p style={{ color: 'var(--color-secondary)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '0', flex: 1 }}>
                        {s.descripcion}
                      </p>
                    )}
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
