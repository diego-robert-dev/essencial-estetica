import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'

const valores = [
  { titulo: 'Actualización profesional', desc: 'La capacitación constante es parte de nuestro compromiso con cada paciente.' },
  { titulo: 'Tecnología avanzada', desc: 'Aparatología y productos profesionales adaptados a las necesidades de tu piel.' },
  { titulo: 'Experiencia personalizada', desc: 'Un espacio pensado para brindarte bienestar, confianza y cuidado consciente.' },
]

const equipo = [
  { nombre: 'Valentina Restrepo', rol: 'Cosmetóloga & Técnico en Enfermería Nivel Superior' },
]

export default function Nosotros() {
  return (
    <div className="page-layout">
      <SEO
        title="Nosotros"
        description="Conoce el equipo de Essencial Estética: especialistas en tratamientos faciales orgánicos y bienestar integral en Santiago."
        canonical="/nosotros"
      />
      <Navbar />
      <main>
        <section className="nosotros-hero">
          <div className="container nosotros-hero__inner">
            <div className="nosotros-hero__img-wrap">
              <img
                src="/tratamiento-kinegun.jpg"
                alt="Tratamiento facial con Kinegun en Essencial Estética"
                className="nosotros-hero__img"
                loading="lazy"
              />
            </div>
            <div className="nosotros-hero__text">
              <span className="nosotros-hero__tag">NUESTRA ESENCIA</span>
              <h1 className="nosotros-hero__title">
                Belleza, bienestar y cuidado integral.
              </h1>
              <p>
                En Essencial creemos que cada persona merece una atención única.
              </p>
              <p>
                Combinamos tecnología avanzada, protocolos profesionales y una experiencia enfocada en el bienestar, el cuidado de la piel y la armonía integral, adaptándonos a las necesidades de cada paciente.
              </p>
              <p>
                Nuestro compromiso es brindar tratamientos seguros, diseñados para realzar tu belleza de manera natural, consciente y profesional.
              </p>
              <div className="nosotros-hero__divider" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="nosotros-valores">
          <div className="container">
            <div className="nosotros-valores__grid">
              {valores.map((v) => (
                <div key={v.titulo} className="nosotros-valores__item">
                  <h3 className="nosotros-valores__titulo">{v.titulo}</h3>
                  <p className="nosotros-valores__desc">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="nosotros-equipo">
          <div className="container">
            <span className="nosotros-equipo__label">NUESTRO EQUIPO</span>
            <h2 className="nosotros-equipo__title">Especialistas detrás de cada tratamiento</h2>
            <div className="nosotros-equipo__grid">
              {equipo.map((e) => (
                <div key={e.nombre} className="nosotros-equipo__card">
                  <div className="nosotros-equipo__avatar" aria-hidden="true">
                    {e.nombre.charAt(0)}
                  </div>
                  <h3 className="nosotros-equipo__nombre">{e.nombre}</h3>
                  {e.rol && <p className="nosotros-equipo__rol">{e.rol}</p>}
                  {e.especialidad && <p className="nosotros-equipo__esp">{e.especialidad}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
