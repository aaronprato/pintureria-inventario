export function formatearDecimal(valor, decimales = 2) {
  if (valor === null || valor === undefined || valor === '') {
    return '—'
  }

  const numero = Number(valor)
  if (Number.isNaN(numero)) {
    return String(valor)
  }

  return numero.toLocaleString('es-VE', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  })
}
