# Portfolio Personal - Miguel Ángel

Portfolio personal desarrollado con React + Vite, desplegado en GitHub Pages con dominio personalizado.

## 🚀 Tecnologías

- **React 18.2** - Librería de UI
- **Vite 5.1** - Build tool y dev server
- **React Context API** - Gestión de estado (idiomas, loaders)
- **React Icons** - Iconografía
- **React Scroll** - Navegación suave
- **ESLint** - Linting de código

## 🌐 Características

- ✅ Sitio multiidioma (Español/Inglés)
- ✅ Diseño responsive
- ✅ Animaciones y transiciones suaves
- ✅ Sistema de navegación por secciones
- ✅ Desplegado con dominio personalizado
- ✅ CI/CD con GitHub Actions

## 📦 Instalación y Desarrollo

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 🚢 Despliegue

El proyecto está configurado para **despliegue automático** en GitHub Pages mediante GitHub Actions.

### Proceso de despliegue automático:

1. Cada push a la rama `master` dispara el workflow
2. GitHub Actions ejecuta `npm run build`
3. El contenido de `/dist` se despliega automáticamente
4. El sitio se actualiza en `https://miguelap.com`

### Configuración de GitHub Pages:

1. Ve a **Settings** > **Pages** en tu repositorio
2. En **Source**, selecciona: **GitHub Actions**
3. El archivo CNAME se preserva automáticamente en cada build

### Dominio personalizado:

El archivo `public/CNAME` contiene el dominio personalizado (`miguelap.com`) y se copia automáticamente al build.

## 📁 Estructura del Proyecto

```
portfolio/
├── .github/workflows/
│   └── deploy.yml          # Workflow de despliegue
├── public/                 # Assets estáticos
│   ├── CNAME              # Dominio personalizado
│   ├── *.png              # Imágenes
│   └── CV_MIGUEL_2025.pdf
├── src/
│   ├── components/        # Componentes React
│   ├── context/          # Context providers
│   ├── locales/          # Traducciones
│   ├── App.jsx
│   └── main.jsx
├── vite.config.js        # Configuración de Vite
└── package.json
```

## 🌍 Idiomas

El proyecto soporta español e inglés mediante Context API. Las traducciones se encuentran en `src/locales/translations.js`.

## 📝 Notas

- El build genera archivos optimizados en `/dist`
- Todas las imágenes deben estar en `/public` para ser servidas correctamente
- El sitio es una SPA (Single Page Application)

## 📄 Licencia

© 2025 Miguel Ángel - Todos los derechos reservados
