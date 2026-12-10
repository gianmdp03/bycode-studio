export type ProjectType = 'landing' | 'business' | 'catalog' | 'custom';

export type FeatureId =
  | 'auth'
  | 'cms'
  | 'payments'
  | 'booking'
  | 'whatsapp'
  | 'english';

export type TimelineId = 'normal' | 'priority';

export type CurrencyCode = 'USD' | 'ARS';

export interface ProjectTypeConfig {
  id: ProjectType;
  label: string;
  shortLabel: string;
  summary: string;
  idealFor: string;
  minUsd: number;
  maxUsd: number;
  includedFeatures: readonly FeatureId[];
  isOpenScope?: boolean;
}

export interface FeatureConfig {
  id: FeatureId;
  label: string;
  description: string;
  minUsd: number;
  maxUsd: number;
  noteWhenIncluded?: string;
  complexityNote?: string;
}

export interface TimelineConfig {
  id: TimelineId;
  label: string;
  description: string;
  multiplier: number;
}

export interface ExchangeRateConfig {
  enabled: boolean;
  approved: boolean;
  usdToArs: number | null;
  referenceDate: string;
  disclaimer: string;
}

export interface PricingConfig {
  /**
   * Bandera de aprobación comercial.
   * Mientras sea `false`, la interfaz informa claramente que los importes son ilustrativos
   * y `npm run verify:production` advierte que falta aprobación comercial.
   */
  isApproved: boolean;
  approvalStatusNote: string;
  baseCurrency: 'USD';
  roundingStepUsd: number;
  roundingStepArs: number;
  projectTypes: readonly ProjectTypeConfig[];
  features: readonly FeatureConfig[];
  timelines: readonly TimelineConfig[];
  exchangeRate: ExchangeRateConfig;
}

export const pricingConfig: PricingConfig = {
  isApproved: false,
  approvalStatusNote:
    'Valores ilustrativos de referencia sujetos a definición de alcance. No constituyen una oferta contractual definitiva.',
  baseCurrency: 'USD',
  roundingStepUsd: 25,
  roundingStepArs: 5000,
  projectTypes: [
    {
      id: 'landing',
      label: 'Landing de presentación',
      shortLabel: 'Landing Express',
      summary: 'Una página clara y rápida pensada para presentar tu propuesta y generar consultas directas.',
      idealFor: 'Campañas, lanzamientos, profesionales independientes y servicios concretos.',
      minUsd: 250,
      maxUsd: 450,
      includedFeatures: ['whatsapp'],
    },
    {
      id: 'business',
      label: 'Web para mi negocio',
      shortLabel: 'Web comercial',
      summary: 'Sitio completo con varias secciones para explicar servicios, mostrar trayectoria y recibir consultas calificadas.',
      idealFor: 'Consultorios, estudios profesionales, comercios y PyMEs.',
      minUsd: 450,
      maxUsd: 850,
      includedFeatures: ['whatsapp'],
    },
    {
      id: 'catalog',
      label: 'Catálogo o tienda',
      shortLabel: 'Catálogo / Tienda',
      summary: 'Vitrina organizada por categorías con fichas de productos, filtros y flujo de consulta o compra.',
      idealFor: 'Comercios, gastronomía, distribuidoras y marcas con catálogo activo.',
      minUsd: 700,
      maxUsd: 1400,
      includedFeatures: ['whatsapp'],
    },
    {
      id: 'custom',
      label: 'Sistema o aplicación a medida',
      shortLabel: 'Sistema a medida',
      summary: 'Herramienta digital construida alrededor de los procesos reales de tu operación, por etapas.',
      idealFor: 'Paneles internos, portales de clientes, integraciones y automatizaciones.',
      minUsd: 1500,
      maxUsd: 3500,
      includedFeatures: ['whatsapp'],
      isOpenScope: true,
    },
  ],
  features: [
    {
      id: 'whatsapp',
      label: 'Botón o integración de WhatsApp',
      description: 'Accesos directos con mensajes prearmados para que te escriban sin fricción.',
      minUsd: 0,
      maxUsd: 0,
      noteWhenIncluded: 'Incluido sin cargo adicional en todos los proyectos.',
    },
    {
      id: 'cms',
      label: 'Panel para editar contenidos',
      description: 'Te permite actualizar textos, fotos, precios o novedades sin depender de programación.',
      minUsd: 200,
      maxUsd: 450,
    },
    {
      id: 'booking',
      label: 'Reservas o turnos online',
      description: 'Flujo guiado para solicitar o agendar citas, mesas o reuniones según disponibilidad.',
      minUsd: 150,
      maxUsd: 350,
    },
    {
      id: 'payments',
      label: 'Cobros online',
      description: 'Integración con medios de pago locales o internacionales para cobrar señas o compras.',
      minUsd: 180,
      maxUsd: 350,
      complexityNote: 'El alcance final depende del medio de pago elegido y las reglas de facturación.',
    },
    {
      id: 'auth',
      label: 'Inicio de sesión de usuarios',
      description: 'Acceso privado para clientes o miembros del equipo con perfiles y permisos.',
      minUsd: 200,
      maxUsd: 400,
      complexityNote: 'Al incorporar cuentas privadas conviene definir roles y seguridad en el diagnóstico.',
    },
    {
      id: 'english',
      label: 'Versión en inglés',
      description: 'Sitio preparado en dos idiomas para llegar también a clientes del exterior.',
      minUsd: 100,
      maxUsd: 250,
    },
  ],
  timelines: [
    {
      id: 'normal',
      label: 'Plazo normal',
      description: 'Ritmo estándar de diseño, desarrollo y revisiones. Fechas exactas según alcance.',
      multiplier: 1.0,
    },
    {
      id: 'priority',
      label: 'Prioridad o urgencia',
      description: 'Dedicación acelerada sujeta a disponibilidad real de agenda del equipo.',
      multiplier: 1.25,
    },
  ],
  exchangeRate: {
    enabled: false,
    approved: false,
    usdToArs: null,
    referenceDate: '',
    disclaimer: 'Conversión orientativa en pesos argentinos según tipo de cambio de referencia configurado.',
  },
};
