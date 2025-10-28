import { AuthRepository } from '../domain/AuthRepository.js';
import { User } from '../domain/User.js';
import { LocalStorageService } from '../../../shared/infrastructure/LocalStorageService.js';
import { IdGenerator } from '../../../shared/infrastructure/IdGenerator.js';

/**
 * Adaptador de Autenticación usando LocalStorage
 * 
 * Propósito: Implementar el puerto AuthRepository usando localStorage
 * como mecanismo de persistencia. Útil para desarrollo y testing.
 * 
 * Nota: En producción, este adaptador se reemplazaría por uno que
 * use una API real (AuthApiAdapter)
 */
export class AuthLocalStorageAdapter extends AuthRepository {
  constructor() {
    super();
    this.storage = new LocalStorageService();
    this.CURRENT_USER_KEY = 'current_user';
    this.USERS_KEY = 'users';
  }

  /**
   * Inicia sesión verificando credenciales en localStorage
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<User>} Usuario autenticado
   * @throws {Error} Si las credenciales son inválidas
   */
  async login(email, password) {
    const users = this.storage.get(this.USERS_KEY) || [];
    
    const userData = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!userData) {
      throw new Error('Credenciales inválidas');
    }

    const user = User.fromObject(userData);
    
    // Guardar usuario actual (sin la contraseña)
    this.storage.set(this.CURRENT_USER_KEY, user.toObject());

    return user;
  }

  /**
   * Cierra la sesión eliminando el usuario actual
   * @returns {Promise<void>}
   */
  async logout() {
    this.storage.remove(this.CURRENT_USER_KEY);
  }

  /**
   * Obtiene el usuario actualmente autenticado
   * @returns {Promise<User|null>} Usuario actual o null
   */
  async getCurrentUser() {
    const userData = this.storage.get(this.CURRENT_USER_KEY);
    
    if (!userData) {
      return null;
    }

    return User.fromObject(userData);
  }

  /**
   * Registra un nuevo usuario en localStorage
   * @param {Object} userData - Datos del usuario
   * @returns {Promise<User>} Usuario creado
   * @throws {Error} Si el email ya está registrado
   */
  async register(userData) {
    const users = this.storage.get(this.USERS_KEY) || [];
    
    // Verificar si el email ya existe
    const emailExists = users.some((u) => u.email === userData.email);
    if (emailExists) {
      throw new Error('El email ya está registrado');
    }

    // Crear nuevo usuario
    const newUser = {
      id: IdGenerator.generate(),
      email: userData.email,
      password: userData.password, // En producción esto debería estar hasheado
      name: userData.name,
      role: userData.role || 'student',
    };

    // Guardar en la lista de usuarios
    users.push(newUser);
    this.storage.set(this.USERS_KEY, users);

    // Crear entidad User (sin password)
    const user = new User({
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
    });

    // Auto-login después del registro
    this.storage.set(this.CURRENT_USER_KEY, user.toObject());

    return user;
  }
}
