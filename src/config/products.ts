export interface SaaSProduct {
  id: string;
  name: string;
  category: string;
  summary: string;
  engineeringLesson: string;
}

/**
 * Información estrictamente verificada a partir del contexto provisto por Bycode Software.
 * No incluye URLs inventadas, estadísticas no verificadas ni promesas funcionales externas.
 */
export const saasProducts: readonly SaaSProduct[] = [
  {
    id: 'doctorchart',
    name: 'DoctorChart',
    category: 'Producto SaaS propio en producción',
    summary:
      'Software desarrollado y operado por Bycode Software. Mantenerlo en producción todos los días exige orden, estabilidad y decisiones claras de interfaz.',
    engineeringLesson:
      'Llevamos a los proyectos de Studio esa misma disciplina de usabilidad, confiabilidad y mantenimiento continuo.',
  },
  {
    id: 'pointly',
    name: 'Pointly',
    category: 'Producto SaaS propio en producción',
    summary:
      'Plataforma construida y sostenida por nuestro equipo. Operar software real nos obliga a pensar en rendimiento, evolución y soporte desde el primer día.',
    engineeringLesson:
      'Cada sitio o sistema que diseñamos nace preparado para crecer sin quedar atado a soluciones descartables.',
  },
];
