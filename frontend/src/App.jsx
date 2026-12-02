import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import Panel from './pages/Panel.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Panel />} />
      <Route path="/login" element={<Login />} />
      <Route path="/panel" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NoEncontrado />} />
    </Routes>
  )
}

export default App
