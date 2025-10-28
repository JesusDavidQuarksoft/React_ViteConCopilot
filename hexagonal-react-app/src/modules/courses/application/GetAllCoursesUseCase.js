/**
 * Caso de Uso: Obtener Todos los Cursos
 * 
 * Propósito: Recuperar la lista completa de cursos disponibles
 */
export class GetAllCoursesUseCase {
  /**
   * Constructor del caso de uso
   * @param {CourseRepository} courseRepository - Repositorio de cursos
   */
  constructor(courseRepository) {
    this.courseRepository = courseRepository;
  }

  /**
   * Ejecuta el caso de uso
   * @returns {Promise<Course[]>} Lista de cursos
   */
  async execute() {
    return await this.courseRepository.findAll();
  }
}
