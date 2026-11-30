import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { Trash2, Edit2 } from 'lucide-react'
import Button from '../ui/Button'
import CategoryServiceFormModal from './CategoryServiceFormModal'
import Modal from '../ui/Modal'

export default function CategoryServiceManager({ categorias = [], setCategorias }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [saving, setSaving] = useState(false)

  async function handleSave(categoria, imagenFile) {
    setSaving(true)

    let url_imagen = categoria.url_imagen ?? null

    if (imagenFile) {
      const ext = imagenFile.name.split('.').pop()
      const filePath = `cat_${Date.now()}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('servicios') // Puedes usar un bucket 'categorias' si lo tienes, o reusar 'servicios'
        .upload(filePath, imagenFile, { upsert: true })
      
      if (!uploadError) {
        const { data: { publicUrl } } = supabase.storage.from('servicios').getPublicUrl(filePath)
        url_imagen = publicUrl
      } else {
        console.error("Error subiendo imagen:", uploadError)
        alert("Error al subir la imagen: " + uploadError.message)
        setSaving(false)
        return
      }
    }

    const payload = { ...categoria, url_imagen }

    if (editTarget) {
      const { id, ...updateData } = payload;
      const { data, error } = await supabase
        .from('categorias_servicios')
        .update(updateData)
        .eq('id', editTarget.id)
        .select()
      
      if (!error && data && data.length > 0) {
        const updatedCat = data[0]
        setCategorias((prev) => prev.map((c) => c.id === editTarget.id ? updatedCat : c).sort((a, b) => a.nombre.localeCompare(b.nombre)))
      } else if (error) {
        console.error("Error actualizando categoría:", error)
        alert("Error al guardar en la base de datos: " + error.message)
      } else {
        alert("No se pudo actualizar la categoría. Revisa tus permisos o si la categoría fue eliminada.")
      }
    } else {
      const { id, ...insertData } = payload;
      const { data, error } = await supabase
        .from('categorias_servicios')
        .insert([insertData])
        .select()
      
      if (!error && data && data.length > 0) {
        const newCat = data[0]
        setCategorias((prev) => [...prev, newCat].sort((a, b) => a.nombre.localeCompare(b.nombre)))
      } else if (error) {
        console.error("Error creando categoría:", error)
        alert("Error al guardar en la base de datos: " + error.message)
      }
    }

    setSaving(false)
    setModalOpen(false)
    setEditTarget(null)
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    const { error } = await supabase.from('categorias_servicios').delete().eq('id', deleteTarget.id)
    if (!error) setCategorias((prev) => prev.filter((c) => c.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  return (
    <div className="category-manager">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 className="category-manager__title" style={{ margin: 0 }}>Categorías</h3>
        <Button variant="outline" size="sm" onClick={() => { setEditTarget(null); setModalOpen(true) }}>
          + Agregar
        </Button>
      </div>

      {categorias.length === 0 ? (
        <p className="category-manager__empty">No hay categorías aún.</p>
      ) : (
        <ul className="category-manager__list">
          {categorias.map((c) => (
            <li key={c.id} className="category-manager__item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', borderBottom: '1px solid var(--color-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {c.url_imagen ? (
                  <img src={c.url_imagen} alt={c.nombre} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }} />
                ) : (
                  <div style={{ width: 40, height: 40, backgroundColor: 'var(--color-bg-muted)', borderRadius: 4 }} />
                )}
                <div>
                  <span style={{ fontWeight: '500' }}>{c.nombre}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  className="category-manager__delete-btn"
                  onClick={() => { setEditTarget(c); setModalOpen(true) }}
                  aria-label={`Editar ${c.nombre}`}
                  style={{ color: 'var(--color-text)' }}
                >
                  <Edit2 size={16} />
                </button>
                <button
                  className="category-manager__delete-btn"
                  onClick={() => setDeleteTarget(c)}
                  aria-label={`Eliminar ${c.nombre}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <CategoryServiceFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditTarget(null) }}
        onSave={handleSave}
        categoria={editTarget}
        saving={saving}
      />

      <Modal 
        open={!!deleteTarget} 
        onClose={() => setDeleteTarget(null)} 
        title="Eliminar categoría"
      >
        <p style={{ marginBottom: 'var(--space-4)', color: 'var(--color-secondary)' }}>
          ¿Estás seguro de que quieres eliminar la categoría <strong>"{deleteTarget?.nombre}"</strong>? Se eliminará solo si no tiene servicios asociados.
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
