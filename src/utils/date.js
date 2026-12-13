const pad = (n) => String(n).padStart(2, '0')

// 'YYYY-MM-DD' in the user's LOCAL time zone.
// ⚠️ Not toISOString().slice(0, 10): that is UTC and gives "yesterday"
// or "tomorrow" near midnight depending on the time zone.
export const getLocalISODate = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

// 'YYYY-MM-DD' → 'DD.MM.YYYY' without new Date(): parsing a date-only
// string treats it as UTC midnight and can shift the day.
export const formatDateOnly = (isoDate) => {
  const [year, month, day] = isoDate.split('-')
  return `${day}.${month}.${year}`
}

// Full ISO timestamp → '13.12.2026, 14:30'
export const formatDateTime = (isoString) =>
  new Date(isoString).toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

// Date-only strings in the same format compare correctly as plain strings.
export const getDeadlineStatus = (deadline, completed, today) => {
  if (!deadline || completed) return null
  if (deadline < today) return 'overdue'
  if (deadline === today) return 'today'
  return 'upcoming'
}
