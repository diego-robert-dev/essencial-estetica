import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useServicios({ soloActivos = true } = {}) {
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let query = supabase
      .from('servicios')
      .select('*')
      .order('nombre')

    if (soloActivos) {
      query = query.eq('activo', true)
    }

    query.then(({ data, error }) => {
      if (!error && data) setServicios(data)
      setLoading(false)
    })
  }, [soloActivos])

  return { servicios, loading, setServicios }
}
