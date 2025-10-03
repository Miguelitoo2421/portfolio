/**
 * Array de Novedades - Fácil de actualizar
 * 
 * CÓMO AÑADIR UNA NUEVA NOTICIA:
 * 1. Copia uno de los objetos existentes
 * 2. Cambia el id (debe ser único)
 * 3. Actualiza titleEs y titleEn
 * 4. Actualiza la fecha (formato: YYYY-MM-DD)
 * 5. Coloca la imagen en /public/ y actualiza la ruta
 * 
 * FORMATO DE FECHA: "YYYY-MM-DD" (ej: "2025-10-02")
 */

export const newsData = [
  {
    id: 1,
    titleEs: "Técnico de Soporte Certificado por Cisco",
    titleEn: "Cisco Certified Support Technician",
    date: "2025-06-10",
    image: "/cisco_curso.png"
  },
  {
    id: 2,
    titleEs: "Programación con IA",
    titleEn: "AI programming",
    date: "2025-09-30",
    image: "/moure_curso.png"
  },
  {
    id: 3,
    titleEs: "n8n automatización de flujos de trabajo",
    titleEn: "n8n workflow automation",
    date: "2025-10-02",
    image: "/n8n_proyect.png"
  }
];

// Ejemplo de cómo añadir una nueva noticia:
// {
//   id: 4,
//   titleEs: "Nueva Certificación AWS",
//   titleEn: "New AWS Certification",
//   date: "2025-11-15",
//   image: "/aws-cert.png"
// }

