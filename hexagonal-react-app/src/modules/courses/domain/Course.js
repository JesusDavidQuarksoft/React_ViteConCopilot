import { Entity } from '../../../shared/domain/Entity.js';

/**
 * Entidad Course (Curso)
 * 
 * Propósito: Representa un curso en el sistema con toda su información
 * Esta es la entidad principal del módulo de cursos
 */
export class Course extends Entity {
  /**
   * Constructor del curso
   * @param {Object} params - Parámetros del curso
   * @param {string} params.id - ID único del curso
   * @param {string} params.title - Título del curso
   * @param {string} params.description - Descripción del curso
   * @param {string} params.instructor - Nombre del instructor
   * @param {number} params.duration - Duración en horas
   * @param {string} params.level - Nivel del curso (beginner, intermediate, advanced)
   * @param {number} params.price - Precio del curso
   * @param {string} params.category - Categoría del curso
   * @param {string} params.imageUrl - URL de la imagen del curso
   * @param {boolean} params.isPublished - Si el curso está publicado
   */
  constructor({
    id,
    title,
    description,
    instructor,
    duration,
    level = 'beginner',
    price = 0,
    category,
    imageUrl = '',
    isPublished = false,
  }) {
    super(id);
    this.title = title;
    this.description = description;
    this.instructor = instructor;
    this.duration = duration;
    this.level = level;
    this.price = price;
    this.category = category;
    this.imageUrl = imageUrl;
    this.isPublished = isPublished;
  }

  /**
   * Verifica si el curso es gratuito
   * @returns {boolean} True si es gratis, false en caso contrario
   */
  isFree() {
    return this.price === 0;
  }

  /**
   * Verifica si el curso está publicado
   * @returns {boolean} True si está publicado
   */
  isAvailable() {
    return this.isPublished;
  }

  /**
   * Obtiene el nivel del curso en español
   * @returns {string} Nivel traducido
   */
  getLevelLabel() {
    const levels = {
      beginner: 'Principiante',
      intermediate: 'Intermedio',
      advanced: 'Avanzado',
    };
    return levels[this.level] || this.level;
  }

  /**
   * Convierte la entidad a un objeto plano
   * @returns {Object} Representación en objeto plano
   */
  toObject() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      instructor: this.instructor,
      duration: this.duration,
      level: this.level,
      price: this.price,
      category: this.category,
      imageUrl: this.imageUrl,
      isPublished: this.isPublished,
    };
  }

  /**
   * Crea una instancia de Course desde un objeto plano
   * @param {Object} data - Datos del curso
   * @returns {Course} Instancia de Course
   */
  static fromObject(data) {
    return new Course({
      id: data.id,
      title: data.title,
      description: data.description,
      instructor: data.instructor,
      duration: data.duration,
      level: data.level,
      price: data.price,
      category: data.category,
      imageUrl: data.imageUrl,
      isPublished: data.isPublished,
    });
  }
}
