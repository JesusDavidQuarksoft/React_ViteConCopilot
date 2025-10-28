import React from 'react';

/**
 * Página de Reportes de Ventas
 * Muestra estadísticas y reportes de ventas
 */
export function SalesReportPage() {
  return (
    <div className="page-container">
      <h1>Sales Report</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Reportes y estadísticas de ventas
      </p>
      
      <div className="card" style={{ 
        background: '#212230', 
        padding: '2rem', 
        borderRadius: '10px' 
      }}>
        <p style={{ color: '#878889' }}>
          Próximamente: Aquí se mostrarán los reportes de ventas
        </p>
      </div>
    </div>
  );
}
