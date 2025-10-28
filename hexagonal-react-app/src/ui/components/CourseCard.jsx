import './CourseCard.css';

/**
 * Componente de Tarjeta de Curso
 * 
 * Propósito: Mostrar la información de un curso en formato de tarjeta
 * 
 * @param {Object} props - Propiedades del componente
 * @param {Course} props.course - Curso a mostrar
 * @param {Function} props.onClick - Función a ejecutar al hacer click
 */
export function CourseCard({ course, onClick }) {
  return (
    <div className="course-card" onClick={onClick}>
      <img 
        src={course.imageUrl} 
        alt={course.title}
        className="course-card__image"
      />
      <div className="course-card__content">
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__instructor">
          Por: {course.instructor}
        </p>
        <p className="course-card__description">
          {course.description.substring(0, 100)}...
        </p>
        <div className="course-card__footer">
          <span className="course-card__level">
            {course.getLevelLabel()}
          </span>
          <span className="course-card__duration">
            {course.duration}h
          </span>
          <span className="course-card__price">
            {course.isFree() ? 'Gratis' : `$${course.price}`}
          </span>
        </div>
      </div>
    </div>
  );
}
