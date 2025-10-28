import { useState, useEffect } from 'react';

/**
 * Hook personalizado para gestionar autenticación
 * 
 * Propósito: Proporcionar una interfaz React para los casos de uso de autenticación
 * Maneja el estado del usuario y expone métodos para login, logout, etc.
 * 
 * @param {LoginUseCase} loginUseCase - Caso de uso de login
 * @param {LogoutUseCase} logoutUseCase - Caso de uso de logout
 * @param {GetCurrentUserUseCase} getCurrentUserUseCase - Caso de uso para obtener usuario actual
 * @param {RegisterUseCase} registerUseCase - Caso de uso de registro
 */
export function useAuth(
  loginUseCase,
  logoutUseCase,
  getCurrentUserUseCase,
  registerUseCase
) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Carga el usuario actual al montar el componente
   */
  useEffect(() => {
    loadCurrentUser();
  }, []);

  /**
   * Carga el usuario actual desde el repositorio
   */
  const loadCurrentUser = async () => {
    try {
      setLoading(true);
      const currentUser = await getCurrentUserUseCase.execute();
      setUser(currentUser);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Realiza el login del usuario
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<boolean>} True si el login fue exitoso
   */
  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      const loggedUser = await loginUseCase.execute(email, password);
      setUser(loggedUser);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Realiza el logout del usuario
   */
  const logout = async () => {
    try {
      setLoading(true);
      await logoutUseCase.execute();
      setUser(null);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Registra un nuevo usuario
   * @param {Object} userData - Datos del usuario a registrar
   * @returns {Promise<boolean>} True si el registro fue exitoso
   */
  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      const newUser = await registerUseCase.execute(userData);
      setUser(newUser);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    error,
    login,
    logout,
    register,
    isAuthenticated: !!user,
  };
}
