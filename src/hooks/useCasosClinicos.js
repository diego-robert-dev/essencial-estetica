import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useCasosClinicos() {
  const [casos, setCasos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCasos() {
      const { data, error } = await supabase
        .from('casos_clinicos')
        .select('*')
        .order('creado_en', { ascending: false })

      if (!error && data) {
        setCasos(data)
      }
      setLoading(false)
    }

    fetchCasos()
  }, [])

  return { casos, loading, setCasos }
}
