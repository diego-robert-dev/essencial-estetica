import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useServicios } from '../../hooks/useServicios'
import { formatCLP } from '../../utils/formatCLP'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import ServiceFormModal from './ServiceFormModal'

export default function ServiceManager({ categorias = [], loadingCats = false }) {
  const { servicios, loading, setServicios } = useServicios({ soloActivos: false })
  const [modalOpen,  setModalOpen]  = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [saving,     setSaving]     = useState(false)

  async function handleSave(servicio, imagenFile) {
    setSaving(true)

    let url_imagen = servicio.url_imagen ?? null

    if (imagenFile) {
      const ext      = imagenFile.name.split('.').pop()
      const filePath = `${Date.now()}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('servicios')
        .upload(filePath, imagenFile, { upsert: true })
      if (!uploadError) {
        const { data: { publicUrl } } = supabase.storage.from('servicios').getPublicUrl(filePath)
        url_imagen = publicUrl
      } else {
        console.error("Error subiendo imagen:", uploadError)
        alert("Hubo un problema al subir la imagen al bucket 'servicios': " + uploadError.message)
      }
    }

    const payload = { ...servicio, url_imagen }

    if (editTarget) {
      const { data, error } = await supabase
        .from('servicios')
        .update(payload)
        .eq('id', editTarget.id)
        .select()
        .single()
      if (!error && data) {
        setServicios((prev) => prev.map((s) => s.id === editTarget.id ? data : s))
      } else if (error) {
        console.error("Error actualizando servicio:", error)
        alert("Error al guardar en la base de datos: " + error.message)
      }
    } else {
      const { data, error } = await supabase
        .from('servicios')
        .insert([{ ...payload, activo: true }])
        .select()
        .single()
      if (!error && data) {
        setServicios((prev) => [data, ...prev])
      } else if (error) {
        console.error("Error insertando servicio:", error)
        alert("Error al crear en la base de datos: " + error.message)
      }
    }
    setSaving(false)
    setModalOpen(false)
    setEditTarget(null)
  }

  async function handleToggleActivo(s) {
    const { data, error } = await supabase
      .from('servicios')
      .update({ activo: !s.activo })
      .eq('id', s.id)
      .select()
      .single()
    if (!error && data) setServicios((prev) => prev.map((x) => x.id === s.id ? data : x))
  }

  function handleEdit(servicio) {
    setEditTarget(servicio)
    setModalOpen(true)
  }

  function handleDelete(servicio) {
    setDeleteTarget(servicio)
  }

  async function confirmDelete() {
    if (!deleteTarget) return

    try {
      const { error } = await supabase
        .from('servicios')
        .delete()
        .eq('id', deleteTarget.id)

      if (error) throw error

      setServicios((prev) => prev.filter((s) => s.id !== deleteTarget.id))
      setDeleteTarget(null)
    } catch (err) {
      console.error("Error al eliminar el servicio:", err)
      alert("Ocurrió un error al eliminar. Es posible que haya reservas asociadas a este servicio. " + err.message)
    }
  }

  if (loading || loadingCats) return <p style={{ color: 'var(--color-text-muted)' }}>Cargando servicios y categorías…</p>

  function getCategoriaNombre(catId) {
    if (!catId) return 'Sin categoría'
    const cat = categorias.find((c) => c.id === catId)
    return cat ? cat.nombre : 'Categoría no encontrada'
  }

  return (
    <div className="product-manager">
      <div className="product-manager__header">
        <span className="product-manager__count">
          {servicios.filter((s) => s.activo).length} servicios activos
        </span>
        <Button variant="primary" size="sm" onClick={() => { setEditTarget(null); setModalOpen(true) }}>
          + Agregar Servicio
        </Button>
      </div>

      <div className="product-manager__list">
        {servicios.length === 0 && (
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
            No hay servicios creados aún.
          </p>
        )}
        {servicios.map((s) => (
          <div key={s.id} className={`product-manager__item ${!s.activo ? 'product-manager__item--inactive' : ''}`}>
            {s.url_imagen
              ? <img src={s.url_imagen} alt={s.nombre} className="product-manager__img" />
              : <div className="product-manager__img product-manager__img--placeholder" aria-hidden="true" />
            }
            <div className="product-manager__info">
              <p className="product-manager__name">{s.nombre}</p>
              <p className="product-manager__cat">
                {s.duracion_min} min {s.categoria_id && `· ${getCategoriaNombre(s.categoria_id)}`}
              </p>
            </div>
            <p className="product-manager__price">{formatCLP(s.precio)}</p>
            <div className="product-manager__actions">
              <button className="product-manager__action-btn" onClick={() => handleEdit(s)}>Editar</button>
              <button
                className="product-manager__action-btn product-manager__action-btn--muted"
                onClick={() => handleToggleActivo(s)}
              >
                {s.activo ? 'Desactivar' : 'Activar'}
              </button>
              <button 
                className="product-manager__action-btn" 
                style={{ color: '#ef4444' }} 
                onClick={() => handleDelete(s)}
              >
                Borrar
              </button>
            </div>
          </div>
        ))}
      </div>

      <ServiceFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditTarget(null) }}
        onSave={handleSave}
        servicio={editTarget}
        saving={saving}
        categorias={categorias}
      />

      <Modal 
        open={!!deleteTarget} 
        onClose={() => setDeleteTarget(null)} 
        title="Eliminar servicio"
      >
        <p style={{ marginBottom: 'var(--space-4)', color: 'var(--color-secondary)' }}>
          ¿Estás seguro de que quieres eliminar el servicio <strong>"{deleteTarget?.nombre}"</strong>? Esta acción no se puede deshacer.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancelar</Button>
          <Button style={{ backgroundColor: '#ef4444', color: 'white', borderColor: '#ef4444' }} onClick={confirmDelete}>
            Sí, eliminar
          </Button>
        </div>
      </Modal>
    </div>
  )
}
