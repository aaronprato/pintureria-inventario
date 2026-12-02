import { Link } from 'react-router-dom'
import estilos from './Login.module.css'

function Login() {
  return (
    <main className={estilos.pagina}>
      <section className={estilos.tarjeta}>
        <p className={estilos.marca}>ColorMax</p>
        <h1 className={estilos.titulo}>Iniciar sesión</h1>
        <p className={estilos.subtitulo}>Accede con tu usuario y contraseña.</p>

        <form className={estilos.formulario}>
          <label className={estilos.campo}>
            <span>Usuario</span>
            <input name="username" autoComplete="username" disabled />
          </label>
          <label className={estilos.campo}>
            <span>Contraseña</span>
            <input name="password" type="password" autoComplete="current-password" disabled />
          </label>
          <button type="submit" className={estilos.boton} disabled>
            Entrar
          </button>
        </form>

        <p className={estilos.nota}>
          El inicio de sesión se conectará al API en el siguiente incremento.
        </p>
        <Link to="/">Ver el panel de ejemplo</Link>
      </section>
    </main>
  )
}

export default Login
