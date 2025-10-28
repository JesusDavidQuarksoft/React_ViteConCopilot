/**
 * Caso de Uso: Obtener Curso por ID
 * 
 * Propósito: Recuperar los detalles de un curso específico
 */
export class GetCourseByIdUseCase {
  /**
   * Constructor del caso de uso
   * @param {CourseRepository} courseRepository - Repositorio de cursos
   */
  constructor(courseRepository) {
    this.courseRepository = courseRepository;
  }

  /**
   * Ejecuta el caso de uso
   * @param {string} courseId - ID del curso a buscar
   * @returns {Promise<Course|null>} Curso encontrado o null
   */
  async execute(courseId) {
    if (!courseId) {
      throw new Error('El ID del curso es requerido');
    }

    return await this.courseRepository.findById(courseId);
  }
}
