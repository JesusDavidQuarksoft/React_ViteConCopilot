import { Link } from 'react-router-dom';
import './HomePage.css';

/**
 * Página de Inicio
 * 
 * Propósito: Landing page de la aplicación
 */
export function HomePage() {
  return (
    <div className="home-page">
      <div className="home-page__hero">
        <h1 className="home-page__title">
          Bienvenido a Academia Hexagonal
        </h1>
        <p className="home-page__subtitle">
          Una plataforma educativa construida con Arquitectura Hexagonal
        </p>
        <div className="home-page__actions">
          <Link to="/courses" className="home-page__button home-page__button--primary">
            Ver Cursos
          </Link>
          <Link to="/login" className="home-page__button home-page__button--secondary">
            Iniciar Sesión
          </Link>
        </div>
      </div>

      <div className="home-page__features">
        <div className="feature">
          <h3>🏗️ Arquitectura Hexagonal</h3>
          <p>Código desacoplado, testeable y mantenible</p>
        </div>
        <div className="feature">
          <h3>⚛️ React + Vite</h3>
          <p>Desarrollo rápido con las mejores herramientas</p>
        </div>
        <div className="feature">
          <h3>🔌 Adaptadores Intercambiables</h3>
          <p>Cambia entre Mock, LocalStorage o API fácilmente</p>
        </div>
      </div>
    </div>
  );
}
