export function isValidCode(code) {
  return /^[A-Za-z0-9]{6,8}$/.test(code)
}

export function isValidUrl(url) {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}
