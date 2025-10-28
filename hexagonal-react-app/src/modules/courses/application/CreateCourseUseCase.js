/**
 * Caso de Uso: Crear Curso
 * 
 * Propósito: Orquestar la creación de un nuevo curso
 */
export class CreateCourseUseCase {
  /**
   * Constructor del caso de uso
   * @param {CourseRepository} courseRepository - Repositorio de cursos
   */
  constructor(courseRepository) {
    this.courseRepository = courseRepository;
  }

  /**
   * Ejecuta el caso de uso de creación
   * @param {Object} courseData - Datos del curso a crear
   * @returns {Promise<Course>} Curso creado
   */
  async execute(courseData) {
    // Validaciones básicas
    if (!courseData.title || courseData.title.trim() === '') {
      throw new Error('El título del curso es requerido');
    }

    if (!courseData.description || courseData.description.trim() === '') {
      throw new Error('La descripción del curso es requerida');
    }

    if (!courseData.instructor || courseData.instructor.trim() === '') {
      throw new Error('El instructor del curso es requerido');
    }

    return await this.courseRepository.create(courseData);
  }
}
