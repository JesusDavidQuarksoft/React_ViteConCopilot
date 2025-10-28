import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseCard } from '../components/CourseCard';
import { Loading } from '../components/Loading';
import './CoursesPage.css';

/**
 * Página de Listado de Cursos
 * 
 * Propósito: Mostrar todos los cursos disponibles
 * 
 * @param {Object} props - Propiedades del componente
 * @param {Course[]} props.courses - Lista de cursos
 * @param {boolean} props.loading - Si está cargando
 * @param {Function} props.onLoadCourses - Función para cargar cursos
 */
export function CoursesPage({ courses, loading, onLoadCourses }) {
  const navigate = useNavigate();

  /**
   * Carga los cursos al montar el componente
   */
  useEffect(() => {
    onLoadCourses();
  }, []);

  /**
   * Navega al detalle del curso
   */
  const handleCourseClick = (courseId) => {
    navigate(`/courses/${courseId}`);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="courses-page">
      <div className="courses-page__container">
        <h1 className="courses-page__title">Cursos Disponibles</h1>
        
        {courses.length === 0 ? (
          <p className="courses-page__empty">
            No hay cursos disponibles en este momento.
          </p>
        ) : (
          <div className="courses-page__grid">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onClick={() => handleCourseClick(course.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
