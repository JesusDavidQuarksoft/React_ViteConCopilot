import { CourseRepository } from '../domain/CourseRepository.js';
import { Course } from '../domain/Course.js';
import { LocalStorageService } from '../../../shared/infrastructure/LocalStorageService.js';
import { IdGenerator } from '../../../shared/infrastructure/IdGenerator.js';

/**
 * Adaptador de Cursos usando LocalStorage
 * 
 * Propósito: Implementar persistencia de cursos en localStorage
 * Útil para desarrollo sin backend
 */
export class CourseLocalStorageAdapter extends CourseRepository {
  constructor() {
    super();
    this.storage = new LocalStorageService();
    this.COURSES_KEY = 'courses';
    
    // Inicializar con datos por defecto si no existen
    if (!this.storage.has(this.COURSES_KEY)) {
      this._initializeDefaultCourses();
    }
  }

  /**
   * Obtiene todos los cursos de localStorage
   * @returns {Promise<Course[]>} Lista de cursos
   */
  async findAll() {
    const coursesData = this.storage.get(this.COURSES_KEY) || [];
    return coursesData.map((data) => Course.fromObject(data));
  }

  /**
   * Busca un curso por ID en localStorage
   * @param {string} id - ID del curso
   * @returns {Promise<Course|null>} Curso encontrado o null
   */
  async findById(id) {
    const coursesData = this.storage.get(this.COURSES_KEY) || [];
    const courseData = coursesData.find((c) => c.id === id);
    return courseData ? Course.fromObject(courseData) : null;
  }

  /**
   * Busca cursos por categoría
   * @param {string} category - Categoría a filtrar
   * @returns {Promise<Course[]>} Lista de cursos filtrados
   */
  async findByCategory(category) {
    const coursesData = this.storage.get(this.COURSES_KEY) || [];
    const filtered = coursesData.filter((c) => c.category === category);
    return filtered.map((data) => Course.fromObject(data));
  }

  /**
   * Crea un nuevo curso en localStorage
   * @param {Object} courseData - Datos del curso
   * @returns {Promise<Course>} Curso creado
   */
  async create(courseData) {
    const coursesData = this.storage.get(this.COURSES_KEY) || [];
    
    const newCourse = {
      id: IdGenerator.generate(),
      ...courseData,
    };

    coursesData.push(newCourse);
    this.storage.set(this.COURSES_KEY, coursesData);

    return Course.fromObject(newCourse);
  }

  /**
   * Actualiza un curso en localStorage
   * @param {string} id - ID del curso
   * @param {Object} courseData - Datos actualizados
   * @returns {Promise<Course>} Curso actualizado
   */
  async update(id, courseData) {
    const coursesData = this.storage.get(this.COURSES_KEY) || [];
    const index = coursesData.findIndex((c) => c.id === id);

    if (index === -1) {
      throw new Error('Curso no encontrado');
    }

    coursesData[index] = {
      ...coursesData[index],
      ...courseData,
      id, // Mantener el ID original
    };

    this.storage.set(this.COURSES_KEY, coursesData);
    return Course.fromObject(coursesData[index]);
  }

  /**
   * Elimina un curso de localStorage
   * @param {string} id - ID del curso a eliminar
   * @returns {Promise<void>}
   */
  async delete(id) {
    const coursesData = this.storage.get(this.COURSES_KEY) || [];
    const filtered = coursesData.filter((c) => c.id !== id);

    if (filtered.length === coursesData.length) {
      throw new Error('Curso no encontrado');
    }

    this.storage.set(this.COURSES_KEY, filtered);
  }

  /**
   * Busca cursos por término
   * @param {string} searchTerm - Término de búsqueda
   * @returns {Promise<Course[]>} Cursos que coinciden
   */
  async search(searchTerm) {
    const coursesData = this.storage.get(this.COURSES_KEY) || [];
    const term = searchTerm.toLowerCase();
    
    const filtered = coursesData.filter(
      (c) =>
        c.title.toLowerCase().includes(term) ||
        c.description.toLowerCase().includes(term) ||
        c.instructor.toLowerCase().includes(term) ||
        c.category.toLowerCase().includes(term)
    );

    return filtered.map((data) => Course.fromObject(data));
  }

  /**
   * Inicializa cursos por defecto
   * @private
   */
  _initializeDefaultCourses() {
    const defaultCourses = [
      {
        id: '1',
        title: 'Introducción a JavaScript',
        description: 'Aprende los fundamentos de JavaScript desde cero.',
        instructor: 'Carlos Pérez',
        duration: 40,
        level: 'beginner',
        price: 0,
        category: 'Programación',
        imageUrl: 'https://via.placeholder.com/400x200?text=JavaScript',
        isPublished: true,
      },
      {
        id: '2',
        title: 'React Avanzado',
        description: 'Domina React con hooks y context API.',
        instructor: 'María García',
        duration: 60,
        level: 'advanced',
        price: 99.99,
        category: 'Programación',
        imageUrl: 'https://via.placeholder.com/400x200?text=React',
        isPublished: true,
      },
    ];

    this.storage.set(this.COURSES_KEY, defaultCourses);
  }
}
