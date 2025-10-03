# Guía de Actualización de Novedades

## Cómo actualizar el carrusel de novedades

El carrusel de novedades utiliza datos separados en `src/data/newsData.js`.

### Para añadir, editar o eliminar novedades:

1. Abre el archivo `src/data/newsData.js`
2. Modifica el array `newsData`
3. Añade, edita o elimina elementos según necesites

### Estructura de cada noticia:

```javascript
{
  id: 1,                                    // ID único (número)
  titleEs: "Título en Español",            // Título en español
  titleEn: "Title in English",             // Título en inglés
  date: "2025-10-01",                      // Fecha (formato YYYY-MM-DD)
  image: "/mi-imagen.png"                  // Ruta de la imagen (relativa a /public)
}
```

### Ejemplo de cómo añadir una nueva noticia:

```javascript
export const newsData = [
  // ... novedades existentes ...
  {
    id: 4,
    titleEs: "Nueva Certificación AWS",
    titleEn: "New AWS Certification",
    date: "2025-11-15",
    image: "/aws-cert.png"
  }
];
```

### Gestión de imágenes:

1. Las imágenes deben colocarse en la carpeta `public/`
2. Formato recomendado: PNG o JPG
3. Tamaño recomendado: 800x600px (ancho x alto)
4. Si no existe la imagen, automáticamente se mostrará un placeholder

### Características del carrusel:

- ✅ Navegación con flechas laterales
- ✅ Puntos indicadores clicables
- ✅ Autoplay (se pausa al pasar el cursor)
- ✅ Transiciones suaves
- ✅ Responsive (3 slides desktop, 2 tablet, 1 móvil)
- ✅ Multiidioma (español/inglés)

### Configuración del carrusel:

En `src/components/News.jsx` (líneas 22-23):

```javascript
const autoplayDelay = 5000;      // Tiempo entre cambios (5 segundos)
const transitionSpeed = 500;     // Velocidad de transición (0.5 segundos)
```

**Ajustes:**
- `autoplayDelay`: Mayor valor = cambios más lentos
- `transitionSpeed`: Mayor valor = transición más lenta

