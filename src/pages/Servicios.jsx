import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { formatCLP } from '../utils/formatCLP'

export default function Servicios() {
  const navigate = useNavigate()
  
  const [categorias, setCategorias] = useState([])
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      // 1. Cargar categorías
      const { data: catData } = await supabase
        .from('categorias_servicios')
        .select('*')
        .order('nombre', { ascending: true })

      if (catData) setCategorias(catData)

      // 2. Cargar todos los servicios activos
      const { data: servData } = await supabase
        .from('servicios')
        .select('*')
        .eq('activo', true)
        .order('nombre', { ascending: true })

      if (servData) setServicios(servData)

      setLoading(false)
    }

    loadData()
  }, [])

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

  // Agrupar servicios por categoría
  const serviciosPorCategoria = categorias.map(cat => ({
    ...cat,
    servicios: servicios.filter(s => s.categoria_id === cat.id)
  })).filter(cat => cat.servicios.length > 0)

  return (
    <div className="page-layout">
      <SEO
        title="Nuestros Servicios | Essencial Estética"
        description="Explora todos los tratamientos y servicios de estética que ofrecemos."
      />
      <Navbar />
      
      <main>
        <section className="category-hero" style={{ 
          backgroundColor: 'var(--color-bg-alt)', 
          padding: '4rem 1rem',
          textAlign: 'center'
        }}>
          <div className="container">
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
              Nuestros Servicios
            </h1>
            <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              Conoce todos los tratamientos especializados que hemos diseñado para realzar tu belleza y bienestar.
            </p>
          </div>
        </section>

        <section className="container" style={{ padding: '4rem 1rem' }}>
          {serviciosPorCategoria.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                Pronto agregaremos tratamientos.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
              {serviciosPorCategoria.map(cat => (
                <div key={cat.id}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem', 
                    marginBottom: '2rem',
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    paddingBottom: '1rem'
                  }}>
                    {cat.url_imagen && (
                      <img 
                        src={cat.url_imagen} 
                        alt={cat.nombre} 
                        style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                    )}
                    <h2 style={{ fontSize: '1.75rem', color: 'var(--color-secondary)' }}>{cat.nombre}</h2>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                  }}>
                    {cat.servicios.map(s => (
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
                              height: '250px', 
                              objectFit: 'cover',
                              borderBottom: '1px solid rgba(0,0,0,0.05)'
                            }} 
                          />
                        ) : (
                          <div style={{ 
                            width: '100%', 
                            height: '200px', 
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
                            <p style={{ color: 'var(--color-secondary)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                              {s.descripcion}
                            </p>
                          )}
                          
                          <button 
                            disabled
                            style={{ 
                              backgroundColor: 'var(--color-primary)', 
                              color: 'white', 
                              border: 'none', 
                              padding: '0.75rem 1rem', 
                              borderRadius: '4px',
                              cursor: 'not-allowed',
                              opacity: 0.5,
                              fontWeight: '600',
                              marginTop: 'auto',
                              width: '100%'
                            }}
                          >
                            Reservar
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
