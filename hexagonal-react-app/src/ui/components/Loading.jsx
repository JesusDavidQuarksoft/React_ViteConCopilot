import './Loading.css';

/**
 * Componente de Carga
 * 
 * Propósito: Mostrar un indicador de carga mientras se procesan datos
 */
export function Loading() {
  return (
    <div className="loading">
      <div className="loading__spinner"></div>
      <p>Cargando...</p>
    </div>
  );
}
