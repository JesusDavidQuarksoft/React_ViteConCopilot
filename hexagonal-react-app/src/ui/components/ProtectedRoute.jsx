import { Navigate } from 'react-router-dom';

/**
 * Componente de Ruta Protegida
 * 
 * Propósito: Proteger rutas que requieren autenticación
 * Redirige al login si el usuario no está autenticado
 * 
 * @param {Object} props - Propiedades del componente
 * @param {boolean} props.isAuthenticated - Si el usuario está autenticado
 * @param {ReactNode} props.children - Componentes hijos a renderizar
 */
export function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
