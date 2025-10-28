/**
 * Configuración de Dependencias (Inyección de Dependencias)
 * 
 * Propósito: Aquí se configuran todas las dependencias de la aplicación
 * siguiendo el patrón de Inyección de Dependencias.
 * 
 * Esto permite:
 * 1. Cambiar fácilmente entre diferentes adaptadores (Mock, LocalStorage, API)
 * 2. Facilitar el testing
 * 3. Mantener el desacoplamiento
 */

// Importar adaptadores de Auth
import { AuthMockAdapter } from '../modules/auth/infrastructure/AuthMockAdapter.js';
import { AuthLocalStorageAdapter } from '../modules/auth/infrastructure/AuthLocalStorageAdapter.js';
// import { AuthApiAdapter } from '../modules/auth/infrastructure/AuthApiAdapter.js';

// Importar casos de uso de Auth
import { LoginUseCase } from '../modules/auth/application/LoginUseCase.js';
import { LogoutUseCase } from '../modules/auth/application/LogoutUseCase.js';
import { GetCurrentUserUseCase } from '../modules/auth/application/GetCurrentUserUseCase.js';
import { RegisterUseCase } from '../modules/auth/application/RegisterUseCase.js';

// Importar adaptadores de Courses
import { CourseMockAdapter } from '../modules/courses/infrastructure/CourseMockAdapter.js';
import { CourseLocalStorageAdapter } from '../modules/courses/infrastructure/CourseLocalStorageAdapter.js';

// Importar casos de uso de Courses
import { GetAllCoursesUseCase } from '../modules/courses/application/GetAllCoursesUseCase.js';
import { GetCourseByIdUseCase } from '../modules/courses/application/GetCourseByIdUseCase.js';
import { CreateCourseUseCase } from '../modules/courses/application/CreateCourseUseCase.js';
import { UpdateCourseUseCase } from '../modules/courses/application/UpdateCourseUseCase.js';
import { DeleteCourseUseCase } from '../modules/courses/application/DeleteCourseUseCase.js';
import { SearchCoursesUseCase } from '../modules/courses/application/SearchCoursesUseCase.js';

/**
 * Configuración de Adaptadores
 * 
 * Aquí puedes cambiar entre diferentes implementaciones:
 * - AuthMockAdapter: Datos simulados en memoria
 * - AuthLocalStorageAdapter: Persistencia en localStorage
 * - AuthApiAdapter: Conexión con API real
 */

// Elegir el adaptador de autenticación (puedes cambiar esto fácilmente)
const authRepository = new AuthMockAdapter();
// const authRepository = new AuthLocalStorageAdapter();
// const authRepository = new AuthApiAdapter('http://localhost:3000/api');

// Elegir el adaptador de cursos
const courseRepository = new CourseMockAdapter();
// const courseRepository = new CourseLocalStorageAdapter();

/**
 * Configuración de Casos de Uso de Auth
 */
export const authUseCases = {
  login: new LoginUseCase(authRepository),
  logout: new LogoutUseCase(authRepository),
  getCurrentUser: new GetCurrentUserUseCase(authRepository),
  register: new RegisterUseCase(authRepository),
};

/**
 * Configuración de Casos de Uso de Courses
 */
export const courseUseCases = {
  getAllCourses: new GetAllCoursesUseCase(courseRepository),
  getCourseById: new GetCourseByIdUseCase(courseRepository),
  createCourse: new CreateCourseUseCase(courseRepository),
  updateCourse: new UpdateCourseUseCase(courseRepository),
  deleteCourse: new DeleteCourseUseCase(courseRepository),
  searchCourses: new SearchCoursesUseCase(courseRepository),
};
