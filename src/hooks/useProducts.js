import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useProducts({ soloActivos = true } = {}) {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let query = supabase
      .from('productos')
      .select('*, categoria:categorias(id, nombre)')
      .order('creado_en', { ascending: false })

    if (soloActivos) query = query.eq('activo', true)

    query.then(({ data, error }) => {
      if (!error && data) setProductos(data)
      setLoading(false)
    })
  }, [soloActivos])

  return { productos, loading, setProductos }
}
