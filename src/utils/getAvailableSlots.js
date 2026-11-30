import { HORARIOS_DISPONIBLES, HORARIOS_SABADO } from '../lib/constants'

export function getAvailableSlots(citas, fecha) {
  if (!fecha) return HORARIOS_DISPONIBLES
  const isDomingo = fecha instanceof Date ? fecha.getDay() === 0 : new Date(fecha).getDay() === 0
  if (isDomingo) return []
  const isSabado = fecha instanceof Date ? fecha.getDay() === 6 : new Date(fecha).getDay() === 6
  const horarios = isSabado ? HORARIOS_SABADO : HORARIOS_DISPONIBLES

  const fechaStr = fecha instanceof Date ? fecha.toISOString().split('T')[0] : fecha
  const occupied = citas
    .filter((c) => c.fecha === fechaStr && c.estado !== 'cancelada')
    .map((c) => c.hora)
  return horarios.filter((slot) => !occupied.includes(slot))
}
