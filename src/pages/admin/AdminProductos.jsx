import AdminSidebar from '../../components/layout/AdminSidebar'
import ProductManager from '../../components/admin/ProductManager'
import CategoryManager from '../../components/admin/CategoryManager'
import { useCategorias } from '../../hooks/useCategorias'

export default function AdminProductos() {
  const { categorias, loading: loadingCats, setCategorias } = useCategorias()

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <h1 className="admin-header__title">Catálogo de Productos</h1>
            <p className="admin-header__sub">Gestiona el inventario y los productos destacados</p>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-bottom">
            <div className="admin-section" style={{ flex: 1 }}>
              <ProductManager categorias={categorias} loadingCats={loadingCats} />
            </div>
            <div className="admin-section admin-section--aside">
              <CategoryManager categorias={categorias} setCategorias={setCategorias} />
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
