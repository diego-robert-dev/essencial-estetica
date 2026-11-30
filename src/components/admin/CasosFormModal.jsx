import { useState } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { UploadCloud } from 'lucide-react'

export default function CasosFormModal({ open, onClose, onSave, caso, saving }) {
  const isEdit = !!caso
  const [titulo, setTitulo] = useState(caso?.titulo || '')
  const [descripcion, setDescripcion] = useState(caso?.descripcion || '')
  
  const [imagenAntes, setImagenAntes] = useState(null)
  const [imagenAntesPreview, setImagenAntesPreview] = useState(caso?.url_antes || '')
  
  const [imagenDespues, setImagenDespues] = useState(null)
  const [imagenDespuesPreview, setImagenDespuesPreview] = useState(caso?.url_despues || '')

  function resetForm() {
    setTitulo(caso?.titulo || '')
    setDescripcion(caso?.descripcion || '')
    setImagenAntes(null)
    setImagenAntesPreview(caso?.url_antes || '')
    setImagenDespues(null)
    setImagenDespuesPreview(caso?.url_despues || '')
  }

  function handleImageChange(file, type) {
    if (!file) return

    const previewUrl = URL.createObjectURL(file)
    if (type === 'antes') {
      setImagenAntes(file)
      setImagenAntesPreview(previewUrl)
    } else {
      setImagenDespues(file)
      setImagenDespuesPreview(previewUrl)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!isEdit && (!imagenAntes || !imagenDespues)) {
      alert('Debes subir ambas imágenes (Antes y Después) para crear un nuevo caso.')
      return
    }
    
    onSave(
      { ...(isEdit ? caso : {}), titulo, descripcion },
      imagenAntes,
      imagenDespues
    )
  }

  return (
    <Modal open={open} onClose={() => { onClose(); resetForm() }} title={isEdit ? 'Editar Caso Clínico' : 'Nuevo Caso Clínico'}>
      <form onSubmit={handleSubmit} className="product-form">
        
        <Input 
          label="TÍTULO DEL TRATAMIENTO" 
          id="cf-titulo" 
          value={titulo} 
          onChange={(e) => setTitulo(e.target.value)} 
          required 
          placeholder="Ej. Limpieza Facial Profunda"
        />

        <div className="product-form__field">
          <label className="input-label" htmlFor="cf-desc">DESCRIPCIÓN</label>
          <textarea
            id="cf-desc"
            className="input-field product-form__textarea"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
            rows={3}
            placeholder="Descripción de los resultados logrados..."
          />
        </div>

        <div className="product-form__row" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {/* IMAGEN ANTES */}
          <div className="product-form__field">
            <label className="input-label">IMAGEN: ANTES</label>
            <label className="product-form__upload" htmlFor="cf-imagen-antes">
              <input
                id="cf-imagen-antes"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="product-form__upload-input"
                onChange={(e) => handleImageChange(e.target.files?.[0] ?? null, 'antes')}
              />
              {imagenAntesPreview ? (
                <div className="product-form__upload-preview">
                  <img src={imagenAntesPreview} alt="Preview Antes" />
                  <span>Cambiar imagen</span>
                </div>
              ) : (
                <div className="product-form__upload-placeholder">
                  <UploadCloud size={24} aria-hidden="true" />
                  <span>Subir imagen</span>
                  <span className="product-form__upload-hint">JPG, PNG, WEBP</span>
                </div>
              )}
            </label>
          </div>

          {/* IMAGEN DESPUÉS */}
          <div className="product-form__field">
            <label className="input-label">IMAGEN: DESPUÉS</label>
            <label className="product-form__upload" htmlFor="cf-imagen-despues">
              <input
                id="cf-imagen-despues"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="product-form__upload-input"
                onChange={(e) => handleImageChange(e.target.files?.[0] ?? null, 'despues')}
              />
              {imagenDespuesPreview ? (
                <div className="product-form__upload-preview">
                  <img src={imagenDespuesPreview} alt="Preview Después" />
                  <span>Cambiar imagen</span>
                </div>
              ) : (
                <div className="product-form__upload-placeholder">
                  <UploadCloud size={24} aria-hidden="true" />
                  <span>Subir imagen</span>
                  <span className="product-form__upload-hint">JPG, PNG, WEBP</span>
                </div>
              )}
            </label>
          </div>
        </div>

        <div className="product-form__actions">
          <Button type="button" variant="ghost" onClick={() => { onClose(); resetForm() }} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
