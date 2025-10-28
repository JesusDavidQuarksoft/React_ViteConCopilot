import React from 'react';

/**
 * Página de Configuración
 * Ajustes de la aplicación y preferencias del usuario
 */
export function SettingsPage() {
  return (
    <div className="page-container">
      <h1>Settings</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Configuración de la aplicación
      </p>
      
      <div className="card" style={{ 
        background: '#212230', 
        padding: '2rem', 
        borderRadius: '10px' 
      }}>
        <p style={{ color: '#878889' }}>
          Próximamente: Aquí se mostrarán las opciones de configuración
        </p>
      </div>
    </div>
  );
}
