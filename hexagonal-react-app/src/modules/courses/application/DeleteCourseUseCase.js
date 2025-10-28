/**
 * Caso de Uso: Eliminar Curso
 * 
 * Propósito: Orquestar la eliminación de un curso
 */
export class DeleteCourseUseCase {
  /**
   * Constructor del caso de uso
   * @param {CourseRepository} courseRepository - Repositorio de cursos
   */
  constructor(courseRepository) {
    this.courseRepository = courseRepository;
  }

  /**
   * Ejecuta el caso de uso de eliminación
   * @param {string} courseId - ID del curso a eliminar
   * @returns {Promise<void>}
   */
  async execute(courseId) {
    if (!courseId) {
      throw new Error('El ID del curso es requerido');
    }

    // Verificar que el curso existe
    const existingCourse = await this.courseRepository.findById(courseId);
    if (!existingCourse) {
      throw new Error('El curso no existe');
    }

    await this.courseRepository.delete(courseId);
  }
}
