export function formatBytes(bytes: number) {
  if (bytes < 1000)
    return `${new Intl.NumberFormat("fa-IR").format(bytes)} بایت`
  const units = ["کیلوبایت", "مگابایت", "گیگابایت", "ترابایت"]
  const unit = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1000)) - 1,
    units.length - 1
  )
  const value = bytes / 1000 ** (unit + 1)
  return `${new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(value)} ${units[unit]}`
}
