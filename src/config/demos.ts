export interface DemoMeta {
  id: 'salud' | 'profesional' | 'gastronomia';
  href: string;
  brandName: string;
  sector: string;
  tagline: string;
  description: string;
  highlights: readonly string[];
  identityLabel: string;
  recommendedProjectType: 'business' | 'catalog';
}

export const demosMeta: readonly DemoMeta[] = [
  {
    id: 'salud',
    href: '/demos/salud',
    brandName: 'Clínica Albor',
    sector: 'Salud y consultorios',
    tagline: 'Confianza clínica y solicitud guiada de turnos sin fricción.',
    description:
      'Demostración para una clínica privada de odontología y medicina preventiva: lectura serena, especialidades claras, equipo ilustrativo y solicitud de turno paso a paso.',
    highlights: [
      'Paleta mineral cálida y tipografía de alta legibilidad',
      'Solicitud de turno simulada sin recopilar datos médicos sensibles',
      'Preguntas frecuentes nativas e información de atención siempre a mano',
    ],
    identityLabel: 'Botánica clínica · Luminosa',
    recommendedProjectType: 'business',
  },
  {
    id: 'profesional',
    href: '/demos/profesional',
    brandName: 'Estudio Surco',
    sector: 'Servicios profesionales',
    tagline: 'Autoridad, criterio espacial y casos explorables con detalle.',
    description:
      'Demostración para un estudio de arquitectura y diseño espacial: composición de monografía en carbón y caliza, obras conceptuales en fichas interactivas y consulta directa.',
    highlights: [
      'Identidad oscura y caliza con tipografía editorial monumental',
      'Cuatro proyectos conceptuales con fichas detalladas en diálogo accesible',
      'Consulta contextualizada según tipo de obra o servicio',
    ],
    identityLabel: 'Monografía · Oscura y caliza',
    recommendedProjectType: 'business',
  },
  {
    id: 'gastronomia',
    href: '/demos/gastronomia',
    brandName: 'Tostadero Bruma',
    sector: 'Gastronomía y comercio',
    tagline: 'Carta interactiva filtrable, productos tentadores y reserva simple.',
    description:
      'Demostración para un tostadero de café de especialidad y panadería de masa madre: 12 productos con fotografía dedicada, filtros instantáneos sin recarga y consulta por producto.',
    highlights: [
      'Estética cálida de panadería con precios tabulares claros',
      'Filtros instantáneos por categoría sin perder foco ni scroll',
      'Consulta directa por producto y reserva de mesa simulada con validación',
    ],
    identityLabel: 'Artesanal · Cálida',
    recommendedProjectType: 'catalog',
  },
];
