import { AuthRepository } from '../domain/AuthRepository.js';
import { User } from '../domain/User.js';
import { HttpClient } from '../../../shared/infrastructure/HttpClient.js';
import { LocalStorageService } from '../../../shared/infrastructure/LocalStorageService.js';

/**
 * Adaptador de Autenticación usando API REST
 * 
 * Propósito: Implementar el puerto AuthRepository usando una API HTTP real
 * Este adaptador se conecta a un backend real para autenticación
 * 
 * Nota: Puedes cambiar entre este adaptador y AuthLocalStorageAdapter
 * sin modificar la lógica de negocio
 */
export class AuthApiAdapter extends AuthRepository {
  /**
   * Constructor del adaptador
   * @param {string} apiUrl - URL base de la API
   */
  constructor(apiUrl = 'http://localhost:3000/api') {
    super();
    this.httpClient = new HttpClient(apiUrl);
    this.storage = new LocalStorageService();
    this.TOKEN_KEY = 'auth_token';
    this.CURRENT_USER_KEY = 'current_user';
  }

  /**
   * Inicia sesión llamando a la API
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<User>} Usuario autenticado
   */
  async login(email, password) {
    const response = await this.httpClient.post('/auth/login', {
      email,
      password,
    });

    // Guardar token y usuario
    this.storage.set(this.TOKEN_KEY, response.token);
    this.storage.set(this.CURRENT_USER_KEY, response.user);

    return User.fromObject(response.user);
  }

  /**
   * Cierra sesión llamando a la API y limpiando datos locales
   * @returns {Promise<void>}
   */
  async logout() {
    try {
      const token = this.storage.get(this.TOKEN_KEY);
      
      if (token) {
        await this.httpClient.post('/auth/logout', {}, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } finally {
      // Limpiar datos locales siempre
      this.storage.remove(this.TOKEN_KEY);
      this.storage.remove(this.CURRENT_USER_KEY);
    }
  }

  /**
   * Obtiene el usuario actual del almacenamiento local
   * Si hay un token válido, podría verificarlo con la API
   * @returns {Promise<User|null>} Usuario actual o null
   */
  async getCurrentUser() {
    const userData = this.storage.get(this.CURRENT_USER_KEY);
    const token = this.storage.get(this.TOKEN_KEY);

    if (!userData || !token) {
      return null;
    }

    // Opcionalmente, verificar el token con la API
    // const response = await this.httpClient.get('/auth/me', {
    //   headers: { Authorization: `Bearer ${token}` }
    // });

    return User.fromObject(userData);
  }

  /**
   * Registra un nuevo usuario llamando a la API
   * @param {Object} userData - Datos del usuario
   * @returns {Promise<User>} Usuario registrado
   */
  async register(userData) {
    const response = await this.httpClient.post('/auth/register', userData);

    // Guardar token y usuario
    this.storage.set(this.TOKEN_KEY, response.token);
    this.storage.set(this.CURRENT_USER_KEY, response.user);

    return User.fromObject(response.user);
  }

  /**
   * Obtiene el token de autenticación actual
   * @returns {string|null} Token o null
   */
  getToken() {
    return this.storage.get(this.TOKEN_KEY);
  }
}
