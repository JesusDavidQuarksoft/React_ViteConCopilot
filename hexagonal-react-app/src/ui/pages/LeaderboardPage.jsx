import React from 'react';

/**
 * Página de Leaderboard
 * Muestra la tabla de clasificación de usuarios
 */
export function LeaderboardPage() {
  return (
    <div className="page-container">
      <h1>Leaderboard</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Tabla de clasificación de los mejores usuarios
      </p>
      
      <div className="card" style={{ 
        background: '#212230', 
        padding: '2rem', 
        borderRadius: '10px' 
      }}>
        <p style={{ color: '#878889' }}>
          Próximamente: Aquí se mostrará la tabla de clasificación
        </p>
      </div>
    </div>
  );
}
