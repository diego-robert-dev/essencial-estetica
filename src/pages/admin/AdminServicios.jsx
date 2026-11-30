import AdminSidebar from '../../components/layout/AdminSidebar'
import ServiceManager from '../../components/admin/ServiceManager'
import CategoryServiceManager from '../../components/admin/CategoryServiceManager'
import { useCategoriasServicios } from '../../hooks/useCategoriasServicios'

export default function AdminServicios() {
  const { categorias, loading: loadingCats, setCategorias } = useCategoriasServicios()

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <h1 className="admin-header__title">Servicios</h1>
            <p className="admin-header__sub">Gestiona el catálogo de tratamientos disponibles</p>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-bottom">
            <div className="admin-section" style={{ flex: 1 }}>
              <ServiceManager categorias={categorias} loadingCats={loadingCats} />
            </div>
            <div className="admin-section admin-section--aside">
              <CategoryServiceManager categorias={categorias} setCategorias={setCategorias} />
            </div>
          </div>
        </div>

        <footer className="admin-footer">
          <p>© 2026 Essencial Estética. Todos los derechos reservados.</p>
        </footer>
      </div>
    </div>
  )
}
