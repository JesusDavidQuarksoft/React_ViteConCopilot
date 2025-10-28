# Sidebar - Diseño basado en Figma

## 📋 Resumen

Se ha implementado un **sidebar lateral** basado en las especificaciones exactas del diseño de Figma (FileId: `VmVcCY2YbardoYYfao1SvF`, NodeId: `1-3`).

## 🎨 Especificaciones del Diseño

### Colores (extraídos del Figma)

```css
--sidebar-bg: #171821           /* RGB(0.090, 0.094, 0.129) */
--sidebar-active-bg: #A9DFD8    /* RGB(0.663, 0.875, 0.847) */
--sidebar-active-text: #171821  /* Negro para texto activo */
--sidebar-inactive-text: #878889 /* RGB(0.529, 0.533, 0.549) */
--sidebar-border: #2C2D33       /* RGB(0.173, 0.176, 0.200) */
```

### Dimensiones

- **Ancho del sidebar**: 132px (fijo)
- **Altura**: 100vh (pantalla completa)
- **Border radius (item activo)**: 6px
- **Tamaño de iconos**: 14x14px
- **Espaciado icono-texto**: 9px

### Tipografía

- **Fuente**: Inter (importada desde Google Fonts)
- **Tamaño**: 12px
- **Peso (inactivo)**: 500 (Medium)
- **Peso (activo)**: 600 (SemiBold)
- **Line height**: 14.52px

## 📁 Archivos Creados/Modificados

### Nuevos Archivos

1. **`src/ui/components/Sidebar.jsx`**
   - Componente React del sidebar
   - 11 items de menú con iconos SVG personalizados
   - Uso de `NavLink` para navegación activa

2. **`src/ui/components/Sidebar.css`**
   - Estilos exactos según diseño Figma
   - Variables CSS para fácil mantenimiento
   - Responsive design incluido

3. **Páginas Placeholder** (9 archivos):
   - `ProfilePage.jsx`
   - `LeaderboardPage.jsx`
   - `OrderPage.jsx`
   - `ProductPage.jsx`
   - `SalesReportPage.jsx`
   - `MessagePage.jsx`
   - `SettingsPage.jsx`
   - `FavouritePage.jsx`
   - `HistoryPage.jsx`

### Archivos Modificados

1. **`src/App.jsx`**
   - Agregado `<BrowserRouter>`
   - Integrado componente `<Sidebar />`
   - Nueva estructura de layout con sidebar + main

2. **`src/App.css`**
   - Importación de fuente Inter
   - Fondo oscuro (#171821)
   - Layout flex con sidebar fijo
   - Margen izquierdo de 132px en contenido principal

3. **`src/ui/routes/AppRoutes.jsx`**
   - Removido `<BrowserRouter>` (ahora en App.jsx)
   - Removido `<Navbar>` (reemplazado por Sidebar)
   - Agregadas 9 nuevas rutas del sidebar

## 🗺️ Estructura del Menú (orden exacto del Figma)

1. **Dashboard** (/) - Estado activo por defecto
2. **Profile** (/profile)
3. **Leaderboard** (/leaderboard)
4. **Order** (/order)
5. **Product** (/product)
6. **Sales Report** (/sales-report)
7. **Message** (/message)
8. **Settings** (/settings)
9. **Favourite** (/favourite)
10. **History** (/history)
11. **Signout** (/logout) - Posicionado al final con margin-top: auto

## 🎯 Características Implementadas

### Estado Activo
- Fondo teal (#A9DFD8)
- Texto negro (#171821)
- Font-weight: 600 (SemiBold)
- Border-radius: 6px

### Estado Inactivo
- Sin fondo
- Texto gris (#878889)
- Font-weight: 500 (Medium)
- Efecto hover con fondo semi-transparente

### Iconos SVG Personalizados
Cada item tiene un icono SVG de 14x14px que refleja su funcionalidad:
- Dashboard: Ícono de ojo/vista
- Profile: Ícono de usuario
- Leaderboard: Ícono de estrella
- Order: Ícono de documento
- Product: Ícono de paquete/caja
- Sales Report: Ícono de check
- Message: Ícono de sobre
- Settings: Ícono de engranaje
- Favourite: Ícono de corazón
- History: Ícono de reloj
- Signout: Ícono de salida

## 📱 Responsive Design

```css
@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%); /* Oculto por defecto en móvil */
  }
  
  .sidebar.sidebar--open {
    transform: translateX(0); /* Mostrar con clase adicional */
  }
  
  .app-main {
    margin-left: 0; /* Sin margen en móvil */
  }
}
```

## 🚀 Cómo Usar

El sidebar está completamente integrado. Solo ejecuta:

```bash
npm run dev
```

Navega a través de los items del menú:
- El item activo se resalta automáticamente con React Router
- Cada página tiene contenido placeholder listo para expandir
- El diseño es fiel al Figma original

## 🔧 Personalización

### Cambiar Colores

Edita las variables CSS en `Sidebar.css`:

```css
:root {
  --sidebar-bg: #TU_COLOR;
  --sidebar-active-bg: #TU_COLOR;
  --sidebar-active-text: #TU_COLOR;
  --sidebar-inactive-text: #TU_COLOR;
  --sidebar-border: #TU_COLOR;
}
```

### Agregar Nuevos Items

1. Agrega un objeto al array `menuItems` en `Sidebar.jsx`:

```jsx
{
  id: 'nuevo-item',
  label: 'Nuevo Item',
  path: '/nuevo-item',
  icon: <svg>...</svg>
}
```

2. Crea la página correspondiente
3. Agrega la ruta en `AppRoutes.jsx`

## ✅ Checklist de Implementación

- [x] Sidebar con diseño exacto de Figma
- [x] 11 items de menú con iconos personalizados
- [x] Colores exactos (#171821, #A9DFD8, #878889)
- [x] Fuente Inter con pesos correctos (500, 600)
- [x] Espaciado exacto (9px entre icono y texto)
- [x] Border radius de 6px en item activo
- [x] Ancho fijo de 132px
- [x] Estado activo con React Router NavLink
- [x] 9 páginas placeholder creadas
- [x] Layout responsive
- [x] Scrollbar personalizado
- [x] Item Signout al final con margin-top auto
- [x] Integración completa con App.jsx y routing

## 📸 Comparación con Figma

El sidebar implementado replica exactamente:
- ✅ Orden de los items
- ✅ Colores de fondo y texto
- ✅ Tipografía (Inter, tamaños, pesos)
- ✅ Espaciados y dimensiones
- ✅ Estados activo/inactivo
- ✅ Border radius y efectos

## 🎓 Arquitectura

El sidebar mantiene la **Arquitectura Hexagonal** del proyecto:
- ✅ Componente UI puro (capa de presentación)
- ✅ No contiene lógica de negocio
- ✅ Usa React Router para navegación
- ✅ Separación clara de responsabilidades
- ✅ Fácilmente testeable y modificable
