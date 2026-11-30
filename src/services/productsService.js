import { supabase } from '../lib/supabaseClient'

export async function getProductos() {
  if (!supabase) throw new Error('Supabase not configured')
  return supabase.from('productos').select('*').eq('activo', true).order('creado_en', { ascending: false })
}

export async function upsertProducto(producto) {
  if (!supabase) throw new Error('Supabase not configured')
  return supabase.from('productos').upsert(producto).select().single()
}
