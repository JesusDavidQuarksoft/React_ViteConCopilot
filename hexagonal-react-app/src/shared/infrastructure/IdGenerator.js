/**
 * Generador de IDs únicos
 * 
 * Propósito: Proporcionar identificadores únicos para las entidades
 * de forma simple (en producción se recomienda usar UUID)
 */
export class IdGenerator {
  /**
   * Genera un ID único simple basado en timestamp y random
   * @returns {string} ID único generado
   */
  static generate() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
