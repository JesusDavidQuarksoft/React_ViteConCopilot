import { useState, useEffect } from 'react';

/**
 * Hook personalizado para gestionar cursos
 * 
 * Propósito: Proporcionar una interfaz React para los casos de uso de cursos
 * Maneja el estado de los cursos y expone métodos CRUD
 * 
 * @param {GetAllCoursesUseCase} getAllCoursesUseCase - Caso de uso para obtener todos los cursos
 * @param {GetCourseByIdUseCase} getCourseByIdUseCase - Caso de uso para obtener un curso
 * @param {CreateCourseUseCase} createCourseUseCase - Caso de uso para crear curso
 * @param {UpdateCourseUseCase} updateCourseUseCase - Caso de uso para actualizar curso
 * @param {DeleteCourseUseCase} deleteCourseUseCase - Caso de uso para eliminar curso
 * @param {SearchCoursesUseCase} searchCoursesUseCase - Caso de uso para buscar cursos
 */
export function useCourses(
  getAllCoursesUseCase,
  getCourseByIdUseCase,
  createCourseUseCase,
  updateCourseUseCase,
  deleteCourseUseCase,
  searchCoursesUseCase
) {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Carga todos los cursos
   */
  const loadCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      const allCourses = await getAllCoursesUseCase.execute();
      setCourses(allCourses);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Carga un curso específico por ID
   * @param {string} courseId - ID del curso
   */
  const loadCourse = async (courseId) => {
    try {
      setLoading(true);
      setError(null);
      const course = await getCourseByIdUseCase.execute(courseId);
      setSelectedCourse(course);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Crea un nuevo curso
   * @param {Object} courseData - Datos del curso
   * @returns {Promise<boolean>} True si se creó exitosamente
   */
  const createCourse = async (courseData) => {
    try {
      setLoading(true);
      setError(null);
      await createCourseUseCase.execute(courseData);
      await loadCourses(); // Recargar la lista
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Actualiza un curso existente
   * @param {string} courseId - ID del curso
   * @param {Object} courseData - Datos actualizados
   * @returns {Promise<boolean>} True si se actualizó exitosamente
   */
  const updateCourse = async (courseId, courseData) => {
    try {
      setLoading(true);
      setError(null);
      await updateCourseUseCase.execute(courseId, courseData);
      await loadCourses(); // Recargar la lista
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Elimina un curso
   * @param {string} courseId - ID del curso a eliminar
   * @returns {Promise<boolean>} True si se eliminó exitosamente
   */
  const deleteCourse = async (courseId) => {
    try {
      setLoading(true);
      setError(null);
      await deleteCourseUseCase.execute(courseId);
      await loadCourses(); // Recargar la lista
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Busca cursos por término
   * @param {string} searchTerm - Término de búsqueda
   */
  const searchCourses = async (searchTerm) => {
    try {
      setLoading(true);
      setError(null);
      const results = await searchCoursesUseCase.execute(searchTerm);
      setCourses(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    courses,
    selectedCourse,
    loading,
    error,
    loadCourses,
    loadCourse,
    createCourse,
    updateCourse,
    deleteCourse,
    searchCourses,
  };
}
