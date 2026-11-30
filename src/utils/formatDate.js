import { formatDistanceToNow, format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export function formatDate(dateStr) {
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr
    return formatDistanceToNow(date, { addSuffix: true, locale: es })
  } catch {
    return dateStr
  }
}

export function formatShortDate(dateStr) {
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr + 'T00:00:00') : dateStr
    return format(date, "d MMM yyyy", { locale: es })
  } catch {
    return dateStr
  }
}

export function formatDateFull(dateStr) {
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr
    return format(date, "d 'de' MMMM, yyyy", { locale: es })
  } catch {
    return dateStr
  }
}
