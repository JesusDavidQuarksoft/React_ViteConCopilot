/**
 * Clase base para todas las entidades del dominio
 * 
 * Propósito: Proporcionar una estructura común para todas las entidades
 * con un identificador único
 */
export class Entity {
  /**
   * Constructor de la entidad
   * @param {string} id - Identificador único de la entidad
   */
  constructor(id) {
    this.id = id;
  }

  /**
   * Compara si dos entidades son iguales basándose en su ID
   * @param {Entity} entity - Entidad a comparar
   * @returns {boolean} True si son iguales, false en caso contrario
   */
  equals(entity) {
    if (!entity) return false;
    if (!(entity instanceof Entity)) return false;
    return this.id === entity.id;
  }
}
