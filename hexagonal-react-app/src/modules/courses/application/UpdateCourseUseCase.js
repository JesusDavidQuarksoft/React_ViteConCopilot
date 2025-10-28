/**
 * Caso de Uso: Actualizar Curso
 * 
 * Propósito: Orquestar la actualización de un curso existente
 */
export class UpdateCourseUseCase {
  /**
   * Constructor del caso de uso
   * @param {CourseRepository} courseRepository - Repositorio de cursos
   */
  constructor(courseRepository) {
    this.courseRepository = courseRepository;
  }

  /**
   * Ejecuta el caso de uso de actualización
   * @param {string} courseId - ID del curso a actualizar
   * @param {Object} courseData - Datos actualizados del curso
   * @returns {Promise<Course>} Curso actualizado
   */
  async execute(courseId, courseData) {
    if (!courseId) {
      throw new Error('El ID del curso es requerido');
    }

    // Verificar que el curso existe
    const existingCourse = await this.courseRepository.findById(courseId);
    if (!existingCourse) {
      throw new Error('El curso no existe');
    }

    return await this.courseRepository.update(courseId, courseData);
  }
}
