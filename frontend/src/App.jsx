import { Navigate, Route, Routes } from 'react-router-dom'

import { RutaPorRol, RutaProtegida } from './auth/guards.jsx'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import Panel from './pages/Panel.jsx'
import Pendiente from './pages/Pendiente.jsx'
import { ADMINISTRADOR, ALMACENISTA, VENDEDOR } from './utils/roles.js'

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

          <Route element={<RutaPorRol roles={[ADMINISTRADOR, VENDEDOR, ALMACENISTA]} />}>
            <Route
              path="inventario"
              element={
                <Pendiente
                  titulo="Inventario"
                  descripcion="Existencias, alertas de stock mínimo, Kardex y ajustes."
                />
              }
            />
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
            <Route
              path="catalogo"
              element={
                <Pendiente
                  titulo="Catálogo"
                  descripcion="Categorías, marcas, productos, presentaciones y precios."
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
