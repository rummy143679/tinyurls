export function formatTimestamp(ts) {
  if (!ts) return null
  return new Date(ts).toISOString()
}
