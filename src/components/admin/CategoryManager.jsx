import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { Trash2 } from 'lucide-react'

export default function CategoryManager({ categorias = [], setCategorias }) {
  const [nombre, setNombre] = useState('')
  const [saving, setSaving] = useState(false)
  const [error,  setError]  = useState(null)

  async function handleAdd(e) {
    e.preventDefault()
    const trimmed = nombre.trim()
    if (!trimmed) return
    setSaving(true)
    setError(null)
    const { data, error: err } = await supabase
      .from('categorias')
      .insert([{ nombre: trimmed }])
      .select()
      .single()
    if (err) {
      setError(err.code === '23505' ? 'Ya existe una categoría con ese nombre.' : err.message)
    } else if (data) {
      setCategorias((prev) => [...prev, data].sort((a, b) => a.nombre.localeCompare(b.nombre)))
      setNombre('')
    }
    setSaving(false)
  }

  async function handleDelete(id) {
    const { error: err } = await supabase.from('categorias').delete().eq('id', id)
    if (!err) setCategorias((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="category-manager">
      <h3 className="category-manager__title">Categorías</h3>

      <form className="category-manager__form" onSubmit={handleAdd}>
        <input
          className="input-field category-manager__input"
          type="text"
          placeholder="Nueva categoría…"
          value={nombre}
          onChange={(e) => { setNombre(e.target.value); setError(null) }}
          maxLength={60}
        />
        <button className="category-manager__add-btn" type="submit" disabled={saving || !nombre.trim()}>
          {saving ? '…' : '+ Agregar'}
        </button>
      </form>

      {error && <p className="category-manager__error">{error}</p>}

      {categorias.length === 0 ? (
        <p className="category-manager__empty">No hay categorías aún. Agrega la primera.</p>
      ) : (
        <ul className="category-manager__list">
          {categorias.map((c) => (
            <li key={c.id} className="category-manager__item">
              <span>{c.nombre}</span>
              <button
                className="category-manager__delete-btn"
                onClick={() => handleDelete(c.id)}
                aria-label={`Eliminar ${c.nombre}`}
              >
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
