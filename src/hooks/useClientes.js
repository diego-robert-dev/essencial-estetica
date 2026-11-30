import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

function normalizeCliente(c) {
  return {
    ...c,
    nombre_completo: [c.nombre, c.apellido].filter(Boolean).join(' '),
  }
}

export function useClientes() {
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('perfiles')
      .select('*, citas(id, estado, fecha, servicio:servicios(nombre))')
      .eq('rol', 'usuario')
      .order('creado_en', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setClientes(data.map(normalizeCliente))
        setLoading(false)
      })
  }, [])

  return { clientes, loading }
}
