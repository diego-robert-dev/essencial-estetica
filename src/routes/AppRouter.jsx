import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import AdminRoute from './AdminRoute'
import ScrollToTop from '../components/ScrollToTop'

import Home from '../pages/Home'
import Agendar from '../pages/Agendar'
import Productos from '../pages/Productos'
import Nosotros from '../pages/Nosotros'
import Perfil from '../pages/Perfil'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Resultados from '../pages/Resultados'
import Servicios from '../pages/Servicios'
import CategoriaServicios from '../pages/CategoriaServicios'
import NotFound from '../pages/NotFound'

import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminReservas from '../pages/admin/AdminReservas'
import AdminClientes from '../pages/admin/AdminClientes'
import AdminProductos from '../pages/admin/AdminProductos'
import AdminServicios from '../pages/admin/AdminServicios'
import AdminResultados from '../pages/admin/AdminResultados'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/resultados" element={<Resultados />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/categoria/:id" element={<CategoriaServicios />} />

        {/* Auth required */}
        <Route path="/agendar" element={<Agendar />} />
        <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />

        {/* Admin required */}
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/reservas" element={<AdminRoute><AdminReservas /></AdminRoute>} />
        <Route path="/admin/clientes" element={<AdminRoute><AdminClientes /></AdminRoute>} />
        <Route path="/admin/productos" element={<AdminRoute><AdminProductos /></AdminRoute>} />
        <Route path="/admin/servicios" element={<AdminRoute><AdminServicios /></AdminRoute>} />
        <Route path="/admin/resultados" element={<AdminRoute><AdminResultados /></AdminRoute>} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
