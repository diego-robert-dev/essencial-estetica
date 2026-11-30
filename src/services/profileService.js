import { supabase } from '../lib/supabaseClient'

export async function getPerfil(userId) {
  if (!supabase) throw new Error('Supabase not configured')
  return supabase.from('perfiles').select('*').eq('id', userId).single()
}

export async function updatePerfil(userId, updates) {
  if (!supabase) throw new Error('Supabase not configured')
  return supabase.from('perfiles').update(updates).eq('id', userId)
}
