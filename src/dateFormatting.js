/**
 * Turns a stored "YYYY-MM-DD" date into a human readable Arabic date.
 * Returns a dash when the value is empty or cannot be parsed.
 */
export function formatDisplayDate(dateString) {
  if (!dateString) {
    return '—'
  }
  const parsedDate = new Date(`${dateString}T00:00:00`)
  if (Number.isNaN(parsedDate.getTime())) {
    return '—'
  }
  return parsedDate.toLocaleDateString('ar-MA')
}
