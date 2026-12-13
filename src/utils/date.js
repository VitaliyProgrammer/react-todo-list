const pad = (n) => String(n).padStart(2, '0')

export const getLocalISODate = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const formatDateOnly = (isoDate) => {
  const [year, month, day] = isoDate.split('-')
  return `${day}.${month}.${year}`
}

export const formatDateTime = (isoString) =>
  new Date(isoString).toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

export const getDeadlineStatus = (deadline, completed, today) => {
  if (!deadline || completed) return null
  if (deadline < today) return 'overdue'
  if (deadline === today) return 'today'
  return 'upcoming'
}
