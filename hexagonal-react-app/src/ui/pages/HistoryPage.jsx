import React from 'react';

/**
 * Página de Historial
 * Muestra el historial de actividades
 */
export function HistoryPage() {
  return (
    <div className="page-container">
      <h1>History</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Historial de actividades
      </p>
      
      <div className="card" style={{ 
        background: '#212230', 
        padding: '2rem', 
        borderRadius: '10px' 
      }}>
        <p style={{ color: '#878889' }}>
          Próximamente: Aquí se mostrará el historial
        </p>
      </div>
    </div>
  );
}
