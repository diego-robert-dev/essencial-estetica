export function groupAppointmentsByDate(citas) {
  return citas.reduce((acc, cita) => {
    const key = cita.fecha
    if (!acc[key]) acc[key] = []
    acc[key].push(cita)
    return acc
  }, {})
}
