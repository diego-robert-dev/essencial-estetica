import AdminSidebar from '../../components/layout/AdminSidebar'
import CasosManager from '../../components/admin/CasosManager'

export default function AdminResultados() {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <h1 className="admin-header__title">Casos Reales</h1>
            <p className="admin-header__sub">Gestiona las imágenes de antes y después de los tratamientos</p>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-section">
            <CasosManager />
          </div>
        </div>

        <footer className="admin-footer">
          <p>© 2026 Essencial Estética. Todos los derechos reservados.</p>
        </footer>
      </div>
    </div>
  )
}
