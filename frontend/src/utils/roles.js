export const ADMINISTRADOR = 'Administrador'
export const VENDEDOR = 'Vendedor'
export const ALMACENISTA = 'Almacenista'

export function esAdministrador(usuario) {
  return Boolean(usuario?.is_superuser) || Boolean(usuario?.roles?.includes(ADMINISTRADOR))
}

export function esAlmacenista(usuario) {
  return Boolean(usuario?.is_superuser) || Boolean(usuario?.roles?.includes(ALMACENISTA))
}

export function puedeVender(usuario) {
  return esAdministrador(usuario) || Boolean(usuario?.roles?.includes(VENDEDOR))
}

export function tieneAlgunRol(usuario, roles) {
  if (!usuario) {
    return false
  }
  if (usuario.is_superuser) {
    return true
  }
  if (!roles?.length) {
    return true
  }
  return roles.some((rol) => usuario.roles?.includes(rol))
}

export function nombreVisible(usuario) {
  return usuario?.nombre?.trim() || usuario?.username || 'Usuario'
}

export function etiquetaRoles(usuario) {
  if (usuario?.is_superuser) {
    return 'Superusuario'
  }
  return usuario?.roles?.length ? usuario.roles.join(', ') : 'Sin rol asignado'
}
