# 🔧 Ejemplos Prácticos - Cómo Extender la Aplicación

## 📝 Ejemplo 1: Agregar un Nuevo Módulo (Enrollment - Inscripciones)

### Paso 1: Crear la estructura del módulo

```
src/modules/enrollment/
├── domain/
│   ├── Enrollment.js
│   └── EnrollmentRepository.js
├── application/
│   ├── EnrollUserToCourseUseCase.js
│   └── GetUserEnrollmentsUseCase.js
└── infrastructure/
    └── EnrollmentMockAdapter.js
```

### Paso 2: Crear la Entidad (Domain)

**src/modules/enrollment/domain/Enrollment.js**

```javascript
import { Entity } from '../../../shared/domain/Entity.js';

/**
 * Entidad Enrollment (Inscripción)
 * Representa la inscripción de un usuario a un curso
 */
export class Enrollment extends Entity {
  constructor({ id, userId, courseId, enrolledAt, status = 'active' }) {
    super(id);
    this.userId = userId;
    this.courseId = courseId;
    this.enrolledAt = enrolledAt;
    this.status = status; // active, completed, cancelled
  }

  /**
   * Verifica si la inscripción está activa
   */
  isActive() {
    return this.status === 'active';
  }

  /**
   * Marca la inscripción como completada
   */
  complete() {
    this.status = 'completed';
  }

  toObject() {
    return {
      id: this.id,
      userId: this.userId,
      courseId: this.courseId,
      enrolledAt: this.enrolledAt,
      status: this.status,
    };
  }

  static fromObject(data) {
    return new Enrollment({
      id: data.id,
      userId: data.userId,
      courseId: data.courseId,
      enrolledAt: data.enrolledAt,
      status: data.status,
    });
  }
}
```

### Paso 3: Crear el Puerto (Domain)

**src/modules/enrollment/domain/EnrollmentRepository.js**

```javascript
/**
 * Puerto del Repositorio de Inscripciones
 */
export class EnrollmentRepository {
  async enrollUserToCourse(userId, courseId) {
    throw new Error('Método enrollUserToCourse() debe ser implementado');
  }

  async getUserEnrollments(userId) {
    throw new Error('Método getUserEnrollments() debe ser implementado');
  }

  async cancelEnrollment(enrollmentId) {
    throw new Error('Método cancelEnrollment() debe ser implementado');
  }
}
```

### Paso 4: Crear Caso de Uso (Application)

**src/modules/enrollment/application/EnrollUserToCourseUseCase.js**

```javascript
/**
 * Caso de Uso: Inscribir Usuario a Curso
 */
export class EnrollUserToCourseUseCase {
  constructor(enrollmentRepository, courseRepository) {
    this.enrollmentRepository = enrollmentRepository;
    this.courseRepository = courseRepository;
  }

  async execute(userId, courseId) {
    // Validar que el curso existe
    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new Error('El curso no existe');
    }

    // Verificar que el curso está disponible
    if (!course.isAvailable()) {
      throw new Error('El curso no está disponible');
    }

    // Realizar la inscripción
    const enrollment = await this.enrollmentRepository.enrollUserToCourse(
      userId,
      courseId
    );

    return enrollment;
  }
}
```

### Paso 5: Crear Adaptador (Infrastructure)

**src/modules/enrollment/infrastructure/EnrollmentMockAdapter.js**

```javascript
import { EnrollmentRepository } from '../domain/EnrollmentRepository.js';
import { Enrollment } from '../domain/Enrollment.js';
import { IdGenerator } from '../../../shared/infrastructure/IdGenerator.js';

export class EnrollmentMockAdapter extends EnrollmentRepository {
  constructor() {
    super();
    this.enrollments = [];
  }

  async enrollUserToCourse(userId, courseId) {
    // Verificar si ya está inscrito
    const existing = this.enrollments.find(
      (e) => e.userId === userId && e.courseId === courseId
    );

    if (existing) {
      throw new Error('Ya estás inscrito en este curso');
    }

    const newEnrollment = {
      id: IdGenerator.generate(),
      userId,
      courseId,
      enrolledAt: new Date().toISOString(),
      status: 'active',
    };

    this.enrollments.push(newEnrollment);
    return Enrollment.fromObject(newEnrollment);
  }

  async getUserEnrollments(userId) {
    const userEnrollments = this.enrollments.filter(
      (e) => e.userId === userId
    );
    return userEnrollments.map((e) => Enrollment.fromObject(e));
  }

  async cancelEnrollment(enrollmentId) {
    const enrollment = this.enrollments.find((e) => e.id === enrollmentId);
    if (!enrollment) {
      throw new Error('Inscripción no encontrada');
    }
    enrollment.status = 'cancelled';
  }
}
```

### Paso 6: Registrar en Dependencies

**src/config/dependencies.js**

```javascript
// Importar nuevo módulo
import { EnrollmentMockAdapter } from '../modules/enrollment/infrastructure/EnrollmentMockAdapter.js';
import { EnrollUserToCourseUseCase } from '../modules/enrollment/application/EnrollUserToCourseUseCase.js';

// Crear adaptador
const enrollmentRepository = new EnrollmentMockAdapter();

// Crear casos de uso
export const enrollmentUseCases = {
  enrollUserToCourse: new EnrollUserToCourseUseCase(
    enrollmentRepository,
    courseRepository
  ),
  // ... más casos de uso
};
```

### Paso 7: Crear Custom Hook

**src/ui/hooks/useEnrollment.js**

```javascript
import { useState } from 'react';

export function useEnrollment(enrollUserToCourseUseCase) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const enroll = async (userId, courseId) => {
    try {
      setLoading(true);
      setError(null);
      await enrollUserToCourseUseCase.execute(userId, courseId);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { enroll, loading, error };
}
```

### Paso 8: Usar en Componente

**En CourseDetailPage.jsx**

```javascript
import { useEnrollment } from '../hooks/useEnrollment';
import { enrollmentUseCases } from '../../config/dependencies';

export function CourseDetailPage({ course, user }) {
  const { enroll, loading, error } = useEnrollment(
    enrollmentUseCases.enrollUserToCourse
  );

  const handleEnroll = async () => {
    const success = await enroll(user.id, course.id);
    if (success) {
      alert('¡Inscripción exitosa!');
    }
  };

  return (
    <div>
      {/* ... resto del componente */}
      <button onClick={handleEnroll} disabled={loading}>
        {loading ? 'Inscribiendo...' : 'Inscribirse al Curso'}
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
```

---

## 📝 Ejemplo 2: Agregar Validación Compleja (Value Object)

### Crear un Value Object para Calificaciones

**src/modules/courses/domain/Rating.js**

```javascript
import { ValueObject } from '../../../shared/domain/ValueObject.js';
import { DomainError } from '../../../shared/domain/DomainError.js';

/**
 * Value Object Rating (Calificación)
 * Asegura que las calificaciones estén en el rango válido
 */
export class Rating extends ValueObject {
  constructor(value) {
    super();
    this.validate(value);
    this.value = value;
  }

  validate(rating) {
    if (rating === null || rating === undefined) {
      throw new DomainError('La calificación es requerida');
    }

    const numRating = Number(rating);

    if (isNaN(numRating)) {
      throw new DomainError('La calificación debe ser un número');
    }

    if (numRating < 1 || numRating > 5) {
      throw new DomainError('La calificación debe estar entre 1 y 5');
    }
  }

  /**
   * Obtiene el valor numérico
   */
  toNumber() {
    return this.value;
  }

  /**
   * Obtiene representación en estrellas
   */
  toStars() {
    return '⭐'.repeat(Math.round(this.value));
  }

  toString() {
    return this.value.toString();
  }
}

// Uso en Course entity:
// this.rating = new Rating(4.5);
// console.log(course.rating.toStars()); // ⭐⭐⭐⭐⭐
```

---

## 📝 Ejemplo 3: Agregar Paginación

### Modificar GetAllCoursesUseCase

**src/modules/courses/application/GetAllCoursesUseCase.js**

```javascript
/**
 * Caso de Uso con Paginación
 */
export class GetAllCoursesUseCase {
  constructor(courseRepository) {
    this.courseRepository = courseRepository;
  }

  /**
   * Ejecuta con paginación
   * @param {Object} options - Opciones de paginación
   * @param {number} options.page - Página actual (default: 1)
   * @param {number} options.limit - Cursos por página (default: 10)
   */
  async execute(options = {}) {
    const { page = 1, limit = 10 } = options;

    // Obtener todos los cursos
    const allCourses = await this.courseRepository.findAll();

    // Calcular paginación
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedCourses = allCourses.slice(startIndex, endIndex);

    return {
      courses: paginatedCourses,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(allCourses.length / limit),
        totalCourses: allCourses.length,
        hasNext: endIndex < allCourses.length,
        hasPrev: page > 1,
      },
    };
  }
}
```

### Usar en el Hook

**src/ui/hooks/useCourses.js**

```javascript
export function useCourses(getAllCoursesUseCase, /* ... */) {
  const [courses, setCourses] = useState([]);
  const [pagination, setPagination] = useState(null);

  const loadCourses = async (page = 1, limit = 10) => {
    try {
      setLoading(true);
      const result = await getAllCoursesUseCase.execute({ page, limit });
      setCourses(result.courses);
      setPagination(result.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    courses,
    pagination,
    loadCourses,
    // ...
  };
}
```

---

## 📝 Ejemplo 4: Agregar Caché

### Crear Adaptador con Caché

**src/modules/courses/infrastructure/CourseCachedAdapter.js**

```javascript
import { CourseRepository } from '../domain/CourseRepository.js';

/**
 * Adaptador con Caché en Memoria
 * Envuelve otro adaptador y agrega caché
 */
export class CourseCachedAdapter extends CourseRepository {
  constructor(baseAdapter, cacheDuration = 60000) {
    super();
    this.baseAdapter = baseAdapter;
    this.cache = new Map();
    this.cacheDuration = cacheDuration; // 60 segundos
  }

  async findAll() {
    const cacheKey = 'all_courses';
    
    // Verificar si existe en caché y es válido
    if (this._isCacheValid(cacheKey)) {
      console.log('Retornando desde caché');
      return this.cache.get(cacheKey).data;
    }

    // Si no hay caché, obtener de base adapter
    const courses = await this.baseAdapter.findAll();
    
    // Guardar en caché
    this._setCache(cacheKey, courses);
    
    return courses;
  }

  async findById(id) {
    const cacheKey = `course_${id}`;
    
    if (this._isCacheValid(cacheKey)) {
      return this.cache.get(cacheKey).data;
    }

    const course = await this.baseAdapter.findById(id);
    this._setCache(cacheKey, course);
    
    return course;
  }

  /**
   * Invalida todo el caché
   */
  clearCache() {
    this.cache.clear();
  }

  _isCacheValid(key) {
    if (!this.cache.has(key)) return false;
    
    const cached = this.cache.get(key);
    const now = Date.now();
    
    return (now - cached.timestamp) < this.cacheDuration;
  }

  _setCache(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });
  }

  // Delegar otros métodos al base adapter
  async create(courseData) {
    const course = await this.baseAdapter.create(courseData);
    this.clearCache(); // Invalidar caché al modificar
    return course;
  }

  // ... resto de métodos
}
```

### Usar en Dependencies

```javascript
import { CourseCachedAdapter } from '../modules/courses/infrastructure/CourseCachedAdapter.js';

const baseCourseRepository = new CourseMockAdapter();
const courseRepository = new CourseCachedAdapter(baseCourseRepository, 30000);
```

---

## 📝 Ejemplo 5: Agregar Event Logging

### Crear Event Logger Service

**src/shared/infrastructure/EventLogger.js**

```javascript
/**
 * Servicio para registrar eventos importantes
 */
export class EventLogger {
  constructor() {
    this.events = [];
  }

  /**
   * Registra un evento
   */
  log(eventType, data) {
    const event = {
      type: eventType,
      data,
      timestamp: new Date().toISOString(),
    };

    this.events.push(event);
    console.log(`[EVENT] ${eventType}:`, data);
    
    // Aquí podrías enviar a un servicio de analytics
    // this.sendToAnalytics(event);
  }

  /**
   * Obtiene todos los eventos
   */
  getEvents() {
    return [...this.events];
  }

  /**
   * Filtra eventos por tipo
   */
  getEventsByType(eventType) {
    return this.events.filter((e) => e.type === eventType);
  }
}

// Crear instancia singleton
export const eventLogger = new EventLogger();
```

### Usar en Casos de Uso

```javascript
import { eventLogger } from '../../../shared/infrastructure/EventLogger.js';

export class LoginUseCase {
  async execute(email, password) {
    const emailVO = new Email(email);
    const passwordVO = new Password(password);

    const user = await this.authRepository.login(
      emailVO.toString(),
      passwordVO.toString()
    );

    // Registrar evento
    eventLogger.log('USER_LOGGED_IN', {
      userId: user.id,
      email: user.email,
      timestamp: new Date().toISOString(),
    });

    return user;
  }
}
```

---

## 🎯 Resumen de Patrones

### ✅ Al agregar funcionalidad nueva:

1. **Empieza por el Dominio** (Entidades, Value Objects, Puertos)
2. **Crea los Casos de Uso** (Application Layer)
3. **Implementa Adaptadores** (Infrastructure Layer)
4. **Conecta con React** (Hooks, Components)
5. **Registra Dependencies** (Inyección de Dependencias)

### ✅ Principios a seguir:

- **Single Responsibility**: Cada clase hace una cosa
- **Open/Closed**: Abierto a extensión, cerrado a modificación
- **Dependency Inversion**: Depender de abstracciones, no implementaciones
- **Interface Segregation**: Interfaces específicas, no generales

---

¡Con estos ejemplos puedes extender la aplicación manteniendo la arquitectura limpia! 🚀
