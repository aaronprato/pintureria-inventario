# ColorMax Gestión Web — Frontend

Interfaz web en React 18 + Vite para el MVP de Pinturería ColorMax C.A.

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run format
npm run build
```

La URL del API se configura con `VITE_API_URL` (ver `.env.example`). El cliente HTTP
centralizado vive en `src/api/client.js`.

## Estructura

- `src/api/`: llamadas HTTP centralizadas.
- `src/pages/`: pantallas de la aplicación.
- `src/components/`: componentes reutilizables.
- `src/hooks/`: hooks personalizados.
- `src/utils/`: utilidades.

Los estilos usan **CSS Modules** (`*.module.css`).
