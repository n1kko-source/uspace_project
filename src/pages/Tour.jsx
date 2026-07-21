import { Navigate } from 'react-router-dom'

/** Redirige al recorrido con ruta limpia. */
export default function Tour() {
  return <Navigate to="/recorrido" replace />
}
