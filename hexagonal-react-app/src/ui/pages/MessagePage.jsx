import React from 'react';

/**
 * Página de Mensajes
 * Sistema de mensajería
 */
export function MessagePage() {
  return (
    <div className="page-container">
      <h1>Message</h1>
      <p style={{ color: '#878889', marginBottom: '2rem' }}>
        Centro de mensajes
      </p>
      
      <div className="card" style={{ 
        background: '#212230', 
        padding: '2rem', 
        borderRadius: '10px' 
      }}>
        <p style={{ color: '#878889' }}>
          Próximamente: Aquí se mostrarán los mensajes
        </p>
      </div>
    </div>
  );
}
