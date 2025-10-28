import { ValueObject } from '../../../shared/domain/ValueObject.js';
import { DomainError } from '../../../shared/domain/DomainError.js';

/**
 * Value Object Email
 * 
 * Propósito: Encapsular la validación y lógica relacionada con emails
 * Asegura que solo se creen emails válidos
 */
export class Email extends ValueObject {
  /**
   * Constructor del Email
   * @param {string} value - Dirección de email
   * @throws {DomainError} Si el email no es válido
   */
  constructor(value) {
    super();
    this.validate(value);
    this.value = value;
  }

  /**
   * Valida que el email tenga un formato correcto
   * @param {string} email - Email a validar
   * @throws {DomainError} Si el email no es válido
   */
  validate(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      throw new DomainError('El email es requerido');
    }

    if (!emailRegex.test(email)) {
      throw new DomainError('El formato del email no es válido');
    }
  }

  /**
   * Obtiene el valor del email
   * @returns {string} Valor del email
   */
  toString() {
    return this.value;
  }
}
