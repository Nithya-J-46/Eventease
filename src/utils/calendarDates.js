export function getNextUpcomingEvent(events, todayKey) {
  if (!Array.isArray(events) || typeof todayKey !== 'string') return null
  return events
    .filter((event) => event && typeof event.date === 'string'
      && /^\d{4}-\d{2}-\d{2}$/.test(event.date) && localDateFromKey(event.date) && event.date >= todayKey)
    .sort((a, b) => a.date.localeCompare(b.date) || String(a.time ?? '').localeCompare(String(b.time ?? '')))[0] ?? null
}

export function localDateFromKey(key) {
  if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null
  const [year, month, day] = key.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null
  return date
}
