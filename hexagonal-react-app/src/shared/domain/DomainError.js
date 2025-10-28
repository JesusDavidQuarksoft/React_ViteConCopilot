/**
 * Clase personalizada para errores del dominio
 * 
 * Propósito: Representar errores específicos de la lógica de negocio
 * que son diferentes de los errores técnicos
 */
export class DomainError extends Error {
  /**
   * Constructor del error de dominio
   * @param {string} message - Mensaje descriptivo del error
   */
  constructor(message) {
    super(message);
    this.name = 'DomainError';
  }
}
