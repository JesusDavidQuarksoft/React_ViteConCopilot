import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Loading } from '../components/Loading';
import './CourseDetailPage.css';

/**
 * Página de Detalle de Curso
 * 
 * Propósito: Mostrar la información completa de un curso específico
 * 
 * @param {Object} props - Propiedades del componente
 * @param {Course|null} props.course - Curso seleccionado
 * @param {boolean} props.loading - Si está cargando
 * @param {Function} props.onLoadCourse - Función para cargar el curso
 */
export function CourseDetailPage({ course, loading, onLoadCourse }) {
  const { id } = useParams();
  const navigate = useNavigate();

  /**
   * Carga el curso al montar el componente
   */
  useEffect(() => {
    if (id) {
      onLoadCourse(id);
    }
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!course) {
    return (
      <div className="course-detail-page">
        <div className="course-detail-page__container">
          <p>Curso no encontrado</p>
          <button onClick={() => navigate('/courses')}>
            Volver a Cursos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="course-detail-page">
      <div className="course-detail-page__container">
        <button 
          className="course-detail-page__back"
          onClick={() => navigate('/courses')}
        >
          ← Volver a Cursos
        </button>

        <img 
          src={course.imageUrl} 
          alt={course.title}
          className="course-detail-page__image"
        />

        <h1 className="course-detail-page__title">{course.title}</h1>
        
        <div className="course-detail-page__meta">
          <span>👨‍🏫 {course.instructor}</span>
          <span>📊 {course.getLevelLabel()}</span>
          <span>⏱️ {course.duration} horas</span>
          <span>📂 {course.category}</span>
        </div>

        <div className="course-detail-page__price">
          {course.isFree() ? (
            <span className="price--free">¡Gratis!</span>
          ) : (
            <span className="price--paid">${course.price}</span>
          )}
        </div>

        <div className="course-detail-page__description">
          <h2>Descripción</h2>
          <p>{course.description}</p>
        </div>

        <button className="course-detail-page__enroll">
          Inscribirse al Curso
        </button>
      </div>
    </div>
  );
}
