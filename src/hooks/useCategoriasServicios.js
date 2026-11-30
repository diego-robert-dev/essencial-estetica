import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useCategoriasServicios() {
  const [categorias, setCategorias] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('categorias_servicios')
      .select('id, nombre, descripcion, url_imagen')
      .order('nombre', { ascending: true })
      .then(({ data }) => {
        if (data) setCategorias(data)
        setLoading(false)
      })
  }, [])

  return { categorias, loading, setCategorias }
}
