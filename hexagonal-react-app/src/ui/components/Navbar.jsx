import React, { useState } from 'react';
import './Navbar.css';

/**
 * Componente de Navegación Superior (Navbar)
 * 
 * Diseño basado en especificaciones de Figma
 * Incluye: Dots decorativos, barra de búsqueda y dropdown de usuario
 * 
 * @param {Object} props - Propiedades del componente
 * @param {Object|null} props.user - Usuario autenticado
 * @param {Function} props.onLogout - Función para cerrar sesión
 */
export function Navbar({ user, onLogout }) {
  const [searchValue, setSearchValue] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  /**
   * Maneja el cambio en el input de búsqueda
   */
  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  /**
   * Maneja la búsqueda
   */
  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Buscando:', searchValue);
    // Aquí puedes implementar la lógica de búsqueda
  };

  /**
   * Toggle del dropdown de usuario
   */
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Dots decorativos (estilo macOS) */}
        <div className="navbar-dots">
          <span className="navbar-dot navbar-dot--red"></span>
          <span className="navbar-dot navbar-dot--yellow"></span>
          <span className="navbar-dot navbar-dot--green"></span>
        </div>

        {/* Barra de búsqueda */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <div className="navbar-search-icon">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="5.5" cy="5.5" r="4.5" stroke="#ABABAB" strokeWidth="1.14"/>
              <line x1="8.5" y1="8.5" x2="12" y2="12" stroke="#ABABAB" strokeWidth="1.14" strokeLinecap="round"/>
            </svg>
          </div>
          <input
            type="text"
            className="navbar-search-input"
            placeholder="Search here..."
            value={searchValue}
            onChange={handleSearchChange}
          />
        </form>

        {/* Dropdown de usuario */}
        <div className="navbar-dropdown">
          {/* Icono de notificación con badge */}
          <div className="navbar-notification">
            <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 0C6.5 0 5.5 0.5 5 1.5C3 2 2 4 2 6V11L0 13V14H15V13L13 11V6C13 4 12 2 10 1.5C9.5 0.5 8.5 0 7.5 0Z" fill="white"/>
              <path d="M7.5 17C8.5 17 9.5 16 9.5 15H5.5C5.5 16 6.5 17 7.5 17Z" fill="white"/>
            </svg>
            <span className="navbar-notification-badge"></span>
          </div>

          {/* Foto de perfil */}
          <button className="navbar-profile" onClick={toggleDropdown}>
            <div className="navbar-profile-image">
              {user?.email ? user.email.charAt(0).toUpperCase() : 'U'}
            </div>
          </button>

          {/* Flecha de dropdown */}
          <button className="navbar-dropdown-arrow" onClick={toggleDropdown}>
            <svg width="12" height="6" viewBox="0 0 12 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L6 5L11 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Menú desplegable */}
          {isDropdownOpen && (
            <div className="navbar-dropdown-menu">
              {user ? (
                <>
                  <div className="navbar-dropdown-item navbar-dropdown-item--header">
                    <strong>{user.email}</strong>
                  </div>
                  <div className="navbar-dropdown-divider"></div>
                  <button className="navbar-dropdown-item" onClick={onLogout}>
                    Cerrar Sesión
                  </button>
                </>
              ) : (
                <div className="navbar-dropdown-item">
                  No autenticado
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
