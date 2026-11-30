import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useCasosClinicos } from '../../hooks/useCasosClinicos'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import CasosFormModal from './CasosFormModal'

export default function CasosManager() {
  const { casos, loading, setCasos } = useCasosClinicos()
  const [modalOpen, setModalOpen] = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [saving, setSaving] = useState(false)

  async function handleSave(casoData, fileAntes, fileDespues) {
    setSaving(true)
    
    try {
      let url_antes = casoData.url_antes ?? null
      let url_despues = casoData.url_despues ?? null

      // Subir imagen ANTES si existe un nuevo archivo
      if (fileAntes) {
        const ext = fileAntes.name.split('.').pop()
        const filePath = `antes_${Date.now()}.${ext}`
        const { error: uploadError } = await supabase.storage
          .from('trabajos') // El usuario nombró el bucket 'trabajos'
          .upload(filePath, fileAntes, { upsert: true })
        
        if (uploadError) throw new Error(`Error al subir imagen ANTES: ${uploadError.message}`)
        
        const { data: { publicUrl } } = supabase.storage.from('trabajos').getPublicUrl(filePath)
        url_antes = publicUrl
      }

      // Subir imagen DESPUÉS si existe un nuevo archivo
      if (fileDespues) {
        const ext = fileDespues.name.split('.').pop()
        const filePath = `despues_${Date.now()}.${ext}`
        const { error: uploadError } = await supabase.storage
          .from('trabajos')
          .upload(filePath, fileDespues, { upsert: true })
        
        if (uploadError) throw new Error(`Error al subir imagen DESPUÉS: ${uploadError.message}`)
        
        const { data: { publicUrl } } = supabase.storage.from('trabajos').getPublicUrl(filePath)
        url_despues = publicUrl
      }

      const payload = { ...casoData, url_antes, url_despues }

      if (editTarget) {
        // Actualizar
        const { data, error } = await supabase
          .from('casos_clinicos')
          .update(payload)
          .eq('id', editTarget.id)
          .select()
          .single()
          
        if (error) throw error
        if (data) setCasos((prev) => prev.map((c) => c.id === editTarget.id ? data : c))
      } else {
        // Insertar nuevo
        const { data, error } = await supabase
          .from('casos_clinicos')
          .insert([{ ...payload, activo: true }])
          .select()
          .single()
          
        if (error) throw error
        if (data) setCasos((prev) => [data, ...prev])
      }
      
      setModalOpen(false)
      setEditTarget(null)
    } catch (err) {
      console.error("Error al guardar el caso clínico:", err)
      alert("Ocurrió un error al guardar: " + (err.message || "Revisa la consola para más detalles."))
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleActivo(caso) {
    const { data, error } = await supabase
      .from('casos_clinicos')
      .update({ activo: !caso.activo })
      .eq('id', caso.id)
      .select()
      .single()
      
    if (!error && data) {
      setCasos((prev) => prev.map((x) => x.id === caso.id ? data : x))
    }
  }

  function handleDelete(caso) {
    setDeleteTarget(caso)
  }

  async function confirmDelete() {
    if (!deleteTarget) return

    try {
      const { error } = await supabase
        .from('casos_clinicos')
        .delete()
        .eq('id', deleteTarget.id)

      if (error) throw error

      setCasos((prev) => prev.filter((c) => c.id !== deleteTarget.id))
      setDeleteTarget(null)
    } catch (err) {
      console.error("Error al eliminar el caso clínico:", err)
      alert("Ocurrió un error al eliminar: " + err.message)
    }
  }

  function handleEdit(caso) {
    setEditTarget(caso)
    setModalOpen(true)
  }

  if (loading) return <p style={{ color: 'var(--color-text-muted)' }}>Cargando casos clínicos…</p>

  return (
    <div className="product-manager">
      <div className="product-manager__header">
        <span className="product-manager__count">
          {casos.filter((c) => c.activo).length} casos activos
        </span>
        <Button variant="primary" size="sm" onClick={() => { setEditTarget(null); setModalOpen(true) }}>
          + Agregar Caso
        </Button>
      </div>

      <div className="product-manager__list">
        {casos.length === 0 && (
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
            No hay casos clínicos publicados aún.
          </p>
        )}
        {casos.map((caso) => (
          <div key={caso.id} className={`product-manager__item ${!caso.activo ? 'product-manager__item--inactive' : ''}`}>
            {caso.url_despues
              ? <img src={caso.url_despues} alt={caso.titulo} className="product-manager__img" />
              : <div className="product-manager__img product-manager__img--placeholder" aria-hidden="true" />
            }
            <div className="product-manager__info">
              <p className="product-manager__name">{caso.titulo}</p>
              <p className="product-manager__cat">{caso.descripcion.substring(0, 50)}...</p>
            </div>
            <div className="product-manager__actions">
              <button className="product-manager__action-btn" onClick={() => handleEdit(caso)}>Editar</button>
              <button
                className="product-manager__action-btn product-manager__action-btn--muted"
                onClick={() => handleToggleActivo(caso)}
              >
                {caso.activo ? 'Ocultar' : 'Mostrar'}
              </button>
              <button 
                className="product-manager__action-btn" 
                style={{ color: '#ef4444' }} 
                onClick={() => handleDelete(caso)}
              >
                Borrar
              </button>
            </div>
          </div>
        ))}
      </div>

      <CasosFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditTarget(null) }}
        onSave={handleSave}
        caso={editTarget}
        saving={saving}
      />

      <Modal 
        open={!!deleteTarget} 
        onClose={() => setDeleteTarget(null)} 
        title="Eliminar caso clínico"
      >
        <p style={{ marginBottom: 'var(--space-4)', color: 'var(--color-secondary)' }}>
          ¿Estás seguro de que quieres eliminar el caso <strong>"{deleteTarget?.titulo}"</strong>? Esta acción no se puede deshacer.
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
