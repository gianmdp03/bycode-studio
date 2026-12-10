export interface ProProject {
  id: string;
  title: string;
  typology: string;
  surface: string;
  context: string;
  materials: string;
  summary: string;
  approach: string;
  deliverables: readonly string[];
  imageKey: 'barranca' | 'caliza' | 'dique' | 'serrano';
}

export interface ProService {
  id: string;
  title: string;
  scope: string;
  description: string;
}

export const profesionalContent = {
  brandName: 'Estudio Surco',
  subtitle: 'Arquitectura y Diseño Espacial',
  nav: [
    { label: 'Obras', href: '#obras' },
    { label: 'Práctica', href: '#practica' },
    { label: 'Servicios', href: '#servicios-estudio' },
    { label: 'Consulta', href: '#consulta' },
  ],
  hero: {
    headline: 'Arquitectura pensada desde la luz, la materia y el paso del tiempo.',
    subheadline:
      'Proyectamos viviendas, espacios culturales y entornos de trabajo donde la estructura se expresa con honestidad y cada metro cuadrado responde a cómo se habita.',
    primaryCta: 'Explorar obras conceptuales',
    secondaryCta: 'Iniciar consulta',
  },
  philosophy: {
    heading: 'Un proyecto bien resuelto reduce decisiones en obra y gana serenidad con los años.',
    body:
      'En Estudio Surco entendemos la arquitectura como un proceso técnico y artesanal a la vez. Antes de dibujar una fachada, estudiamos orientación solar, ventilación cruzada, presupuesto real y envejecimiento de los materiales.',
    principles: [
      {
        title: 'Documentación ejecutiva rigurosa',
        detail: 'Planos constructivos claros, cómputos ordenados y detalles resueltos antes de pisar el terreno.',
      },
      {
        title: 'Materialidad honesta y local',
        detail: 'Hormigón visto, piedra, ladrillo, madera y hierro trabajados en su expresión natural y de bajo mantenimiento.',
      },
      {
        title: 'Seguimiento integral',
        detail: 'Un mismo criterio desde el anteproyecto inicial hasta la dirección de obra y el equipamiento interior.',
      },
    ],
  },
  projectsSection: {
    heading: 'Obras conceptuales seleccionadas',
    disclaimer:
      'Los cuatro casos presentados a continuación son proyectos conceptuales ilustrativos creados para esta demostración de Bycode Studio. No representan clientes ni obras construidas reales.',
    projects: [
      {
        id: 'casa-barranca',
        title: 'Casa Barranca',
        typology: 'Vivienda unifamiliar · Concepto',
        surface: '285 m² cubiertos (referencia)',
        context: 'Terreno en pendiente con arboleda nativa',
        materials: 'Hormigón encofrado en tabla, carpintería de aluminio negro y cielo raso en petiribí.',
        summary:
          'Una planta principal en voladizo que se despega del suelo natural para preservar la pendiente y abrir las áreas sociales hacia la copa de los árboles.',
        approach:
          'El programa separa la zona íntima en el nivel semienterrado, de mayor inercia térmica, y eleva el estar-comedor como un mirador protegido por aleros profundos contra el sol del oeste.',
        deliverables: [
          'Anteproyecto y estudio de implantación topográfica',
          'Documentación ejecutiva estructural y sanitaria',
          'Diseño de carpinterías e iluminación arquitectónica',
        ],
        imageKey: 'barranca',
      },
      {
        id: 'pabellon-caliza',
        title: 'Pabellón Caliza',
        typology: 'Espacio cultural · Concepto',
        surface: '410 m² cubiertos (referencia)',
        context: 'Lote urbano entre medianeras',
        materials: 'Muros portantes revestidos en caliza, pisos de travertino y lucernario continuo.',
        summary:
          'Una galería de planta libre iluminada exclusivamente desde el techo mediante un lucernario geométrico que acompaña el recorrido solar durante el día.',
        approach:
          'Al prescindir de ventanas hacia la calle, las paredes perimetrales se liberan para exhibición y el sonido urbano se atenúa, creando un silencio espacial inmediato al cruzar el acceso.',
        deliverables: [
          'Estudio lumínico y acústico espacial',
          'Proyecto ejecutivo y pliego de licitación',
          'Diseño de mobiliario fijo de recepción',
        ],
        imageKey: 'caliza',
      },
      {
        id: 'oficinas-dique-sur',
        title: 'Oficinas Dique Sur',
        typology: 'Reconversión comercial · Concepto',
        surface: '340 m² reciclados (referencia)',
        context: 'Antiguo depósito industrial de ladrillo',
        materials: 'Ladrillo original recuperado, perfilería de acero negro y roble macizo.',
        summary:
          'Puesta en valor de una nave industrial para un estudio creativo, insertando una caja acústica de madera sin tocar la envolvente histórica.',
        approach:
          'La intervención distingue con claridad lo preexistente de lo nuevo: instalaciones a la vista en bandejas ordenadas, mesas largas de trabajo colaborativo y salas de reunión cerradas con vidrio laminado.',
        deliverables: [
          'Relevamiento patológico y estructural',
          'Interiorismo comercial y acústica de salas',
          'Dirección de obra y coordinación de gremios',
        ],
        imageKey: 'dique',
      },
      {
        id: 'refugio-serrano',
        title: 'Refugio Serrano',
        typology: 'Vivienda de descanso · Concepto',
        surface: '145 m² cubiertos (referencia)',
        context: 'Ladera rocosa de clima seco',
        materials: 'Piedra del lugar en muro seco, madera carbonizada y cubiertas ventiladas.',
        summary:
          'Un volumen compacto y de bajo impacto visual que se apoya sobre la roca existente para ofrecer abrigo térmico durante todo el año.',
        approach:
          'La cocina y la estufa de alto rendimiento articulan el espacio común; las aberturas enmarcan vistas puntuales de las sierras evitando pérdidas térmicas innecesarias.',
        deliverables: [
          'Estrategia bioclimática pasiva',
          'Proyecto ejecutivo adaptado a obra remota',
          'Equipamiento interior a medida',
        ],
        imageKey: 'serrano',
      },
    ] as readonly ProProject[],
  },
  services: [
    {
      id: 'vivienda',
      title: 'Vivienda unifamiliar y reformas integrales',
      scope: 'Anteproyecto · Proyecto ejecutivo · Obra',
      description:
        'Acompañamiento completo desde el análisis del lote o inmueble existente hasta el cierre constructivo y los detalles de terminación.',
    },
    {
      id: 'comercial',
      title: 'Arquitectura comercial y espacios de trabajo',
      scope: 'Locales · Estudios · Oficinas',
      description:
        'Diseño espacial alineado con la operación diaria y la identidad de marca, priorizando durabilidad, acústica y calidad lumínica.',
    },
    {
      id: 'interiorismo',
      title: 'Interiorismo y mobiliario a medida',
      scope: 'Equipamiento · Iluminación · Materialidad',
      description:
        'Resolución integral de carpinterías fijas, paletas de materiales y escenas de iluminación para lograr continuidad entre arquitectura y uso.',
    },
    {
      id: 'factibilidad',
      title: 'Estudios de factibilidad y asesoría previa',
      scope: 'Diagnóstico antes de comprar o construir',
      description:
        'Evaluación normativa, potencial espacial y estimación preliminar de etapas antes de asumir una inversión inmobiliaria.',
    },
  ] as readonly ProService[],
  contact: {
    heading: 'Conversemos sobre tu proyecto o terreno.',
    body:
      'Indicá el tipo de encargo y una breve referencia de lo que imaginás. En esta demo el formulario simula la consulta y genera un mensaje contextualizado hacia Bycode Studio.',
    locationNote: 'Estudio ficticio de demostración · Dirección y matrícula omitidas intencionalmente.',
  },
};
