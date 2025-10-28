import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './LoginPage.css';

/**
 * Página de Login
 * 
 * Propósito: Formulario de autenticación para usuarios
 * 
 * @param {Object} props - Propiedades del componente
 * @param {Function} props.onLogin - Función para realizar login
 * @param {string} props.error - Mensaje de error si existe
 */
export function LoginPage({ onLogin, error }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  /**
   * Maneja el envío del formulario de login
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const success = await onLogin(email, password);
    
    setLoading(false);
    
    if (success) {
      navigate('/courses');
    }
  };

  return (
    <div className="login-page">
      <div className="login-page__container">
        <h1 className="login-page__title">Iniciar Sesión</h1>
        
        <form onSubmit={handleSubmit} className="login-page__form">
          <div className="login-page__field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
            />
          </div>

          <div className="login-page__field">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tu contraseña"
              required
            />
          </div>

          {error && (
            <div className="login-page__error">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="login-page__button"
            disabled={loading}
          >
            {loading ? 'Iniciando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <p className="login-page__register">
          ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
        </p>

        <div className="login-page__demo">
          <h3>Usuarios de prueba:</h3>
          <p>📧 student@example.com - 🔑 student123</p>
          <p>📧 teacher@example.com - 🔑 teacher123</p>
          <p>📧 admin@example.com - 🔑 admin123</p>
        </div>
      </div>
    </div>
  );
}
