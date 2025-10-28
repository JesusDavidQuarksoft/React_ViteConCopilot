/**
 * Puerto (Interfaz) del Repositorio de Cursos
 * 
 * Propósito: Define el contrato que deben cumplir todos los adaptadores
 * de cursos. Permite cambiar la implementación de persistencia sin
 * afectar la lógica de negocio.
 */
export class CourseRepository {
  /**
   * Obtiene todos los cursos
   * @returns {Promise<Course[]>} Lista de cursos
   */
  async findAll() {
    throw new Error('Método findAll() debe ser implementado');
  }

  /**
   * Obtiene un curso por su ID
   * @param {string} id - ID del curso
   * @returns {Promise<Course|null>} Curso encontrado o null
   */
  async findById(id) {
    throw new Error('Método findById() debe ser implementado');
  }

  /**
   * Obtiene cursos filtrados por categoría
   * @param {string} category - Categoría a filtrar
   * @returns {Promise<Course[]>} Lista de cursos filtrados
   */
  async findByCategory(category) {
    throw new Error('Método findByCategory() debe ser implementado');
  }

  /**
   * Crea un nuevo curso
   * @param {Object} courseData - Datos del curso a crear
   * @returns {Promise<Course>} Curso creado
   */
  async create(courseData) {
    throw new Error('Método create() debe ser implementado');
  }

  /**
   * Actualiza un curso existente
   * @param {string} id - ID del curso a actualizar
   * @param {Object} courseData - Datos actualizados del curso
   * @returns {Promise<Course>} Curso actualizado
   */
  async update(id, courseData) {
    throw new Error('Método update() debe ser implementado');
  }

  /**
   * Elimina un curso
   * @param {string} id - ID del curso a eliminar
   * @returns {Promise<void>}
   */
  async delete(id) {
    throw new Error('Método delete() debe ser implementado');
  }

  /**
   * Busca cursos por texto
   * @param {string} searchTerm - Término de búsqueda
   * @returns {Promise<Course[]>} Lista de cursos que coinciden
   */
  async search(searchTerm) {
    throw new Error('Método search() debe ser implementado');
  }
}
