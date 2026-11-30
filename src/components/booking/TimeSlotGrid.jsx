import { HORARIOS_DISPONIBLES, HORARIOS_SABADO } from '../../lib/constants'

export default function TimeSlotGrid({ fecha, selectedSlot, onSelectSlot, occupiedSlots = [], horariosBase }) {
  const isSabado = fecha && new Date(fecha).getDay() === 6;
  
  // Usar horariosBase dinámicos si están disponibles, sino usar los constantes por defecto
  const baseSemana = horariosBase?.semana || HORARIOS_DISPONIBLES
  const baseSabado = horariosBase?.sabado || HORARIOS_SABADO
  
  const horarios = isSabado ? baseSabado : baseSemana;

  return (
    <div className="timeslot">
      <h4 className="timeslot__label">HORAS DISPONIBLES</h4>
      <div className="timeslot__grid">
        {horarios.map((slot) => {
          const occupied = occupiedSlots.includes(slot)
          const selected = selectedSlot === slot
          return (
            <button
              key={slot}
              className={[
                'timeslot__btn',
                selected ? 'timeslot__btn--selected' : '',
                occupied ? 'timeslot__btn--occupied' : '',
              ].filter(Boolean).join(' ')}
              disabled={occupied}
              onClick={() => !occupied && onSelectSlot(slot)}
              aria-pressed={selected}
            >
              {slot}
            </button>
          )
        })}
      </div>
    </div>
  )
}
