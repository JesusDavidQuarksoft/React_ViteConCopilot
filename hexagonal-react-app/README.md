# 🏗️ Hexagonal React App

> Aplicación React + Vite siguiendo **Arquitectura Hexagonal** (Puertos y Adaptadores)

Una plataforma educativa completa que demuestra cómo implementar Clean Architecture en React con JavaScript

## 🏗️ Arquitectura

Este proyecto está organizado siguiendo los principios de **Arquitectura Hexagonal**, que promueve:

- **Desacoplamiento**: La lógica de negocio está aislada de las implementaciones técnicas
- **Testabilidad**: Cada capa puede ser probada independientemente
- **Mantenibilidad**: Cambios en la infraestructura no afectan la lógica de negocio
- **Flexibilidad**: Fácil cambio de adaptadores (API REST, GraphQL, localStorage, etc.)

## 📁 Estructura del Proyecto

```
src/
├── modules/                    # Módulos de la aplicación
│   ├── auth/                   # Módulo de autenticación
│   │   ├── domain/            # Capa de dominio (entidades, value objects)
│   │   ├── application/       # Capa de aplicación (casos de uso)
│   │   └── infrastructure/    # Capa de infraestructura (adaptadores)
│   └── courses/               # Módulo de cursos
│       ├── domain/
│       ├── application/
│       └── infrastructure/
├── shared/                     # Código compartido entre módulos
│   ├── domain/
│   ├── infrastructure/
│   └── utils/
└── ui/                         # Capa de presentación (React)
    ├── components/            # Componentes reutilizables
    ├── pages/                 # Páginas de la aplicación
    ├── hooks/                 # Custom hooks
    └── routes/                # Configuración de rutas
```

## 🚀 Instalación y Uso

### ⚡ Inicio Rápido

```bash
# 1. Navegar al proyecto
cd hexagonal-react-app

# 2. Instalar dependencias
npm install

# 3. Iniciar en modo desarrollo
npm run dev

# 4. Abrir en navegador: http://localhost:5173
```

### 👤 Usuarios de Prueba

| Rol | Email | Password |
|-----|-------|----------|
| 🎓 Estudiante | student@example.com | student123 |
| 👨‍🏫 Profesor | teacher@example.com | teacher123 |
| 👑 Admin | admin@example.com | admin123 |

### 📚 Documentación Completa

- **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** - Empieza aquí (5 minutos)
- **[ESTRUCTURA.md](ESTRUCTURA.md)** - Arquitectura y estructura detallada
- **[DIAGRAMA.md](DIAGRAMA.md)** - Diagramas visuales de la arquitectura
- **[GUIA_USO.md](GUIA_USO.md)** - Instalación y comandos completos
- **[EJEMPLOS.md](EJEMPLOS.md)** - Ejemplos prácticos para extender
- **[CHECKLIST.md](CHECKLIST.md)** - Todo lo implementado

## 🚀 Instalación y Uso

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview

# Ejecutar tests
npm test
```

## 📦 Módulos

### Auth
- Login/Logout
- Gestión de sesión
- Protección de rutas

### Courses
- Listado de cursos
- Detalle de curso
- Gestión de cursos

## 🔌 Adaptadores

Los adaptadores se pueden intercambiar fácilmente:

- **API Adapter**: Conexión con backend REST
- **LocalStorage Adapter**: Persistencia local
- **Mock Adapter**: Datos simulados para desarrollo/testing

## 🧪 Testing

Cada capa puede ser testeada independientemente gracias a la arquitectura hexagonal.

## 📚 Recursos

- [Arquitectura Hexagonal](https://alistair.cockburn.us/hexagonal-architecture/)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
