import { useState, useEffect } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { UploadCloud } from 'lucide-react'

const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp']
const TAMANO_MAX_MB = 5

const EMPTY = { nombre: '', descripcion: '', url_imagen: '' }

export default function CategoryServiceFormModal({ open, onClose, onSave, categoria, saving }) {
  const [form, setForm]             = useState(EMPTY)
  const [imagenFile, setImagenFile] = useState(null)
  const [preview, setPreview]       = useState(null)
  const [imagenError, setImagenError] = useState(null)

  useEffect(() => {
    setForm(categoria ? { ...EMPTY, ...categoria } : EMPTY)
    setImagenFile(null)
    setImagenError(null)
    setPreview(categoria?.url_imagen ?? null)
  }, [categoria, open])

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleImagenChange(file) {
    if (!file) return
    if (!TIPOS_PERMITIDOS.includes(file.type)) {
      setImagenError('Solo se permiten imágenes JPG, PNG o WEBP.')
      return
    }
    if (file.size > TAMANO_MAX_MB * 1024 * 1024) {
      setImagenError(`El archivo no puede superar ${TAMANO_MAX_MB} MB.`)
      return
    }
    setImagenError(null)
    setImagenFile(file)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target.result)
    reader.readAsDataURL(file)
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSave({ ...form }, imagenFile)
  }

  return (
    <Modal open={open} onClose={onClose} title={categoria ? 'Editar Categoría' : 'Agregar Categoría'}>
      <form className="product-form" onSubmit={handleSubmit}>
        <Input
          label="Nombre de la categoría"
          id="csf-nombre"
          value={form.nombre}
          onChange={(e) => handleChange('nombre', e.target.value)}
          required
        />
        
        <div className="product-form__field">
          <label className="input-label" htmlFor="csf-desc">DESCRIPCIÓN</label>
          <textarea
            id="csf-desc"
            className="input-field product-form__textarea"
            value={form.descripcion}
            onChange={(e) => handleChange('descripcion', e.target.value)}
            rows={3}
            placeholder="Breve descripción de los tratamientos en esta categoría…"
          />
        </div>

        <div className="product-form__field">
          <label className="input-label">IMAGEN DE LA CATEGORÍA</label>
          <label className="product-form__upload" htmlFor="csf-imagen">
            <input
              id="csf-imagen"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="product-form__upload-input"
              onChange={(e) => handleImagenChange(e.target.files?.[0] ?? null)}
            />
            {preview ? (
              <div className="product-form__upload-preview">
                <img src={preview} alt="Vista previa" />
                <span>Cambiar imagen</span>
              </div>
            ) : (
              <div className="product-form__upload-placeholder">
                <UploadCloud size={24} aria-hidden="true" />
                <span>Subir imagen</span>
                <span className="product-form__upload-hint">JPG, PNG o WEBP · máx. 5 MB</span>
              </div>
            )}
          </label>
          {imagenError && <p className="product-form__error">{imagenError}</p>}
        </div>

        <div className="product-form__actions">
          <Button variant="ghost" type="button" onClick={onClose}>Cancelar</Button>
          <Button variant="primary" type="submit" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
