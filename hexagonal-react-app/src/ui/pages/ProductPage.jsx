import React from 'react';

/**
 * Página de Productos
 * Muestra y gestiona los productos
 */
export function ProductPage() {
  return (
    <div className="page-container">
      <h1>Product</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Catálogo de productos
      </p>
      
      <div className="card" style={{ 
        background: '#212230', 
        padding: '2rem', 
        borderRadius: '10px' 
      }}>
        <p style={{ color: '#878889' }}>
          Próximamente: Aquí se mostrará el catálogo de productos
        </p>
      </div>
    </div>
  );
}
