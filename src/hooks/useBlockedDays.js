import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useBlockedDays() {
  const [blockedDays, setBlockedDays] = useState([])

  useEffect(() => {
    supabase
      .from('citas')
      .select('fecha')
      .eq('cliente_nombre', 'BLOQUEO_DIA')
      .then(({ data, error }) => {
        if (!error && data) {
          setBlockedDays(data.map(d => d.fecha))
        }
      })
  }, [])

  return blockedDays
}
