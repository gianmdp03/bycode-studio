import type { ProjectType } from '@/config/pricing';

export interface StudioServiceItem {
  id: string;
  name: string;
  tag: string;
  summary: string;
  bestFor: string;
  capabilities: readonly string[];
  estimatorType: ProjectType;
  secondaryEstimatorType?: ProjectType;
  secondaryLabel?: string;
}

export interface StudioProcessStage {
  stage: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface StudioFaqItem {
  question: string;
  answer: string;
}

export const studioContent = {
  nav: [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Demos', href: '#demos' },
    { label: 'Presupuestador', href: '#presupuestador' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Preguntas', href: '#preguntas' },
  ],
  hero: {
    headline: 'Sitios web y software a medida que trabajan para tu negocio.',
    subheadline:
      'Diseñamos y desarrollamos páginas comerciales, catálogos y aplicaciones personalizadas con el estándar de un equipo argentino que también construye y opera productos SaaS propios.',
    primaryCta: 'Calcular presupuesto',
    secondaryCta: 'Recorrer demos reales',
    trustNote: 'Unidad comercial de Bycode Software · Ingeniería propia detrás de DoctorChart y Pointly.',
  },
  services: {
    heading: 'Soluciones pensadas para cada etapa de tu negocio',
    intro:
      'Elegí el punto de partida que mejor encaja con lo que hoy necesitás resolver. Cada línea puede cotizarse en segundos desde el presupuestador o consultarse por WhatsApp.',
    items: [
      {
        id: 'landing-express',
        name: 'Landing Express',
        tag: 'Captación directa',
        summary:
          'Una página enfocada en explicar con claridad qué ofrecés, generar confianza desde el primer segundo y convertir visitas en consultas concretas por WhatsApp.',
        bestFor: 'Lanzamientos, campañas publicitarias, profesionales independientes y servicios específicos.',
        capabilities: [
          'Diseño a medida con identidad propia, sin plantillas repetidas',
          'Lectura ágil y cómoda en celulares desde el primer vistazo',
          'Carga rápida y estructura SEO inicial para buscadores',
          'Botones de contacto directo con mensajes preparados',
        ],
        estimatorType: 'landing',
      },
      {
        id: 'web-comercial-catalogo',
        name: 'Web comercial, catálogo o tienda',
        tag: 'Presencia y ventas',
        summary:
          'Sitios completos para negocios que necesitan ordenar servicios, mostrar productos por categorías y facilitar pedidos, reservas o consultas comerciales.',
        bestFor: 'Consultorios, estudios profesionales, comercios, gastronomía y PyMEs en crecimiento.',
        capabilities: [
          'Arquitectura de varias secciones con navegación clara',
          'Catálogo o menú filtrable con fichas de productos',
          'Integración opcional de turnos, cobros online o panel editable',
          'Base preparada para crecer y sumar idiomas en el futuro',
        ],
        estimatorType: 'business',
        secondaryEstimatorType: 'catalog',
        secondaryLabel: 'Cotizar catálogo / tienda',
      },
      {
        id: 'sistemas-medida',
        name: 'Aplicaciones y sistemas a medida',
        tag: 'Ingeniería por etapas',
        summary:
          'Herramientas digitales diseñadas alrededor de la operación real de tu empresa cuando las planillas o soluciones genéricas ya te quedan chicas.',
        bestFor: 'Portales de clientes, paneles internos, gestión operativa e integraciones entre sistemas.',
        capabilities: [
          'Desarrollo frontend y backend según las necesidades del proyecto',
          'Gestión de usuarios, roles, permisos y flujos privados',
          'Automatización de tareas repetitivas e integraciones externas',
          'Planificación por etapas para validar valor antes de escalar',
        ],
        estimatorType: 'custom',
      },
    ] as readonly StudioServiceItem[],
  },
  authority: {
    heading: 'No somos una agencia de plantillas: operamos software propio en producción.',
    intro:
      'Bycode Studio nace dentro de Bycode Software. Construir y mantener nuestros propios productos SaaS nos da un criterio técnico y de producto que trasladamos directo a la web o herramienta de tu negocio.',
    pillars: [
      {
        title: 'Diseño con criterio comercial',
        detail: 'Cada decisión visual busca que tu cliente entienda rápido tu propuesta y encuentre el siguiente paso sin perderse.',
      },
      {
        title: 'Velocidad real en celulares',
        detail: 'Optimizamos código, imágenes y tipografías para que tu sitio abra rápido incluso en conexiones móviles.',
      },
      {
        title: 'Arquitectura mantenible',
        detail: 'Evitamos soluciones frágiles difíciles de actualizar: construimos bases claras pensadas para durar.',
      },
    ],
  },
  demos: {
    heading: 'Probá cómo se siente una web bien construida antes de decidir.',
    intro:
      'En lugar de mostrarte maquetas estáticas, armamos tres sitios completos y navegables de rubros distintos. Cada uno tiene su propia identidad visual, navegación e interacciones reales.',
  },
  estimator: {
    heading: 'Obtené una referencia inicial de inversión en menos de un minuto.',
    intro:
      'Seleccioná el tipo de proyecto, las funciones que necesitás y el plazo deseado. Al terminar podés enviarnos el resumen directo por WhatsApp para conversar el alcance real.',
  },
  process: {
    heading: 'Un proceso claro, sin vueltas técnicas ni sorpresas.',
    intro:
      'Trabajamos en cuatro etapas concretas para que siempre sepas en qué instancia está tu proyecto y qué viene después.',
    stages: [
      {
        stage: 'Diagnóstico',
        title: 'Entendemos tu negocio y tu objetivo',
        summary:
          'Conversamos sobre qué vendés, quién te consulta y qué problema querés resolver. Definimos alcance, prioridades y presupuesto definitivo antes de empezar.',
        outcome: 'Alcance claro y propuesta cerrada.',
      },
      {
        stage: 'Diseño',
        title: 'Definimos estructura, textos e identidad',
        summary:
          'Organizamos la información para que sea fácil de leer en celular y escritorio, construyendo una dirección visual propia acorde a tu rubro.',
        outcome: 'Propuesta visual validada antes de programar.',
      },
      {
        stage: 'Desarrollo',
        title: 'Construimos con foco en velocidad y detalle',
        summary:
          'Programamos cada sección, interacción y formulario cuidando accesibilidad, SEO técnico y rendimiento real en dispositivos cotidianos.',
        outcome: 'Sitio o sistema funcional listo para revisión.',
      },
      {
        stage: 'Lanzamiento',
        title: 'Probamos todo y dejamos lista la publicación',
        summary:
          'Verificamos enlaces, formularios, velocidad y visualización en distintos tamaños de pantalla, y te acompañamos en la puesta en marcha con tu dominio.',
        outcome: 'Proyecto publicado y funcionando.',
      },
    ] as readonly StudioProcessStage[],
  },
  faq: {
    heading: 'Preguntas frecuentes antes de iniciar un proyecto',
    intro: 'Respuestas directas sobre tiempos, publicación, presupuestos y cómo trabajamos.',
    items: [
      {
        question: '¿Los valores del presupuestador son precios finales cerrados?',
        answer:
          'No. Funcionan como una referencia inicial orientativa para que tengas orden de magnitud antes de escribirnos. El presupuesto definitivo se arma luego de conversar tu caso concreto, la cantidad de contenido y las integraciones necesarias.',
      },
      {
        question: '¿Cuánto demora desarrollar un sitio o sistema?',
        answer:
          'El plazo depende del alcance, la complejidad de las funciones y la disponibilidad de textos e imágenes. En la etapa de diagnóstico acordamos un cronograma realista por etapas antes de arrancar.',
      },
      {
        question: '¿Necesito tener dominio y hosting propios?',
        answer:
          'Si ya tenés dominio o alojamiento, podemos trabajar sobre lo que tenés. Si todavía no contás con ellos, te orientamos paso a paso para registrar tu dominio a tu nombre y elegir una opción rápida y confiable según el proyecto.',
      },
      {
        question: '¿Cómo se acuerdan las formas de pago?',
        answer:
          'Las condiciones y etapas de pago se definen en la propuesta comercial según el tamaño y duración del proyecto. Podés consultarnos por WhatsApp para evaluar la modalidad más conveniente.',
      },
      {
        question: '¿El sitio va a verse bien en celulares y tablets?',
        answer:
          'Sí. Diseñamos y probamos cada pantalla desde celulares pequeños hasta monitores de escritorio, asegurando lectura cómoda, botones fáciles de tocar y tiempos de carga rápidos.',
      },
      {
        question: '¿Voy a poder editar textos, precios o productos después?',
        answer:
          'Depende de lo que prefieras. Si necesitás actualizar información con frecuencia, podemos incorporar un panel simple de edición de contenidos o acordar un esquema de actualizaciones periódicas con nuestro equipo.',
      },
      {
        question: '¿Qué pasa con el código y los materiales del proyecto?',
        answer:
          'El alcance de entrega, acceso al repositorio y titularidad de los entregables queda especificado por escrito en la propuesta comercial que se aprueba antes de iniciar el trabajo.',
      },
      {
        question: '¿Ofrecen mantenimiento y soporte después del lanzamiento?',
        answer:
          'Sí. Podemos acompañarte con soporte evolutivo, mejoras, nuevas secciones o mantenimiento técnico según lo que necesite tu negocio una vez que el sitio está online.',
      },
      {
        question: '¿También desarrollan sistemas con backend, usuarios o integraciones?',
        answer:
          'Sí. Aunque esta web comercial de Bycode Studio está construida de forma estática por velocidad, nuestro equipo desarrolla aplicaciones completas con base de datos, autenticación, paneles e integraciones cuando el proyecto del cliente lo requiere.',
      },
    ] as readonly StudioFaqItem[],
  },
  ctaClose: {
    heading: '¿Querés conversar sobre tu próximo sitio o sistema?',
    body: 'Contanos en pocas líneas a qué se dedica tu negocio y qué te gustaría lograr. Respondemos con claridad y sin compromiso.',
    buttonLabel: 'Iniciar consulta por WhatsApp',
    copyButtonLabel: 'Copiar mensaje de consulta',
  },
};
