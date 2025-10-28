# 🏗️ Diagrama de Arquitectura Hexagonal

## 📐 Representación Visual del Hexágono

```
                                    ┌─────────────────────────┐
                                    │                         │
                                    │    CAPA UI (React)      │
                                    │                         │
                                    │  ┌──────────────────┐   │
                                    │  │   Components     │   │
                                    │  │   Pages          │   │
                                    │  │   Routes         │   │
                                    │  └──────────────────┘   │
                                    │           │             │
                                    └───────────┼─────────────┘
                                                │
                                                │ Custom Hooks
                                                │ (Adaptadores)
                                                ▼
    ┌─────────────────────────────────────────────────────────────────────────┐
    │                                                                           │
    │                         HEXÁGONO (LÓGICA DE NEGOCIO)                     │
    │                                                                           │
    │  ┌─────────────────────────────────────────────────────────────────┐    │
    │  │                    CAPA DE APLICACIÓN                            │    │
    │  │                       (Casos de Uso)                             │    │
    │  │                                                                  │    │
    │  │  LoginUseCase  │ GetCoursesUseCase  │ CreateCourseUseCase       │    │
    │  │  LogoutUseCase │ GetCourseByIdUseCase │ etc...                  │    │
    │  │                                                                  │    │
    │  └───────────────────────────┬──────────────────────────────────────┘    │
    │                              │                                           │
    │                              ▼                                           │
    │  ┌──────────────────────────────────────────────────────────────────┐   │
    │  │                     CAPA DE DOMINIO                               │   │
    │  │                    (Reglas de Negocio)                            │   │
    │  │                                                                   │   │
    │  │  ┌──────────────┐    ┌─────────────┐    ┌──────────────────┐    │   │
    │  │  │  Entidades   │    │   Value     │    │     Puertos      │    │   │
    │  │  │              │    │   Objects   │    │   (Interfaces)   │    │   │
    │  │  │  User        │    │   Email     │    │ AuthRepository   │    │   │
    │  │  │  Course      │    │   Password  │    │ CourseRepository │    │   │
    │  │  └──────────────┘    └─────────────┘    └──────────────────┘    │   │
    │  │                                                                   │   │
    │  └───────────────────────────┬───────────────────────────────────────┘   │
    │                              │                                           │
    └──────────────────────────────┼───────────────────────────────────────────┘
                                   │
                                   │ Puertos (Contratos)
                                   ▼
        ┌────────────────────────────────────────────────────────┐
        │                                                        │
        │           CAPA DE INFRAESTRUCTURA                      │
        │              (Adaptadores)                             │
        │                                                        │
        │  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐  │
        │  │    Mock      │  │ LocalStorage │  │   API REST  │  │
        │  │  Adapter     │  │   Adapter    │  │   Adapter   │  │
        │  │              │  │              │  │             │  │
        │  │ (En Memoria) │  │ (Navegador)  │  │  (Backend)  │  │
        │  └──────────────┘  └──────────────┘  └─────────────┘  │
        │                                                        │
        └────────────────────────────────────────────────────────┘
```

## 🔄 Flujo de Datos Completo

### Ejemplo: Usuario hace Login

```
1. USUARIO
   │
   │ Ingresa email y password
   │
   ▼
2. UI LAYER (LoginPage.jsx)
   │
   │ handleSubmit(email, password)
   │
   ▼
3. HOOK (useAuth.js)
   │
   │ login(email, password)
   │
   ▼
4. APPLICATION LAYER (LoginUseCase.js)
   │
   │ ┌─────────────────────────────────┐
   │ │ • Valida Email (Value Object)   │
   │ │ • Valida Password (Value Object)│
   │ │ • Ejecuta lógica de negocio     │
   │ └─────────────────────────────────┘
   │
   ▼
5. DOMAIN LAYER (AuthRepository - Puerto)
   │
   │ Define el contrato: login(email, password)
   │
   ▼
6. INFRASTRUCTURE LAYER (AuthMockAdapter)
   │
   │ ┌─────────────────────────────────┐
   │ │ • Implementa el puerto          │
   │ │ • Busca usuario en datos mock   │
   │ │ • Retorna User (Entidad)        │
   │ └─────────────────────────────────┘
   │
   ▼
7. DOMAIN LAYER (User - Entidad)
   │
   │ Se crea instancia de User
   │
   ▼
8. APPLICATION LAYER
   │
   │ Retorna User al hook
   │
   ▼
9. HOOK
   │
   │ Actualiza estado de React
   │
   ▼
10. UI LAYER
    │
    │ Re-renderiza componentes
    │
    ▼
11. USUARIO
    │
    │ Ve la interfaz actualizada
    └─────────────────────────────────
```

## 🎯 Módulos y sus Capas

### MÓDULO AUTH (Autenticación)

```
auth/
│
├── DOMAIN (Núcleo - Sin dependencias)
│   ├── User.js              ← Entidad principal
│   ├── Email.js             ← Value Object
│   ├── Password.js          ← Value Object
│   └── AuthRepository.js    ← Puerto (Interface)
│
├── APPLICATION (Casos de Uso)
│   ├── LoginUseCase.js      ← Orquesta el login
│   ├── LogoutUseCase.js     ← Orquesta el logout
│   ├── GetCurrentUserUseCase.js
│   └── RegisterUseCase.js
│
└── INFRASTRUCTURE (Adaptadores)
    ├── AuthMockAdapter.js        ← Implementa AuthRepository (Mock)
    ├── AuthLocalStorageAdapter.js ← Implementa AuthRepository (LS)
    └── AuthApiAdapter.js         ← Implementa AuthRepository (API)
```

### MÓDULO COURSES (Cursos)

```
courses/
│
├── DOMAIN
│   ├── Course.js            ← Entidad principal
│   └── CourseRepository.js  ← Puerto (Interface)
│
├── APPLICATION
│   ├── GetAllCoursesUseCase.js
│   ├── GetCourseByIdUseCase.js
│   ├── CreateCourseUseCase.js
│   ├── UpdateCourseUseCase.js
│   ├── DeleteCourseUseCase.js
│   └── SearchCoursesUseCase.js
│
└── INFRASTRUCTURE
    ├── CourseMockAdapter.js
    └── CourseLocalStorageAdapter.js
```

## 🔌 Inyección de Dependencias

```
config/dependencies.js
│
├── CREA los adaptadores
│   │
│   ├── authRepository = new AuthMockAdapter()
│   └── courseRepository = new CourseMockAdapter()
│
├── INYECTA en casos de uso
│   │
│   ├── loginUseCase = new LoginUseCase(authRepository)
│   └── getAllCoursesUseCase = new GetAllCoursesUseCase(courseRepository)
│
└── EXPORTA para la UI
    │
    └── export { authUseCases, courseUseCases }
```

## 🎨 Capa de Presentación (UI)

```
ui/
│
├── hooks/
│   ├── useAuth.js      ← Conecta React con authUseCases
│   └── useCourses.js   ← Conecta React con courseUseCases
│
├── components/
│   ├── Navbar.jsx
│   ├── CourseCard.jsx
│   ├── Loading.jsx
│   └── ProtectedRoute.jsx
│
├── pages/
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── CoursesPage.jsx
│   └── CourseDetailPage.jsx
│
└── routes/
    └── AppRoutes.jsx   ← Configuración de React Router
```

## 💡 Principios Clave

### 1️⃣ Dependency Rule (Regla de Dependencia)

```
UI ──────> Application ──────> Domain
   depende             depende

Infrastructure ──────> Domain
              depende
```

**✅ Permitido:**
- UI puede depender de Application
- Application puede depender de Domain
- Infrastructure puede depender de Domain

**❌ NO Permitido:**
- Domain NO puede depender de nada
- Application NO puede depender de UI
- Domain NO puede depender de Infrastructure

### 2️⃣ Ports and Adapters (Puertos y Adaptadores)

```
PUERTO (Interface)          ADAPTADORES (Implementaciones)
     │
     │                     ┌─────────────────┐
AuthRepository ────────────┤ AuthMockAdapter │
     │                     ├─────────────────┤
     │                     │ AuthLSAdapter   │
     │                     ├─────────────────┤
     │                     │ AuthApiAdapter  │
     └─────────────────────┴─────────────────┘
```

### 3️⃣ Inversion of Control (Inversión de Control)

```
❌ ANTES (Acoplamiento):
┌─────────────────┐
│  LoginUseCase   │
│                 │──> crea new AuthMockAdapter()
└─────────────────┘

✅ DESPUÉS (Desacoplamiento):
┌─────────────────┐
│  LoginUseCase   │
│                 │<── recibe AuthRepository (inyectado)
└─────────────────┘
```

## 🚀 Ventajas Visualizadas

### Cambiar Adaptadores sin tocar Lógica

```
ANTES:                          AHORA:
Mock ──> [Lógica de Negocio]   Mock ─┐
                                      ├──> [Lógica de Negocio]
                                API ──┘

Solo cambias en dependencies.js, ¡todo lo demás funciona igual!
```

### Testing Simplificado

```
TEST:                         PRODUCCIÓN:
Mock ──> [Caso de Uso]        API ──> [Caso de Uso]

¡El mismo caso de uso funciona con cualquier adaptador!
```

## 📊 Comparación con Arquitectura Tradicional

### Arquitectura Tradicional (Acoplada)

```
┌─────────────────────────────────┐
│          Componente React       │
│   │                             │
│   ├─> fetch('api.com/users')   │ ← Acoplado a API
│   ├─> localStorage.setItem()   │ ← Acoplado a LS
│   ├─> if (email.includes('@')) │ ← Lógica mezclada
│   └─> setState(...)            │
└─────────────────────────────────┘

❌ Difícil de testear
❌ Lógica de negocio en UI
❌ Cambios requieren modificar UI
```

### Arquitectura Hexagonal (Desacoplada)

```
┌─────────────────┐
│ Componente React│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Custom Hook   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Caso de Uso   │ ← Lógica de Negocio pura
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    Adaptador    │ ← API / LS / Mock
└─────────────────┘

✅ Fácil de testear
✅ Lógica aislada
✅ Cambios solo en adaptadores
```

---

¡Este diagrama muestra la belleza de la Arquitectura Hexagonal! 🎯
