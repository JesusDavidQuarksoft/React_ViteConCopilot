import React from 'react';

/**
 * Página de Pedidos
 * Muestra y gestiona los pedidos
 */
export function OrderPage() {
  return (
    <div className="page-container">
      <h1>Order</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Gestiona tus pedidos
      </p>
      
      <div className="card" style={{ 
        background: '#212230', 
        padding: '2rem', 
        borderRadius: '10px' 
      }}>
        <p style={{ color: '#878889' }}>
          Próximamente: Aquí se mostrará la lista de pedidos
        </p>
      </div>
    </div>
  );
}
