import { useState } from 'react'
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, isSameMonth, isToday,
  addMonths, subMonths,
} from 'date-fns'
import { es } from 'date-fns/locale'
import { groupAppointmentsByDate } from '../../utils/groupAppointmentsByDate'
import DayDrawer from './DayDrawer'

const DAYS = ['LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO']

export default function AppointmentsCalendar({ citas, onAccept, onDeny, onComplete }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState(null)

  const grouped = groupAppointmentsByDate(citas)

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd })

  const selectedKey = selectedDay ? format(selectedDay, 'yyyy-MM-dd') : null
  const citasDelDia = selectedKey ? (grouped[selectedKey] ?? []) : []

  return (
    <div className="appointments-calendar">
      <div className="appointments-calendar__header">
        <span className="appointments-calendar__month">
          {format(currentMonth, 'MMMM yyyy', { locale: es }).toUpperCase()}
        </span>
        <div className="appointments-calendar__nav">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} aria-label="Mes anterior">‹</button>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} aria-label="Mes siguiente">›</button>
        </div>
      </div>

      <div className="appointments-calendar__grid">
        {DAYS.map((d) => (
          <span key={d} className="appointments-calendar__day-name">{d}</span>
        ))}
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd')
          const outside = !isSameMonth(day, currentMonth)
          const today = isToday(day)
          const citasDelDia = grouped[key] ?? []
          const count = citasDelDia.filter(c => c.cliente_nombre !== 'BLOQUEO_DIA').length
          const isBlocked = citasDelDia.some(c => c.cliente_nombre === 'BLOQUEO_DIA')
          const isSelected = selectedDay && format(selectedDay, 'yyyy-MM-dd') === key

          return (
            <button
              key={key}
              className={[
                'appointments-calendar__day',
                outside ? 'appointments-calendar__day--outside' : '',
                today ? 'appointments-calendar__day--today' : '',
                isSelected ? 'appointments-calendar__day--selected' : '',
                isBlocked ? 'appointments-calendar__day--blocked' : '',
              ].filter(Boolean).join(' ')}
              onClick={() => !outside && setSelectedDay(day)}
              disabled={outside}
            >
              <span className="appointments-calendar__day-num">{format(day, 'd')}</span>
              {count > 0 && !outside && (
                <span className="appointments-calendar__badge">{count}</span>
              )}
              {isBlocked && !outside && (
                <span className="appointments-calendar__badge appointments-calendar__badge--danger">🚫</span>
              )}
            </button>
          )
        })}
      </div>

      {selectedDay && (
        <DayDrawer
          day={selectedDay}
          citas={citasDelDia}
          onClose={() => setSelectedDay(null)}
          onAccept={onAccept}
          onDeny={onDeny}
          onComplete={onComplete}
        />
      )}
    </div>
  )
}
