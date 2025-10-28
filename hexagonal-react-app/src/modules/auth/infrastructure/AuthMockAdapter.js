import { AuthRepository } from '../domain/AuthRepository.js';
import { User } from '../domain/User.js';
import { IdGenerator } from '../../../shared/infrastructure/IdGenerator.js';

/**
 * Adaptador Mock de Autenticación
 * 
 * Propósito: Proporcionar datos de prueba sin necesidad de persistencia
 * Útil para testing, demos y desarrollo sin backend
 */
export class AuthMockAdapter extends AuthRepository {
  constructor() {
    super();
    this.currentUser = null;
    
    // Usuarios de prueba predefinidos
    this.mockUsers = [
      {
        id: '1',
        email: 'admin@example.com',
        password: 'admin123',
        name: 'Administrador',
        role: 'admin',
      },
      {
        id: '2',
        email: 'teacher@example.com',
        password: 'teacher123',
        name: 'Profesor García',
        role: 'teacher',
      },
      {
        id: '3',
        email: 'student@example.com',
        password: 'student123',
        name: 'Ana Martínez',
        role: 'student',
      },
    ];
  }

  /**
   * Simula el login verificando contra usuarios mock
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<User>} Usuario autenticado
   */
  async login(email, password) {
    // Simular delay de red
    await this._delay(500);

    const userData = this.mockUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!userData) {
      throw new Error('Credenciales inválidas');
    }

    this.currentUser = User.fromObject(userData);
    return this.currentUser;
  }

  /**
   * Simula el logout
   * @returns {Promise<void>}
   */
  async logout() {
    await this._delay(300);
    this.currentUser = null;
  }

  /**
   * Obtiene el usuario actual simulado
   * @returns {Promise<User|null>} Usuario actual o null
   */
  async getCurrentUser() {
    await this._delay(200);
    return this.currentUser;
  }

  /**
   * Simula el registro de un nuevo usuario
   * @param {Object} userData - Datos del usuario
   * @returns {Promise<User>} Usuario registrado
   */
  async register(userData) {
    await this._delay(500);

    // Verificar si el email ya existe
    const emailExists = this.mockUsers.some((u) => u.email === userData.email);
    if (emailExists) {
      throw new Error('El email ya está registrado');
    }

    // Crear nuevo usuario
    const newUserData = {
      id: IdGenerator.generate(),
      email: userData.email,
      password: userData.password,
      name: userData.name,
      role: userData.role || 'student',
    };

    this.mockUsers.push(newUserData);
    this.currentUser = User.fromObject(newUserData);

    return this.currentUser;
  }

  /**
   * Simula delay de red
   * @param {number} ms - Milisegundos de delay
   * @returns {Promise<void>}
   * @private
   */
  _delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
