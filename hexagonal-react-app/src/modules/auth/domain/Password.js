import { ValueObject } from '../../../shared/domain/ValueObject.js';
import { DomainError } from '../../../shared/domain/DomainError.js';

/**
 * Value Object Password
 * 
 * Propósito: Encapsular la validación de contraseñas
 * Asegura que las contraseñas cumplan con requisitos mínimos de seguridad
 */
export class Password extends ValueObject {
  /**
   * Constructor del Password
   * @param {string} value - Contraseña en texto plano
   * @throws {DomainError} Si la contraseña no cumple los requisitos
   */
  constructor(value) {
    super();
    this.validate(value);
    this.value = value;
  }

  /**
   * Valida que la contraseña cumpla los requisitos de seguridad
   * @param {string} password - Contraseña a validar
   * @throws {DomainError} Si la contraseña no es válida
   */
  validate(password) {
    if (!password) {
      throw new DomainError('La contraseña es requerida');
    }

    if (password.length < 6) {
      throw new DomainError('La contraseña debe tener al menos 6 caracteres');
    }

    // Aquí puedes agregar más validaciones según tus requisitos
    // Por ejemplo: mayúsculas, minúsculas, números, caracteres especiales
  }

  /**
   * Obtiene el valor de la contraseña
   * @returns {string} Valor de la contraseña
   */
  toString() {
    return this.value;
  }
}
