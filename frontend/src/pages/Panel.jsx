import { Link } from 'react-router-dom'
import estilos from './Panel.module.css'

const modulos = [
  { nombre: 'Ventas', detalle: 'Registrar ventas y emitir notas de entrega.' },
  { nombre: 'Inventario', detalle: 'Consultar existencias y alertas de stock mínimo.' },
  { nombre: 'Compras', detalle: 'Registrar compras y recepción de mercancía.' },
  { nombre: 'Catálogo', detalle: 'Gestionar productos, presentaciones y precios.' },
  { nombre: 'Reportes', detalle: 'Consultar ventas, inventario valorizado y Kardex.' },
]

function Panel() {
  return (
    <div className={estilos.pagina}>
      <header className={estilos.encabezado}>
        <div>
          <p className={estilos.marca}>ColorMax</p>
          <h1 className={estilos.titulo}>Panel principal</h1>
        </div>
        <Link to="/login">Iniciar sesión</Link>
      </header>

      <main>
        <p className={estilos.descripcion}>
          Esqueleto del frontend. Las pantallas funcionales se agregarán en los siguientes
          incrementos.
        </p>
        <section className={estilos.grilla}>
          {modulos.map((modulo) => (
            <article key={modulo.nombre} className={estilos.tarjeta}>
              <h2 className={estilos.tarjetaTitulo}>{modulo.nombre}</h2>
              <p className={estilos.tarjetaDetalle}>{modulo.detalle}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

export default Panel
