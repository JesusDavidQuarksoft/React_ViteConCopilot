# ⚡ Inicio Rápido - 5 Minutos

## 🚀 Comandos Esenciales

```powershell
# 1. Navegar al proyecto
cd c:\Users\Jezuz\OneDrive\Escritorio\Quarksoft\Miguel\PruebaV2\hexagonal-react-app

# 2. Instalar dependencias (solo la primera vez)
npm install

# 3. Iniciar la aplicación
npm run dev

# 4. Abrir en el navegador
# Ir a: http://localhost:5173
```

## 👤 Usuarios de Prueba

### Estudiante
```
Email: student@example.com
Password: student123
```

### Profesor
```
Email: teacher@example.com
Password: teacher123
```

### Administrador
```
Email: admin@example.com
Password: admin123
```

## 🗂️ Archivos Clave

### 📖 Documentación
- **`README.md`** → Descripción general del proyecto
- **`ESTRUCTURA.md`** → Estructura completa y explicación de arquitectura
- **`GUIA_USO.md`** → Instalación detallada y comandos
- **`DIAGRAMA.md`** → Diagramas visuales de la arquitectura
- **`EJEMPLOS.md`** → Cómo extender la aplicación
- **`CHECKLIST.md`** → Lista de todo lo implementado

### 🔧 Configuración
- **`src/config/dependencies.js`** → Cambiar adaptadores aquí

### 🎯 Lógica de Negocio
- **`src/modules/auth/`** → Todo sobre autenticación
- **`src/modules/courses/`** → Todo sobre cursos

### 🎨 Interfaz
- **`src/ui/pages/`** → Páginas de la aplicación
- **`src/ui/components/`** → Componentes reutilizables
- **`src/ui/hooks/`** → Custom hooks de React

## 🔄 Cambiar Adaptadores

Edita `src/config/dependencies.js`:

```javascript
// Usar datos Mock (predeterminado)
const authRepository = new AuthMockAdapter();

// O usar LocalStorage
// const authRepository = new AuthLocalStorageAdapter();

// O usar API
// const authRepository = new AuthApiAdapter('http://localhost:3000/api');
```

## 📂 Estructura en 3 Segundos

```
hexagonal-react-app/
│
├── 📄 Documentación (MD files)
├── ⚙️ Configuración (package.json, vite.config.js)
│
└── src/
    ├── 🧩 modules/           ← Lógica de negocio (Auth, Courses)
    ├── 🎨 ui/                ← React (Components, Pages, Hooks)
    ├── 🔗 shared/            ← Código compartido
    └── ⚙️ config/            ← Inyección de dependencias
```

## 🎯 Flujo Básico

1. Usuario accede a la app
2. Ve la página de inicio (`HomePage`)
3. Hace login (`LoginPage`)
4. Ve lista de cursos (`CoursesPage`)
5. Hace click en un curso
6. Ve detalles (`CourseDetailPage`)

## 💡 Tips Rápidos

### Ver Console Logs
Abre DevTools (F12) → Console

### Cambiar Puerto
Edita `vite.config.js` si el puerto 5173 está ocupado

### Hot Reload
Los cambios en el código se reflejan automáticamente (HMR)

### Detener el Servidor
Presiona `Ctrl + C` en la terminal

## 📝 Otros Comandos

```powershell
# Compilar para producción
npm run build

# Vista previa de producción
npm run preview

# Ejecutar tests
npm test

# Linter
npm run lint
```

## 🎓 Aprendizaje

1. **Empieza aquí**: Lee `ESTRUCTURA.md`
2. **Visualiza**: Revisa `DIAGRAMA.md`
3. **Practica**: Sigue `EJEMPLOS.md`
4. **Instala**: Sigue `GUIA_USO.md`

## ✨ Características Principales

- ✅ **Arquitectura Hexagonal** completa
- ✅ **React + Vite** con HMR
- ✅ **Múltiples adaptadores** (Mock, LocalStorage, API)
- ✅ **Autenticación** funcional
- ✅ **Gestión de cursos** CRUD
- ✅ **Rutas protegidas**
- ✅ **Testing** de ejemplo
- ✅ **100% comentado** en español

## 🚨 Solución Rápida de Problemas

**Error de módulos:**
```powershell
rm -r node_modules
npm install
```

**Puerto ocupado:**
El navegador te mostrará el puerto alternativo

**No se ve la app:**
Asegúrate de estar en `http://localhost:5173`

---

## 🎉 ¡Listo!

Ahora tienes una aplicación React completa con Arquitectura Hexagonal.

**Explora, aprende y extiende!** 🚀

---

### 📞 Archivos de Ayuda

¿Necesitas más información?

- Instalación detallada → `GUIA_USO.md`
- Entender arquitectura → `ESTRUCTURA.md`
- Ver diagramas → `DIAGRAMA.md`
- Agregar funciones → `EJEMPLOS.md`
- Verificar todo → `CHECKLIST.md`
