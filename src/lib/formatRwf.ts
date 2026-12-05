export function formatRwf(price: number) {
  return `RWF ${new Intl.NumberFormat('en-RW', {
    maximumFractionDigits: 0,
  }).format(price)}`
}

