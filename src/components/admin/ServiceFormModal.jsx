import { useState, useEffect } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { UploadCloud } from 'lucide-react'

const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp']
const TAMANO_MAX_MB = 5

const EMPTY = { nombre: '', descripcion: '', duracion_min: '', precio: '', url_imagen: '', categoria_id: '' }

export default function ServiceFormModal({ open, onClose, onSave, servicio, saving, categorias = [] }) {
  const [form, setForm]             = useState(EMPTY)
  const [imagenFile, setImagenFile] = useState(null)
  const [preview, setPreview]       = useState(null)
  const [imagenError, setImagenError] = useState(null)

  useEffect(() => {
    setForm(servicio
      ? { ...EMPTY, ...servicio, duracion_min: String(servicio.duracion_min), precio: String(servicio.precio), categoria_id: servicio.categoria_id ?? '' }
      : EMPTY
    )
    setImagenFile(null)
    setImagenError(null)
    setPreview(servicio?.url_imagen ?? null)
  }, [servicio, open])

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
    onSave({
      ...form,
      duracion_min: parseInt(form.duracion_min, 10) || 0,
      precio:       parseInt(form.precio, 10)       || 0,
      categoria_id: form.categoria_id || null,
    }, imagenFile)
  }

  return (
    <Modal open={open} onClose={onClose} title={servicio ? 'Editar Servicio' : 'Agregar Servicio'}>
      <form className="product-form" onSubmit={handleSubmit}>
        <Input
          label="Nombre del servicio"
          id="sf-nombre"
          value={form.nombre}
          onChange={(e) => handleChange('nombre', e.target.value)}
          required
        />
        <div className="product-form__row">
          <div className="product-form__field">
            <label className="input-label" htmlFor="sf-cat">CATEGORÍA</label>
            <select
              id="sf-cat"
              className="input-field"
              value={form.categoria_id}
              onChange={(e) => handleChange('categoria_id', e.target.value)}
            >
              <option value="">Sin categoría</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>
          <Input
            label="Duración (minutos)"
            id="sf-duracion"
            type="number"
            value={form.duracion_min}
            onChange={(e) => handleChange('duracion_min', e.target.value)}
            required
          />
          <Input
            label="Precio (CLP)"
            id="sf-precio"
            type="number"
            value={form.precio}
            onChange={(e) => handleChange('precio', e.target.value)}
            required
          />
        </div>
        <div className="product-form__field">
          <label className="input-label" htmlFor="sf-desc">DESCRIPCIÓN</label>
          <textarea
            id="sf-desc"
            className="input-field product-form__textarea"
            value={form.descripcion}
            onChange={(e) => handleChange('descripcion', e.target.value)}
            rows={3}
            placeholder="Describe brevemente el tratamiento…"
          />
        </div>

        <div className="product-form__field">
          <label className="input-label">IMAGEN DEL SERVICIO</label>
          <label className="product-form__upload" htmlFor="sf-imagen">
            <input
              id="sf-imagen"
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
