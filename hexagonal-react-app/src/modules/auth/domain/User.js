import { Entity } from '../../../shared/domain/Entity.js';

/**
 * Entidad User (Usuario)
 * 
 * Propósito: Representa un usuario en el sistema con toda su información
 * Esta es la entidad principal del módulo de autenticación
 */
export class User extends Entity {
  /**
   * Constructor del usuario
   * @param {Object} params - Parámetros del usuario
   * @param {string} params.id - ID único del usuario
   * @param {string} params.email - Email del usuario
   * @param {string} params.name - Nombre completo del usuario
   * @param {string} params.role - Rol del usuario (admin, student, teacher)
   */
  constructor({ id, email, name, role = 'student' }) {
    super(id);
    this.email = email;
    this.name = name;
    this.role = role;
  }

  /**
   * Verifica si el usuario es administrador
   * @returns {boolean} True si es admin, false en caso contrario
   */
  isAdmin() {
    return this.role === 'admin';
  }

  /**
   * Verifica si el usuario es profesor
   * @returns {boolean} True si es teacher, false en caso contrario
   */
  isTeacher() {
    return this.role === 'teacher';
  }

  /**
   * Verifica si el usuario es estudiante
   * @returns {boolean} True si es student, false en caso contrario
   */
  isStudent() {
    return this.role === 'student';
  }

  /**
   * Convierte la entidad a un objeto plano
   * @returns {Object} Representación en objeto plano
   */
  toObject() {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      role: this.role,
    };
  }

  /**
   * Crea una instancia de User desde un objeto plano
   * @param {Object} data - Datos del usuario
   * @returns {User} Instancia de User
   */
  static fromObject(data) {
    return new User({
      id: data.id,
      email: data.email,
      name: data.name,
      role: data.role,
    });
  }
}
