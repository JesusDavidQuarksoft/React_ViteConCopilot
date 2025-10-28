import { CourseRepository } from '../domain/CourseRepository.js';
import { Course } from '../domain/Course.js';
import { IdGenerator } from '../../../shared/infrastructure/IdGenerator.js';

/**
 * Adaptador Mock del Repositorio de Cursos
 * 
 * Propósito: Proporcionar datos de prueba para desarrollo y testing
 * sin necesidad de persistencia o backend
 */
export class CourseMockAdapter extends CourseRepository {
  constructor() {
    super();
    
    // Cursos de prueba predefinidos
    this.mockCourses = [
      {
        id: '1',
        title: 'Introducción a JavaScript',
        description: 'Aprende los fundamentos de JavaScript desde cero. Cubre variables, funciones, objetos y más.',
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
        description: 'Domina React con hooks, context API, y patrones avanzados de diseño.',
        instructor: 'María García',
        duration: 60,
        level: 'advanced',
        price: 99.99,
        category: 'Programación',
        imageUrl: 'https://via.placeholder.com/400x200?text=React',
        isPublished: true,
      },
      {
        id: '3',
        title: 'Arquitectura Hexagonal',
        description: 'Aprende a diseñar aplicaciones usando arquitectura hexagonal y principios de clean code.',
        instructor: 'Jorge Martínez',
        duration: 35,
        level: 'intermediate',
        price: 79.99,
        category: 'Arquitectura',
        imageUrl: 'https://via.placeholder.com/400x200?text=Hexagonal',
        isPublished: true,
      },
      {
        id: '4',
        title: 'CSS y Diseño Responsive',
        description: 'Crea diseños web modernos y adaptables a cualquier dispositivo.',
        instructor: 'Ana López',
        duration: 30,
        level: 'beginner',
        price: 49.99,
        category: 'Diseño',
        imageUrl: 'https://via.placeholder.com/400x200?text=CSS',
        isPublished: true,
      },
      {
        id: '5',
        title: 'Node.js y Express',
        description: 'Construye APIs REST robustas con Node.js y Express.',
        instructor: 'Luis Fernández',
        duration: 50,
        level: 'intermediate',
        price: 89.99,
        category: 'Backend',
        imageUrl: 'https://via.placeholder.com/400x200?text=Node.js',
        isPublished: true,
      },
    ];
  }

  /**
   * Obtiene todos los cursos simulados
   * @returns {Promise<Course[]>} Lista de cursos
   */
  async findAll() {
    await this._delay(300);
    return this.mockCourses.map((data) => Course.fromObject(data));
  }

  /**
   * Busca un curso por ID
   * @param {string} id - ID del curso
   * @returns {Promise<Course|null>} Curso encontrado o null
   */
  async findById(id) {
    await this._delay(200);
    const courseData = this.mockCourses.find((c) => c.id === id);
    return courseData ? Course.fromObject(courseData) : null;
  }

  /**
   * Busca cursos por categoría
   * @param {string} category - Categoría a filtrar
   * @returns {Promise<Course[]>} Lista de cursos filtrados
   */
  async findByCategory(category) {
    await this._delay(300);
    const filtered = this.mockCourses.filter((c) => c.category === category);
    return filtered.map((data) => Course.fromObject(data));
  }

  /**
   * Crea un nuevo curso simulado
   * @param {Object} courseData - Datos del curso
   * @returns {Promise<Course>} Curso creado
   */
  async create(courseData) {
    await this._delay(400);
    
    const newCourse = {
      id: IdGenerator.generate(),
      ...courseData,
    };

    this.mockCourses.push(newCourse);
    return Course.fromObject(newCourse);
  }

  /**
   * Actualiza un curso existente
   * @param {string} id - ID del curso
   * @param {Object} courseData - Datos actualizados
   * @returns {Promise<Course>} Curso actualizado
   */
  async update(id, courseData) {
    await this._delay(400);
    
    const index = this.mockCourses.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error('Curso no encontrado');
    }

    this.mockCourses[index] = {
      ...this.mockCourses[index],
      ...courseData,
      id, // Mantener el ID original
    };

    return Course.fromObject(this.mockCourses[index]);
  }

  /**
   * Elimina un curso
   * @param {string} id - ID del curso a eliminar
   * @returns {Promise<void>}
   */
  async delete(id) {
    await this._delay(300);
    
    const index = this.mockCourses.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error('Curso no encontrado');
    }

    this.mockCourses.splice(index, 1);
  }

  /**
   * Busca cursos por término
   * @param {string} searchTerm - Término de búsqueda
   * @returns {Promise<Course[]>} Cursos que coinciden
   */
  async search(searchTerm) {
    await this._delay(300);
    
    const term = searchTerm.toLowerCase();
    const filtered = this.mockCourses.filter(
      (c) =>
        c.title.toLowerCase().includes(term) ||
        c.description.toLowerCase().includes(term) ||
        c.instructor.toLowerCase().includes(term) ||
        c.category.toLowerCase().includes(term)
    );

    return filtered.map((data) => Course.fromObject(data));
  }

  /**
   * Simula delay de red
   * @param {number} ms - Milisegundos de delay
   * @returns {Promise<void>}
   * @private
   */
  _delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
