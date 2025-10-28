# 🚀 Guía de Instalación y Uso

## 📋 Requisitos Previos

- **Node.js**: Versión 16 o superior
- **npm**: Viene incluido con Node.js

## 🔧 Instalación

### 1. Navegar a la carpeta del proyecto

```powershell
cd c:\Users\Jezuz\OneDrive\Escritorio\Quarksoft\Miguel\PruebaV2\hexagonal-react-app
```

### 2. Instalar dependencias

```powershell
npm install
```

Esto instalará:
- React y React DOM
- React Router DOM
- Vite y sus plugins
- Herramientas de desarrollo (ESLint, Vitest)

## 🎯 Comandos Disponibles

### Modo Desarrollo

```powershell
npm run dev
```

- Inicia el servidor de desarrollo en `http://localhost:5173`
- Hot Module Replacement (HMR) activado
- Los cambios se reflejan automáticamente

### Compilar para Producción

```powershell
npm run build
```

- Genera archivos optimizados en la carpeta `dist/`
- Minificación y optimización automática

### Vista Previa de Producción

```powershell
npm run preview
```

- Previsualiza la versión de producción localmente

### Ejecutar Tests

```powershell
npm test
```

- Ejecuta los tests con Vitest
- Ver ejemplos en `src/__tests__/example.test.js`

### Linter

```powershell
npm run lint
```

- Analiza el código en busca de problemas

## 🎓 Primeros Pasos

### 1. Iniciar la aplicación

```powershell
npm run dev
```

### 2. Abrir en el navegador

Navega a: `http://localhost:5173`

### 3. Usuarios de Prueba

La aplicación viene con usuarios pre-configurados (usando AuthMockAdapter):

**Estudiante:**
- Email: `student@example.com`
- Password: `student123`

**Profesor:**
- Email: `teacher@example.com`
- Password: `teacher123`

**Administrador:**
- Email: `admin@example.com`
- Password: `admin123`

### 4. Explorar Funcionalidades

1. **Página de Inicio** (`/`)
   - Vista de bienvenida
   - Enlaces a login y cursos

2. **Login** (`/login`)
   - Usa uno de los usuarios de prueba
   - Validación de email y password

3. **Cursos** (`/courses`)
   - Requiere autenticación
   - Lista todos los cursos disponibles

4. **Detalle de Curso** (`/courses/:id`)
   - Click en cualquier curso para ver detalles completos

## 🔄 Cambiar entre Adaptadores

### Opción 1: Usar Mock Adapter (Predeterminado)

En `src/config/dependencies.js`:

```javascript
const authRepository = new AuthMockAdapter();
const courseRepository = new CourseMockAdapter();
```

**Ventajas:**
- Datos en memoria
- Rápido para desarrollo
- No requiere configuración

### Opción 2: Usar LocalStorage Adapter

```javascript
const authRepository = new AuthLocalStorageAdapter();
const courseRepository = new CourseLocalStorageAdapter();
```

**Ventajas:**
- Persistencia local
- Los datos sobreviven a recargas
- Simula comportamiento real

### Opción 3: Usar API Adapter

```javascript
const authRepository = new AuthApiAdapter('http://localhost:3000/api');
```

**Requisitos:**
- Backend funcionando en la URL especificada
- Endpoints: `/auth/login`, `/auth/logout`, `/auth/register`

## 📁 Estructura de Archivos Principales

```
src/
├── config/
│   └── dependencies.js          # 👈 CAMBIAR ADAPTADORES AQUÍ
├── modules/
│   ├── auth/                    # Módulo de autenticación
│   └── courses/                 # Módulo de cursos
├── ui/
│   ├── components/              # Componentes reutilizables
│   ├── pages/                   # Páginas de la app
│   ├── hooks/                   # Custom hooks
│   └── routes/                  # Configuración de rutas
├── shared/                      # Código compartido
├── App.jsx                      # Componente principal
└── main.jsx                     # Punto de entrada
```

## 🧪 Ejecutar Tests

Los tests están en `src/__tests__/example.test.js`:

```powershell
npm test
```

**Tests incluidos:**
- ✅ LoginUseCase con credenciales válidas
- ✅ LoginUseCase con credenciales inválidas
- ✅ Validación de email
- ✅ Validación de password
- ✅ Entidad Course
- ✅ Cursos gratuitos vs pagos

## 🎨 Personalización

### Agregar Nuevos Cursos (Mock)

Edita `src/modules/courses/infrastructure/CourseMockAdapter.js`:

```javascript
this.mockCourses = [
  {
    id: '6',
    title: 'Mi Nuevo Curso',
    description: 'Descripción del curso',
    instructor: 'Tu Nombre',
    duration: 25,
    level: 'beginner',
    price: 29.99,
    category: 'Nueva Categoría',
    imageUrl: 'https://via.placeholder.com/400x200',
    isPublished: true,
  },
  // ... otros cursos
];
```

### Agregar Nuevos Usuarios (Mock)

Edita `src/modules/auth/infrastructure/AuthMockAdapter.js`:

```javascript
this.mockUsers = [
  {
    id: '4',
    email: 'nuevo@example.com',
    password: 'password123',
    name: 'Nuevo Usuario',
    role: 'student',
  },
  // ... otros usuarios
];
```

### Cambiar Estilos

Los estilos CSS están junto a cada componente:
- `src/ui/components/*.css`
- `src/ui/pages/*.css`

## 🔍 Debugging

### Ver Estado de React

Instala React Developer Tools en tu navegador:
- [Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

### Console Logging

Agrega logs en los casos de uso para debug:

```javascript
async execute(email, password) {
  console.log('LoginUseCase - Email:', email);
  const user = await this.authRepository.login(email, password);
  console.log('LoginUseCase - User:', user);
  return user;
}
```

## 📊 Monitoreo de Performance

Vite incluye herramientas de análisis:

```powershell
npm run build
```

Revisa el tamaño de los bundles en la consola.

## 🚨 Solución de Problemas

### Error: Cannot find module

```powershell
# Eliminar node_modules y reinstalar
rm -r node_modules
npm install
```

### Puerto 5173 ocupado

Vite asignará automáticamente otro puerto o edita `vite.config.js`:

```javascript
export default defineConfig({
  server: {
    port: 3000
  }
})
```

### Hot Reload no funciona

Recarga manualmente el navegador o reinicia el servidor dev.

## 📚 Recursos Adicionales

- [Documentación de React](https://react.dev/)
- [Documentación de Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Arquitectura Hexagonal](https://alistair.cockburn.us/hexagonal-architecture/)

## 🎯 Próximos Pasos

1. ✅ Explorar el código siguiendo `ESTRUCTURA.md`
2. ✅ Modificar los datos mock
3. ✅ Agregar nuevos casos de uso
4. ✅ Crear un nuevo módulo siguiendo la misma estructura
5. ✅ Conectar con un backend real usando AuthApiAdapter

## 💬 Soporte

Para preguntas o problemas:
1. Revisa `ESTRUCTURA.md` para entender la arquitectura
2. Revisa `README.md` para conceptos generales
3. Examina los comentarios en el código fuente

---

¡Disfruta explorando la Arquitectura Hexagonal con React! 🎉
