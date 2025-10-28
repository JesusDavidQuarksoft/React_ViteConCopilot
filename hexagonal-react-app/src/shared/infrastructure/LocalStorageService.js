/**
 * Servicio de almacenamiento local
 * 
 * Propósito: Proporcionar una abstracción sobre localStorage
 * para facilitar el testing y permitir cambiar la implementación
 */
export class LocalStorageService {
  /**
   * Guarda un valor en localStorage
   * @param {string} key - Clave de almacenamiento
   * @param {any} value - Valor a guardar (será convertido a JSON)
   */
  set(key, value) {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error('Error guardando en localStorage:', error);
    }
  }

  /**
   * Obtiene un valor de localStorage
   * @param {string} key - Clave de almacenamiento
   * @returns {any|null} Valor deserializado o null si no existe
   */
  get(key) {
    try {
      const serializedValue = localStorage.getItem(key);
      if (serializedValue === null) return null;
      return JSON.parse(serializedValue);
    } catch (error) {
      console.error('Error leyendo de localStorage:', error);
      return null;
    }
  }

  /**
   * Elimina un valor de localStorage
   * @param {string} key - Clave de almacenamiento
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error eliminando de localStorage:', error);
    }
  }

  /**
   * Limpia todo el localStorage
   */
  clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error limpiando localStorage:', error);
    }
  }

  /**
   * Verifica si existe una clave en localStorage
   * @param {string} key - Clave a verificar
   * @returns {boolean} True si existe, false en caso contrario
   */
  has(key) {
    return localStorage.getItem(key) !== null;
  }
}
