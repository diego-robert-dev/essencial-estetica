import { supabase } from '../lib/supabaseClient'

export async function createCita({ id_usuario, id_servicio, fecha, hora, notas = '' }) {
  if (!supabase) throw new Error('Supabase not configured')
  return supabase.from('citas').insert([{
    id_usuario,
    id_servicio,
    fecha,
    hora,
    notas,
    estado: 'pendiente',
  }]).select().single()
}

export async function updateCitaEstado(id, estado) {
  if (!supabase) throw new Error('Supabase not configured')
  return supabase.from('citas').update({ estado }).eq('id', id)
}

export async function getCitasByUser(userId) {
  if (!supabase) throw new Error('Supabase not configured')
  return supabase
    .from('citas')
    .select('*, servicio:servicios(nombre,duracion_min,precio)')
    .eq('id_usuario', userId)
    .order('fecha', { ascending: true })
}
