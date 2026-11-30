import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import Input from '../ui/Input'
import Button from '../ui/Button'

export default function EditPerfilModal({ perfil, user, onClose, onSaved }) {
  const [nombre,   setNombre]   = useState(perfil?.nombre   ?? '')
  const [apellido, setApellido] = useState(perfil?.apellido ?? '')
  const [telefono, setTelefono] = useState(perfil?.telefono ?? '')
  const [avatarFile,    setAvatarFile]    = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(perfil?.url_avatar ?? null)
  const [saving, setSaving] = useState(false)
  const [error,  setError]  = useState(null)

  const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp']
  const TAMANO_MAX_MB = 5

  function handleAvatarChange(file) {
    if (!file) return
    if (!TIPOS_PERMITIDOS.includes(file.type)) {
      setError('Solo se permiten imágenes JPG, PNG o WEBP.')
      return
    }
    if (file.size > TAMANO_MAX_MB * 1024 * 1024) {
      setError(`El archivo no puede superar ${TAMANO_MAX_MB} MB.`)
      return
    }
    setError(null)
    setAvatarFile(file)
    const reader = new FileReader()
    reader.onload = (e) => setAvatarPreview(e.target.result)
    reader.readAsDataURL(file)
  }

  async function handleSave() {
    setSaving(true)
    setError(null)

    let url_avatar = perfil?.url_avatar ?? null

    if (avatarFile) {
      const ext      = avatarFile.name.split('.').pop()
      const filePath = `${user.id}/avatar.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('avatares')
        .upload(filePath, avatarFile, { upsert: true })

      if (uploadError) {
        setError('Error al subir la foto: ' + uploadError.message)
        setSaving(false)
        return
      }

      const { data: { publicUrl } } = supabase.storage
        .from('avatares')
        .getPublicUrl(filePath)

      url_avatar = publicUrl
    }

    const { error: updateError } = await supabase
      .from('perfiles')
      .update({ nombre, apellido, telefono, url_avatar })
      .eq('id', user.id)

    setSaving(false)

    if (updateError) {
      setError(updateError.message)
      return
    }

    await onSaved()
    onClose()
  }

  const inicial = perfil?.nombre?.charAt(0) ?? 'U'

  return (
    <div className="edit-perfil-overlay" onClick={onClose}>
      <div className="edit-perfil-modal" onClick={(e) => e.stopPropagation()}>
        <div className="edit-perfil-modal__header">
          <h2 className="edit-perfil-modal__title">Editar Perfil</h2>
          <button className="edit-perfil-modal__close" onClick={onClose} aria-label="Cerrar">✕</button>
        </div>

        <div className="edit-perfil-modal__avatar-section">
          <label className="edit-perfil-modal__avatar-label" htmlFor="avatar-input">
            <input
              id="avatar-input"
              type="file"
              accept="image/*"
              className="edit-perfil-modal__avatar-input"
              onChange={(e) => handleAvatarChange(e.target.files?.[0] ?? null)}
            />
            {avatarPreview ? (
              <img src={avatarPreview} alt="Avatar" className="edit-perfil-modal__avatar-img" />
            ) : (
              <div className="edit-perfil-modal__avatar-placeholder">{inicial}</div>
            )}
            <span className="edit-perfil-modal__avatar-overlay">Cambiar foto</span>
          </label>
        </div>

        <div className="edit-perfil-modal__fields">
          <div className="edit-perfil-modal__row">
            <Input label="Nombre" id="edit-nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <Input label="Apellido" id="edit-apellido" value={apellido} onChange={(e) => setApellido(e.target.value)} />
          </div>
          <Input label="Teléfono" id="edit-telefono" type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
        </div>

        {error && <p className="edit-perfil-modal__error">{error}</p>}

        <div className="edit-perfil-modal__actions">
          <Button variant="secondary" size="md" onClick={onClose}>Cancelar</Button>
          <Button variant="primary" size="md" onClick={handleSave} disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar Cambios'}
          </Button>
        </div>
      </div>
    </div>
  )
}
