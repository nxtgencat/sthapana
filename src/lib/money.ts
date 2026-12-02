export function formatMoney(paise: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(paise / 100)
}

export function formatMoneyDecimal(paise: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(paise / 100)
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-IN').format(n)
}

export function formatWeight(grams: number): string {
  return grams >= 1000 ? `${(grams / 1000).toFixed(2)} kg` : `${grams} g`
}

export function formatDate(iso: string | Date): string {
  const date = typeof iso === 'string' ? new Date(iso) : iso
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

export function formatDateShort(iso: string | Date): string {
  const date = typeof iso === 'string' ? new Date(iso) : iso
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(date)
}

export function addDays(iso: string | Date, days: number): Date {
  const date = typeof iso === 'string' ? new Date(iso) : new Date(iso.getTime())
  date.setDate(date.getDate() + days)
  return date
}

export function deliveryWindow(fromDays: [number, number]): string {
  const start = addDays(new Date(), fromDays[0])
  const end = addDays(new Date(), fromDays[1])
  return `${formatDateShort(start)} – ${formatDateShort(end)}`
}
