/**
 * Clase base para Value Objects (Objetos de Valor)
 * 
 * Propósito: Los Value Objects son objetos inmutables que representan
 * conceptos del dominio sin identidad propia. Su igualdad se basa en
 * sus valores, no en su identidad.
 */
export class ValueObject {
  /**
   * Compara si dos value objects son iguales basándose en sus valores
   * @param {ValueObject} vo - Value Object a comparar
   * @returns {boolean} True si son iguales, false en caso contrario
   */
  equals(vo) {
    if (!vo) return false;
    if (vo.constructor.name !== this.constructor.name) return false;
    
    return JSON.stringify(this) === JSON.stringify(vo);
  }
}
