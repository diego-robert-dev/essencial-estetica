import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useAdminMetrics() {
  const [metricas, setMetricas] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const now = new Date()

      const currStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0]
      const currEnd   = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0]
      const prevStart = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString().split('T')[0]
      const prevEnd   = new Date(now.getFullYear(), now.getMonth(), 0).toISOString().split('T')[0]

      const [
        { data: citasActual },
        { data: citasPrevio },
        { count: clientesActual },
        { count: clientesPrevio },
      ] = await Promise.all([
        supabase
          .from('citas')
          .select('estado, monto_abono, servicio:servicios(precio)')
          .gte('fecha', currStart).lte('fecha', currEnd),
        supabase
          .from('citas')
          .select('estado, monto_abono, servicio:servicios(precio)')
          .gte('fecha', prevStart).lte('fecha', prevEnd),
        supabase
          .from('perfiles')
          .select('*', { count: 'exact', head: true })
          .eq('rol', 'usuario')
          .gte('creado_en', currStart + 'T00:00:00Z'),
        supabase
          .from('perfiles')
          .select('*', { count: 'exact', head: true })
          .eq('rol', 'usuario')
          .gte('creado_en', prevStart + 'T00:00:00Z')
          .lte('creado_en', prevEnd + 'T23:59:59Z'),
      ])

      // Abonos: dinero recibido (citas con comprobante_enviado, confirmadas o completadas)
      const abonosCurr = (citasActual ?? [])
        .filter((c) => ['comprobante_enviado', 'confirmada', 'completada'].includes(c.estado))
        .reduce((s, c) => s + (c.monto_abono ?? 15000), 0)

      const abonosPrev = (citasPrevio ?? [])
        .filter((c) => ['comprobante_enviado', 'confirmada', 'completada'].includes(c.estado))
        .reduce((s, c) => s + (c.monto_abono ?? 15000), 0)

      // Ingresos reales: solo servicios efectivamente completados
      const ingresosCurr = (citasActual ?? [])
        .filter((c) => c.estado === 'completada')
        .reduce((s, c) => s + (c.servicio?.precio ?? 0), 0)

      const ingresosPrev = (citasPrevio ?? [])
        .filter((c) => c.estado === 'completada')
        .reduce((s, c) => s + (c.servicio?.precio ?? 0), 0)

      const variacion = (curr, prev) =>
        prev === 0 ? 0 : Math.round(((curr - prev) / prev) * 100)

      setMetricas({
        total_reservas_mes:       citasActual?.length ?? 0,
        total_reservas_variacion: variacion(citasActual?.length ?? 0, citasPrevio?.length ?? 0),
        abonos_recibidos:         abonosCurr,
        abonos_variacion:         variacion(abonosCurr, abonosPrev),
        ingresos_completados:     ingresosCurr,
        ingresos_variacion:       variacion(ingresosCurr, ingresosPrev),
        nuevos_clientes:          clientesActual ?? 0,
        clientes_variacion:       variacion(clientesActual ?? 0, clientesPrevio ?? 0),
      })
      setLoading(false)
    }

    load()
  }, [])

  return { metricas, loading }
}
