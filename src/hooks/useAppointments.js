import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

function normalizeCita(cita) {
  if (!cita.perfil) {
    return {
      ...cita,
      perfil: {
        nombre_completo: cita.cliente_nombre || 'Invitado',
      }
    }
  }
  const { nombre, apellido } = cita.perfil
  return {
    ...cita,
    perfil: {
      ...cita.perfil,
      nombre_completo: [nombre, apellido].filter(Boolean).join(' '),
    },
  }
}

export function useAppointments(userId) {
  const [citas, setCitas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let query = supabase
      .from('citas')
      .select('*, perfil:perfiles(nombre,apellido), servicio:servicios(nombre,duracion_min,precio)')
      .order('fecha', { ascending: true })

    if (userId) query = query.eq('id_usuario', userId)

    query.then(({ data, error }) => {
      if (!error && data) setCitas(data.map(normalizeCita))
      setLoading(false)
    })
  }, [userId])

  async function updateEstado(citaId, estado) {
    await supabase.from('citas').update({ estado }).eq('id', citaId)
    setCitas((prev) => prev.map((c) => c.id === citaId ? { ...c, estado } : c))
  }

  async function updateServicio(citaId, id_servicio, servicioObj) {
    await supabase.from('citas').update({ id_servicio }).eq('id', citaId)
    setCitas((prev) => prev.map((c) => c.id === citaId ? { ...c, id_servicio, servicio: servicioObj } : c))
  }

  return { citas, loading, updateEstado, updateServicio }
}
