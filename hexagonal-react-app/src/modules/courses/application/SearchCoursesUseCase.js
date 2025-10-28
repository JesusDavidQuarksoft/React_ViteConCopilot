/**
 * Caso de Uso: Buscar Cursos
 * 
 * Propósito: Buscar cursos por término de búsqueda
 */
export class SearchCoursesUseCase {
  /**
   * Constructor del caso de uso
   * @param {CourseRepository} courseRepository - Repositorio de cursos
   */
  constructor(courseRepository) {
    this.courseRepository = courseRepository;
  }

  /**
   * Ejecuta el caso de uso de búsqueda
   * @param {string} searchTerm - Término de búsqueda
   * @returns {Promise<Course[]>} Lista de cursos que coinciden
   */
  async execute(searchTerm) {
    if (!searchTerm || searchTerm.trim() === '') {
      // Si no hay término, devolver todos
      return await this.courseRepository.findAll();
    }

    return await this.courseRepository.search(searchTerm.trim());
  }
}
