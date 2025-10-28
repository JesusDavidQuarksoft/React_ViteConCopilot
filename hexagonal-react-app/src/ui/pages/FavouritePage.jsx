import React from 'react';

/**
 * Página de Favoritos
 * Muestra los elementos marcados como favoritos
 */
export function FavouritePage() {
  return (
    <div className="page-container">
      <h1>Favourite</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Tus elementos favoritos
      </p>
      
      <div className="card" style={{ 
        background: '#212230', 
        padding: '2rem', 
        borderRadius: '10px' 
      }}>
        <p style={{ color: '#878889' }}>
          Próximamente: Aquí se mostrarán tus favoritos
        </p>
      </div>
    </div>
  );
}
