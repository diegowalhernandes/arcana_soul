export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function digitCount(value: string): number {
  return value.replace(/\D/g, '').length
}
