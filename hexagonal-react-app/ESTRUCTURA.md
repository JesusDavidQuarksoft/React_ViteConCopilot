# Estructura del Proyecto - Arquitectura Hexagonal

## 📂 Estructura Completa de Carpetas

```
hexagonal-react-app/
│
├── index.html                          # Archivo HTML principal
├── package.json                        # Dependencias del proyecto
├── vite.config.js                      # Configuración de Vite
├── .gitignore                          # Archivos ignorados por Git
├── README.md                           # Documentación principal
│
└── src/
    ├── main.jsx                        # Punto de entrada de React
    ├── App.jsx                         # Componente principal de la app
    ├── App.css                         # Estilos del componente App
    ├── index.css                       # Estilos globales
    │
    ├── config/                         # ⚙️ Configuración de la aplicación
    │   └── dependencies.js             # Inyección de dependencias (conecta todo)
    │
    ├── modules/                        # 📦 Módulos de negocio (Hexágono)
    │   │
    │   ├── auth/                       # Módulo de Autenticación
    │   │   ├── domain/                 # 🔷 CAPA DE DOMINIO
    │   │   │   ├── User.js             # Entidad Usuario
    │   │   │   ├── Email.js            # Value Object Email
    │   │   │   ├── Password.js         # Value Object Password
    │   │   │   └── AuthRepository.js   # Puerto (Interfaz) del repositorio
    │   │   │
    │   │   ├── application/            # 🔶 CAPA DE APLICACIÓN
    │   │   │   ├── LoginUseCase.js     # Caso de uso: Login
    │   │   │   ├── LogoutUseCase.js    # Caso de uso: Logout
    │   │   │   ├── GetCurrentUserUseCase.js  # Caso de uso: Obtener usuario actual
    │   │   │   └── RegisterUseCase.js  # Caso de uso: Registro
    │   │   │
    │   │   └── infrastructure/         # 🔧 CAPA DE INFRAESTRUCTURA
    │   │       ├── AuthMockAdapter.js  # Adaptador Mock (datos de prueba)
    │   │       ├── AuthLocalStorageAdapter.js  # Adaptador LocalStorage
    │   │       └── AuthApiAdapter.js   # Adaptador API REST
    │   │
    │   └── courses/                    # Módulo de Cursos
    │       ├── domain/                 # 🔷 CAPA DE DOMINIO
    │       │   ├── Course.js           # Entidad Curso
    │       │   └── CourseRepository.js # Puerto del repositorio
    │       │
    │       ├── application/            # 🔶 CAPA DE APLICACIÓN
    │       │   ├── GetAllCoursesUseCase.js    # Caso de uso: Listar cursos
    │       │   ├── GetCourseByIdUseCase.js    # Caso de uso: Obtener curso
    │       │   ├── CreateCourseUseCase.js     # Caso de uso: Crear curso
    │       │   ├── UpdateCourseUseCase.js     # Caso de uso: Actualizar curso
    │       │   ├── DeleteCourseUseCase.js     # Caso de uso: Eliminar curso
    │       │   └── SearchCoursesUseCase.js    # Caso de uso: Buscar cursos
    │       │
    │       └── infrastructure/         # 🔧 CAPA DE INFRAESTRUCTURA
    │           ├── CourseMockAdapter.js       # Adaptador Mock
    │           └── CourseLocalStorageAdapter.js  # Adaptador LocalStorage
    │
    ├── shared/                         # 🔗 Código compartido entre módulos
    │   ├── domain/                     # Clases base del dominio
    │   │   ├── Entity.js               # Clase base para entidades
    │   │   ├── ValueObject.js          # Clase base para Value Objects
    │   │   └── DomainError.js          # Error personalizado del dominio
    │   │
    │   └── infrastructure/             # Servicios de infraestructura compartidos
    │       ├── HttpClient.js           # Cliente HTTP genérico
    │       ├── LocalStorageService.js  # Servicio de localStorage
    │       └── IdGenerator.js          # Generador de IDs únicos
    │
    └── ui/                             # 🎨 CAPA DE PRESENTACIÓN (React)
        ├── components/                 # Componentes reutilizables
        │   ├── ProtectedRoute.jsx      # Componente de ruta protegida
        │   ├── Navbar.jsx              # Barra de navegación
        │   ├── Navbar.css
        │   ├── CourseCard.jsx          # Tarjeta de curso
        │   ├── CourseCard.css
        │   ├── Loading.jsx             # Indicador de carga
        │   └── Loading.css
        │
        ├── pages/                      # Páginas de la aplicación
        │   ├── HomePage.jsx            # Página de inicio
        │   ├── HomePage.css
        │   ├── LoginPage.jsx           # Página de login
        │   ├── LoginPage.css
        │   ├── CoursesPage.jsx         # Listado de cursos
        │   ├── CoursesPage.css
        │   ├── CourseDetailPage.jsx    # Detalle de curso
        │   └── CourseDetailPage.css
        │
        ├── hooks/                      # Custom Hooks de React
        │   ├── useAuth.js              # Hook de autenticación
        │   └── useCourses.js           # Hook de cursos
        │
        └── routes/                     # Configuración de rutas
            └── AppRoutes.jsx           # Definición de rutas
```

## 🎯 Flujo de la Arquitectura Hexagonal

### 1. **DOMAIN (Núcleo del Hexágono)**
- **Entidades**: Objetos con identidad única (User, Course)
- **Value Objects**: Objetos sin identidad, definidos por sus valores (Email, Password)
- **Puertos**: Interfaces que definen cómo se comunica el dominio con el exterior

### 2. **APPLICATION (Casos de Uso)**
- Orquesta la lógica de negocio
- No depende de detalles de implementación
- Usa los puertos definidos en el dominio

### 3. **INFRASTRUCTURE (Adaptadores)**
- Implementa los puertos del dominio
- Se puede intercambiar sin afectar la lógica
- Ejemplos: Mock, LocalStorage, API REST

### 4. **UI (Capa de Presentación)**
- React actúa como un adaptador más
- Los hooks conectan React con los casos de uso
- Las páginas solo conocen los hooks

## 🔄 Flujo de Datos

```
Usuario → UI (React) → Hook → Caso de Uso → Puerto → Adaptador → Datos
```

### Ejemplo: Login de Usuario

1. Usuario completa el formulario en `LoginPage.jsx`
2. Se llama a `useAuth.login()`
3. El hook ejecuta `LoginUseCase.execute()`
4. El caso de uso valida con `Email` y `Password` (Value Objects)
5. Llama al `AuthRepository.login()` (Puerto)
6. El adaptador (`AuthMockAdapter`) implementa la lógica real
7. Retorna una entidad `User`
8. El hook actualiza el estado de React
9. La UI se re-renderiza

## 💡 Ventajas de esta Arquitectura

### ✅ Desacoplamiento Total
- La lógica de negocio NO depende de React
- Puedes cambiar de React a Vue sin tocar el dominio
- Los adaptadores son intercambiables

### ✅ Testabilidad
- Cada capa se puede testear independientemente
- Los casos de uso no necesitan React para probarse
- Fácil usar mocks en los tests

### ✅ Mantenibilidad
- Código organizado por funcionalidad (módulos)
- Cambios en infraestructura no afectan la lógica
- Fácil agregar nuevos módulos

### ✅ Flexibilidad
- Cambia de Mock a API sin modificar casos de uso
- Agrega nuevos adaptadores fácilmente
- Soporta múltiples fuentes de datos

## 🔌 Cambiar entre Adaptadores

En `src/config/dependencies.js` puedes cambiar fácilmente:

```javascript
// Usar datos Mock en memoria
const authRepository = new AuthMockAdapter();

// O usar LocalStorage
const authRepository = new AuthLocalStorageAdapter();

// O usar API real
const authRepository = new AuthApiAdapter('http://api.example.com');
```

¡Sin tocar ninguna otra parte del código!

## 🚀 Próximos Pasos

1. Instalar dependencias: `npm install`
2. Ejecutar en desarrollo: `npm run dev`
3. Explorar el código siguiendo el flujo de datos
4. Modificar adaptadores en `dependencies.js`
5. Agregar nuevos módulos siguiendo la misma estructura

## 📚 Recursos de Aprendizaje

- **Arquitectura Hexagonal**: Aislamiento del dominio
- **Clean Architecture**: Separación de responsabilidades
- **DDD**: Modelado del dominio
- **Dependency Injection**: Desacoplamiento de componentes
