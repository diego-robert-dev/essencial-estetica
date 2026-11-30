import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useProducts } from '../../hooks/useProducts'
import { formatCLP } from '../../utils/formatCLP'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import ProductFormModal from './ProductFormModal'

export default function ProductManager({ categorias = [], loadingCats = false }) {
  const { productos, loading, setProductos } = useProducts({ soloActivos: false })
  const [modalOpen, setModalOpen]   = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [saving, setSaving]         = useState(false)

  async function handleSave(producto, imagenFile) {
    setSaving(true)

    let url_imagen = producto.url_imagen ?? null

    if (imagenFile) {
      const ext      = imagenFile.name.split('.').pop()
      const filePath = `${Date.now()}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('productos')
        .upload(filePath, imagenFile, { upsert: true })
      if (uploadError) {
        console.error("Upload error:", uploadError)
        alert("Error al subir la imagen: " + uploadError.message)
        setSaving(false)
        return
      }
      const { data: { publicUrl } } = supabase.storage.from('productos').getPublicUrl(filePath)
      url_imagen = publicUrl
    }

    const payload = { ...producto, url_imagen }
    delete payload.id
    delete payload.created_at
    delete payload.updated_at

    if (editTarget) {
      const { data, error } = await supabase
        .from('productos')
        .update(payload)
        .eq('id', editTarget.id)
        .select('*, categoria:categorias(id, nombre)')
        .single()
      if (error) {
        console.error("Update error:", error)
        alert("Error al actualizar: " + error.message)
      } else if (data) {
        setProductos((prev) => prev.map((p) => p.id === editTarget.id ? data : p))
      }
    } else {
      const { data, error } = await supabase
        .from('productos')
        .insert([{ ...payload, activo: true }])
        .select('*, categoria:categorias(id, nombre)')
        .single()
      if (error) {
        console.error("Insert error:", error)
        alert("Error al crear: " + error.message)
      } else if (data) {
        setProductos((prev) => [data, ...prev])
      }
    }
    setSaving(false)
    setModalOpen(false)
    setEditTarget(null)
  }

  async function handleToggleActivo(p) {
    const { data, error } = await supabase
      .from('productos')
      .update({ activo: !p.activo })
      .eq('id', p.id)
      .select()
      .single()
    if (!error && data) {
      setProductos((prev) => prev.map((x) => x.id === p.id ? data : x))
    }
  }

  function handleEdit(producto) {
    setEditTarget(producto)
    setModalOpen(true)
  }

  function handleDelete(producto) {
    setDeleteTarget(producto)
  }

  async function confirmDelete() {
    if (!deleteTarget) return

    try {
      const { error } = await supabase
        .from('productos')
        .delete()
        .eq('id', deleteTarget.id)

      if (error) throw error

      setProductos((prev) => prev.filter((p) => p.id !== deleteTarget.id))
      setDeleteTarget(null)
    } catch (err) {
      console.error("Error al eliminar el producto:", err)
      alert("Ocurrió un error al eliminar. " + err.message)
    }
  }

  if (loading) return <p style={{ color: 'var(--color-text-muted)' }}>Cargando productos…</p>

  return (
    <div className="product-manager">
      <div className="product-manager__header">
        <span className="product-manager__count">
          {productos.filter((p) => p.activo).length} productos activos
        </span>
        <Button variant="primary" size="sm" onClick={() => { setEditTarget(null); setModalOpen(true) }}>
          + Agregar Producto
        </Button>
      </div>

      <div className="product-manager__list">
        {productos.map((p) => (
          <div key={p.id} className={`product-manager__item ${!p.activo ? 'product-manager__item--inactive' : ''}`}>
            {p.url_imagen
              ? <img src={p.url_imagen} alt={p.nombre} className="product-manager__img" />
              : <div className="product-manager__img product-manager__img--placeholder" aria-hidden="true" />
            }
            <div className="product-manager__info">
              <p className="product-manager__name">{p.nombre}</p>
              <p className="product-manager__cat">{p.categoria?.nombre ?? '—'}</p>
            </div>
            <p className="product-manager__price">{formatCLP(p.precio)}</p>
            <p className={`product-manager__stock ${(p.stock ?? 0) <= 5 ? 'product-manager__stock--low' : ''}`}>
              Stock: {p.stock ?? 0}
            </p>
            <div className="product-manager__actions">
              <button className="product-manager__action-btn" onClick={() => handleEdit(p)}>Editar</button>
              <button
                className="product-manager__action-btn product-manager__action-btn--muted"
                onClick={() => handleToggleActivo(p)}
              >
                {p.activo ? 'Desactivar' : 'Activar'}
              </button>
              <button 
                className="product-manager__action-btn" 
                style={{ color: '#ef4444' }} 
                onClick={() => handleDelete(p)}
              >
                Borrar
              </button>
            </div>
          </div>
        ))}
      </div>

      <ProductFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditTarget(null) }}
        onSave={handleSave}
        producto={editTarget}
        saving={saving}
        categorias={categorias}
        loadingCats={loadingCats}
      />

      <Modal 
        open={!!deleteTarget} 
        onClose={() => setDeleteTarget(null)} 
        title="Eliminar producto"
      >
        <p style={{ marginBottom: 'var(--space-4)', color: 'var(--color-secondary)' }}>
          ¿Estás seguro de que quieres eliminar el producto <strong>"{deleteTarget?.nombre}"</strong>? Esta acción no se puede deshacer.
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
