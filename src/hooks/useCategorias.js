import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useCategorias() {
  const [categorias, setCategorias] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('categorias')
      .select('id, nombre')
      .order('nombre', { ascending: true })
      .then(({ data }) => {
        if (data) setCategorias(data)
        setLoading(false)
      })
  }, [])

  return { categorias, loading, setCategorias }
}
