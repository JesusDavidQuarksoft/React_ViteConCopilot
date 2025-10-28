import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute';
import DashboardPage from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { CoursesPage } from '../pages/CoursesPage';
import { CourseDetailPage } from '../pages/CourseDetailPage';
import { ProfilePage } from '../pages/ProfilePage';
import { LeaderboardPage } from '../pages/LeaderboardPage';
import { OrderPage } from '../pages/OrderPage';
import { ProductPage } from '../pages/ProductPage';
import { SalesReportPage } from '../pages/SalesReportPage';
import { MessagePage } from '../pages/MessagePage';
import { SettingsPage } from '../pages/SettingsPage';
import { FavouritePage } from '../pages/FavouritePage';
import { HistoryPage } from '../pages/HistoryPage';

/**
 * Configuración de Rutas de la Aplicación
 * 
 * Propósito: Define todas las rutas disponibles y su protección
 * Actualizado con las nuevas rutas del sidebar basado en diseño Figma
 * 
 * @param {Object} props - Propiedades del componente
 * @param {Object} props.auth - Objeto con estado y funciones de autenticación
 * @param {Object} props.courses - Objeto con estado y funciones de cursos
 */
export function AppRoutes({ auth, courses }) {
  return (
    <Routes>
      {/* Ruta principal - Dashboard */}
      <Route path="/" element={<DashboardPage />} />
      
      {/* Ruta de login */}
      <Route 
        path="/login" 
        element={
          <LoginPage 
            onLogin={auth.login} 
            error={auth.error} 
          />
        } 
      />

      {/* Nuevas rutas del sidebar */}
      <Route path="/profile" element={<ProfilePage user={auth.user} />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/order" element={<OrderPage />} />
      <Route path="/product" element={<ProductPage />} />
      <Route path="/sales-report" element={<SalesReportPage />} />
      <Route path="/message" element={<MessagePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/favourite" element={<FavouritePage />} />
      <Route path="/history" element={<HistoryPage />} />

      {/* Rutas de cursos protegidas */}
      <Route
        path="/courses"
        element={
          <ProtectedRoute isAuthenticated={auth.isAuthenticated}>
            <CoursesPage
              courses={courses.courses}
              loading={courses.loading}
              onLoadCourses={courses.loadCourses}
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/courses/:id"
        element={
          <ProtectedRoute isAuthenticated={auth.isAuthenticated}>
            <CourseDetailPage
              course={courses.selectedCourse}
              loading={courses.loading}
              onLoadCourse={courses.loadCourse}
            />
          </ProtectedRoute>
        }
      />

      {/* Ruta de logout */}
      <Route 
        path="/logout" 
        element={
          <LoginPage 
            onLogin={auth.login} 
            error={auth.error} 
          />
        } 
      />

      {/* Ruta 404 - no encontrada */}
      <Route path="*" element={<div style={{ color: '#fff', padding: '2rem' }}>Página no encontrada</div>} />
    </Routes>
  );
}
