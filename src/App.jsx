import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/inicio" element={<Home />} />
      <Route path="/recorrido" element={<Home />} />
      <Route path="/galeria" element={<Home />} />
      <Route path="/detalles" element={<Home />} />
      <Route path="/contacto" element={<Home />} />
      <Route path="/tour" element={<Navigate to="/recorrido" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
