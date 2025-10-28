import { BrowserRouter } from 'react-router-dom';
import { useAuth } from './ui/hooks/useAuth';
import { useCourses } from './ui/hooks/useCourses';
import { AppRoutes } from './ui/routes/AppRoutes';
import { authUseCases, courseUseCases } from './config/dependencies';
import Sidebar from './ui/components/Sidebar';
import { Navbar } from './ui/components/Navbar';
import './App.css';

/**
 * Componente Principal de la Aplicación
 * 
 * Propósito: Punto de entrada principal que orquesta todos los módulos
 * Inyecta las dependencias (casos de uso) en los hooks personalizados
 * 
 * Este componente demuestra la Arquitectura Hexagonal en acción:
 * - Los casos de uso están completamente desacoplados de React
 * - Los hooks actúan como adaptadores entre React y la lógica de negocio
 * - Las páginas solo conocen los hooks, no la implementación interna
 * 
 * Layout actualizado con sidebar lateral según diseño Figma
 */
function App() {
  /**
   * Hook de autenticación con casos de uso inyectados
   */
  const auth = useAuth(
    authUseCases.login,
    authUseCases.logout,
    authUseCases.getCurrentUser,
    authUseCases.register
  );

  /**
   * Hook de cursos con casos de uso inyectados
   */
  const courses = useCourses(
    courseUseCases.getAllCourses,
    courseUseCases.getCourseById,
    courseUseCases.createCourse,
    courseUseCases.updateCourse,
    courseUseCases.deleteCourse,
    courseUseCases.searchCourses
  );

  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />
        <Navbar user={auth.user} onLogout={auth.logout} />
        <main className="app-main">
          <AppRoutes auth={auth} courses={courses} />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
