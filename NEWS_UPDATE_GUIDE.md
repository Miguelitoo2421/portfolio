# Guía de Actualización de Novedades

## Cómo actualizar el carrusel de novedades

El carrusel de novedades se encuentra en el componente `src/components/News.jsx`.

### Para añadir, editar o eliminar novedades:

1. Abre el archivo `src/components/News.jsx`
2. Busca el array `newsData` al inicio del archivo (línea ~7)
3. Modifica, añade o elimina elementos según necesites

### Estructura de cada noticia:

```javascript
{
  id: 1,                                    // ID único (número)
  titleEs: "Título en Español",            // Título en español
  titleEn: "Title in English",             // Título en inglés
  date: "2025-10-01",                      // Fecha (formato YYYY-MM-DD)
  image: "/news/nombre-imagen.png"         // Ruta de la imagen (relativa a /public)
}
```

### Ejemplo de cómo añadir una nueva noticia:

```javascript
const newsData = [
  // ... novedades existentes ...
  {
    id: 4,
    titleEs: "Nueva Certificación AWS",
    titleEn: "New AWS Certification",
    date: "2025-11-15",
    image: "/news/aws-cert.png"
  }
];
```

### Gestión de imágenes:

1. Las imágenes deben colocarse en la carpeta `public/news/`
2. Formato recomendado: PNG o JPG
3. Tamaño recomendado: 600x400px (ancho x alto)
4. Si no existe la imagen, automáticamente se mostrará un placeholder

### Características del carrusel:

- ✅ Scroll automático infinito
- ✅ Se pausa al pasar el cursor sobre las tarjetas
- ✅ Responsive (se adapta a móvil)
- ✅ Multiidioma (español/inglés)

### Modificar velocidad del carrusel:

En `src/components/News.css`, modifica la duración de la animación:

```css
.carousel-track {
  animation: scroll-horizontal 30s linear infinite;  /* Cambia 30s */
}
```

- Valor mayor = más lento
- Valor menor = más rápido

