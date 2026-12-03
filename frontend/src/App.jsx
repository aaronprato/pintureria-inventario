import { Navigate, Route, Routes } from 'react-router-dom'

import { RutaPorRol, RutaProtegida } from './auth/guards.jsx'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import Panel from './pages/Panel.jsx'
import Pendiente from './pages/Pendiente.jsx'
import CatalogoLayout from './pages/catalogo/CatalogoLayout.jsx'
import CatalogoSimple from './pages/catalogo/CatalogoSimple.jsx'
import Presentaciones from './pages/catalogo/Presentaciones.jsx'
import Productos from './pages/catalogo/Productos.jsx'
import { ADMINISTRADOR, ALMACENISTA, ROLES_LECTURA_CATALOGO, VENDEDOR } from './utils/roles.js'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<RutaProtegida />}>
        <Route element={<Layout />}>
          <Route index element={<Panel />} />

          <Route element={<RutaPorRol roles={[ADMINISTRADOR, VENDEDOR]} />}>
            <Route
              path="ventas"
              element={
                <Pendiente
                  titulo="Ventas"
                  descripcion="Registro de ventas, carrito, descuentos y nota de entrega."
                />
              }
            />
          </Route>

          <Route element={<RutaPorRol roles={ROLES_LECTURA_CATALOGO} />}>
            <Route
              path="inventario"
              element={
                <Pendiente
                  titulo="Inventario"
                  descripcion="Existencias, alertas de stock mínimo, Kardex y ajustes."
                />
              }
            />
            <Route path="catalogo" element={<CatalogoLayout />}>
              <Route index element={<Navigate to="categorias" replace />} />
              <Route path="categorias" element={<CatalogoSimple recurso="categorias" />} />
              <Route path="marcas" element={<CatalogoSimple recurso="marcas" />} />
              <Route path="unidades" element={<CatalogoSimple recurso="unidades" />} />
              <Route path="colores" element={<CatalogoSimple recurso="colores" />} />
              <Route path="acabados" element={<CatalogoSimple recurso="acabados" />} />
              <Route path="formatos" element={<CatalogoSimple recurso="formatos" />} />
              <Route path="productos" element={<Productos />} />
              <Route path="presentaciones" element={<Presentaciones />} />
            </Route>
          </Route>

          <Route element={<RutaPorRol roles={[ADMINISTRADOR, ALMACENISTA]} />}>
            <Route
              path="compras"
              element={
                <Pendiente
                  titulo="Compras"
                  descripcion="Proveedores, compras en borrador, recepción y confirmación."
                />
              }
            />
          </Route>

          <Route element={<RutaPorRol roles={[ADMINISTRADOR]} />}>
            <Route
              path="usuarios"
              element={
                <Pendiente
                  titulo="Usuarios"
                  descripcion="Creación de usuarios, asignación de roles y desactivación."
                />
              }
            />
            <Route
              path="configuracion"
              element={
                <Pendiente
                  titulo="Configuración"
                  descripcion="Tasa de cambio del día, historial y límite de descuento."
                />
              }
            />
          </Route>
        </Route>
      </Route>

      <Route path="/panel" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NoEncontrado />} />
    </Routes>
  )
}

export default App
