const MENSAJE_POR_DEFECTO = 'Ocurrió un error. Inténtalo de nuevo.'

export function codigoDeError(error) {
  return error?.response?.data?.error?.codigo ?? null
}

export function mensajeDeError(error, porDefecto = MENSAJE_POR_DEFECTO) {
  const datos = error?.response?.data
  return datos?.error?.mensaje || datos?.detail || error?.message || porDefecto
}

export function detallesDeError(error) {
  return error?.response?.data?.error?.detalles ?? null
}
