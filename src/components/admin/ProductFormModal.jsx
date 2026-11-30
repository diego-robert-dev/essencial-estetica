import { useState, useEffect } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { UploadCloud } from 'lucide-react'
const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp']
const TAMANO_MAX_MB = 5

const EMPTY = {
  nombre: '', subtitulo: '', id_categoria: '', precio: '',
  stock: '', descripcion: '', destacado: false, url_imagen: '',
}

export default function ProductFormModal({ open, onClose, onSave, producto, saving, categorias = [], loadingCats = false }) {
  const [form, setForm]               = useState(EMPTY)
  const [imagenFile, setImagenFile]   = useState(null)
  const [preview, setPreview]         = useState(null)
  const [imagenError, setImagenError] = useState(null)

  useEffect(() => {
    if (producto) {
      const { categoria: _old, ...rest } = producto
      setForm({ ...EMPTY, ...rest, precio: String(producto.precio), stock: String(producto.stock ?? ''), id_categoria: producto.id_categoria ?? '' })
    } else {
      setForm(EMPTY)
    }
    setImagenFile(null)
    setImagenError(null)
    setPreview(producto?.url_imagen ?? null)
  }, [producto, open])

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
      precio:       parseInt(form.precio, 10) || 0,
      stock:        parseInt(form.stock, 10) || 0,
      id_categoria: form.id_categoria || null,
    }, imagenFile)
  }

  return (
    <Modal open={open} onClose={onClose} title={producto ? 'Editar Producto' : 'Agregar Producto'}>
      <form className="product-form" onSubmit={handleSubmit}>
        <Input label="Nombre" id="pf-nombre" value={form.nombre} onChange={(e) => handleChange('nombre', e.target.value)} required />
        <Input label="Subtítulo" id="pf-subtitulo" value={form.subtitulo} onChange={(e) => handleChange('subtitulo', e.target.value)} />
        <div className="product-form__row">
          <div className="product-form__field">
            <label className="input-label" htmlFor="pf-cat">CATEGORÍA</label>
            <select
              id="pf-cat"
              className="input-field"
              value={form.id_categoria}
              onChange={(e) => handleChange('id_categoria', e.target.value)}
              disabled={loadingCats}
            >
              <option value="">Sin categoría</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>
          <Input label="Precio (CLP)" id="pf-precio" type="number" value={form.precio} onChange={(e) => handleChange('precio', e.target.value)} required />
          <Input label="Stock (unidades)" id="pf-stock" type="number" min="0" value={form.stock} onChange={(e) => handleChange('stock', e.target.value)} />
        </div>
        <div className="product-form__field">
          <label className="input-label" htmlFor="pf-desc">DESCRIPCIÓN</label>
          <textarea
            id="pf-desc"
            className="input-field product-form__textarea"
            value={form.descripcion}
            onChange={(e) => handleChange('descripcion', e.target.value)}
            rows={3}
          />
        </div>

        <div className="product-form__field">
          <label className="input-label">IMAGEN DEL PRODUCTO</label>
          <label className="product-form__upload" htmlFor="pf-imagen">
            <input
              id="pf-imagen"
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

        <label className="product-form__checkbox">
          <input type="checkbox" checked={form.destacado} onChange={(e) => handleChange('destacado', e.target.checked)} />
          Destacar en Home
        </label>
        <div className="product-form__actions">
          <Button variant="ghost" type="button" onClick={onClose}>Cancelar</Button>
          <Button variant="primary" type="submit" disabled={saving}>{saving ? 'Guardando…' : 'Guardar'}</Button>
        </div>
      </form>
    </Modal>
  )
}
