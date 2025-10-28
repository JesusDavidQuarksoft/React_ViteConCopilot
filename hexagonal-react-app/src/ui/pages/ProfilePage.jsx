import React from 'react';

/**
 * Página de Perfil
 * Muestra y permite editar la información del usuario
 */
export function ProfilePage({ user }) {
  return (
    <div className="page-container">
      <h1>Profile</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Gestiona tu información personal
      </p>
      
      {user ? (
        <div className="card" style={{ 
          background: '#212230', 
          padding: '2rem', 
          borderRadius: '10px',
          maxWidth: '600px' 
        }}>
          <h2 style={{ marginBottom: '1rem' }}>Información del Usuario</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>ID:</strong> {user.id}</p>
        </div>
      ) : (
        <p style={{ color: '#878889' }}>No hay usuario autenticado</p>
      )}
    </div>
  );
}
