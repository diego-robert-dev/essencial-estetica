import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useOccupiedSlots(fecha) {
  const [occupiedSlots, setOccupiedSlots] = useState([])

  useEffect(() => {
    if (!fecha) {
      setOccupiedSlots([])
      return
    }

    const fechaStr = fecha instanceof Date
      ? fecha.toISOString().split('T')[0]
      : fecha

    supabase
      .rpc('get_occupied_slots', { p_fecha: fechaStr })
      .then(({ data, error }) => {
        if (!error && data) setOccupiedSlots(data.map((c) => (c.hora ?? '').slice(0, 5)))
        else setOccupiedSlots([])
      })
  }, [fecha])

  return occupiedSlots
}
