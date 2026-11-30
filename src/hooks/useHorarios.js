import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { HORARIOS_DISPONIBLES, HORARIOS_SABADO } from '../lib/constants'

export function useHorarios() {
  const [horarios, setHorarios] = useState({
    semana: HORARIOS_DISPONIBLES,
    sabado: HORARIOS_SABADO,
  })
  const [loading, setLoading] = useState(true)

  async function fetchHorarios() {
    setLoading(true)
    const { data, error } = await supabase
      .from('configuracion')
      .select('*')
      .in('clave', ['horarios_semana', 'horarios_sabado'])

    if (!error && data) {
      const config = {}
      data.forEach(item => {
        config[item.clave] = item.valor
      })
      setHorarios({
        semana: config.horarios_semana || HORARIOS_DISPONIBLES,
        sabado: config.horarios_sabado || HORARIOS_SABADO,
      })
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchHorarios()
  }, [])

  async function updateHorario(clave, nuevosHorarios) {
    const ordenados = [...nuevosHorarios].sort((a, b) => a.localeCompare(b))
    const { error } = await supabase
      .from('configuracion')
      .update({ valor: ordenados })
      .eq('clave', clave)
    
    if (!error) {
      setHorarios(prev => ({
        ...prev,
        [clave === 'horarios_semana' ? 'semana' : 'sabado']: ordenados
      }))
    }
    return { error }
  }

  return { horarios, loading, updateHorario, refetch: fetchHorarios }
}
