import { useState } from 'react'
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, isSameMonth, isSameDay, isToday,
  addMonths, subMonths, isBefore, startOfDay,
} from 'date-fns'
import { es } from 'date-fns/locale'
import { useBlockedDays } from '../../hooks/useBlockedDays'

const DAYS = ['LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO']

export default function CalendarPicker({ selectedDate, onSelectDate }) {
  const [currentMonth, setCurrentMonth] = useState(selectedDate ?? new Date())
  const blockedDays = useBlockedDays()

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd })

  function isDisabled(day) {
    if (isBefore(startOfDay(day), startOfDay(new Date()))) return true
    if (day.getDay() === 0) return true // Disable Sundays
    const dayStr = format(day, 'yyyy-MM-dd')
    return blockedDays.includes(dayStr)
  }

  return (
    <div className="calendar">
      <div className="calendar__header">
        <span className="calendar__month-label">
          {format(currentMonth, 'MMMM yyyy', { locale: es }).toUpperCase()}
        </span>
        <div className="calendar__nav">
          <button
            className="calendar__nav-btn"
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            aria-label="Mes anterior"
          >
            ‹
          </button>
          <button
            className="calendar__nav-btn"
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            aria-label="Mes siguiente"
          >
            ›
          </button>
        </div>
      </div>

      <div className="calendar__grid">
        {DAYS.map((d) => (
          <span key={d} className="calendar__day-name">{d}</span>
        ))}
        {days.map((day) => {
          const disabled = isDisabled(day)
          const outsideMonth = !isSameMonth(day, currentMonth)
          const selected = selectedDate && isSameDay(day, selectedDate)
          const today = isToday(day)

          return (
            <button
              key={day.toISOString()}
              className={[
                'calendar__day',
                outsideMonth ? 'calendar__day--outside' : '',
                selected ? 'calendar__day--selected' : '',
                today && !selected ? 'calendar__day--today' : '',
                disabled ? 'calendar__day--disabled' : '',
              ].filter(Boolean).join(' ')}
              disabled={disabled || outsideMonth}
              onClick={() => !disabled && !outsideMonth && onSelectDate(day)}
              aria-pressed={selected}
              aria-label={format(day, 'd MMMM yyyy', { locale: es })}
            >
              {format(day, 'd')}
            </button>
          )
        })}
      </div>
    </div>
  )
}
