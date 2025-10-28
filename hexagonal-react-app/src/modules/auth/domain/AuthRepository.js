/**
 * Puerto (Interfaz) del Repositorio de Autenticación
 * 
 * Propósito: Define el contrato que deben cumplir todos los adaptadores
 * de autenticación. Esto permite cambiar la implementación sin afectar
 * la lógica de negocio.
 * 
 * Nota: En JavaScript no hay interfaces nativas, pero documentamos
 * los métodos que debe implementar cualquier adaptador
 */
export class AuthRepository {
  /**
   * Inicia sesión con email y contraseña
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<User>} Usuario autenticado
   * @throws {Error} Si las credenciales son inválidas
   */
  async login(email, password) {
    throw new Error('Método login() debe ser implementado');
  }

  /**
   * Cierra la sesión del usuario actual
   * @returns {Promise<void>}
   */
  async logout() {
    throw new Error('Método logout() debe ser implementado');
  }

  /**
   * Obtiene el usuario actualmente autenticado
   * @returns {Promise<User|null>} Usuario actual o null si no hay sesión
   */
  async getCurrentUser() {
    throw new Error('Método getCurrentUser() debe ser implementado');
  }

  /**
   * Registra un nuevo usuario
   * @param {Object} userData - Datos del usuario a registrar
   * @returns {Promise<User>} Usuario creado
   */
  async register(userData) {
    throw new Error('Método register() debe ser implementado');
  }
}
