export interface SaludSpecialty {
  id: string;
  name: string;
  area: string;
  description: string;
  typicalVisit: string;
}

export interface SaludTeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  imageKey: 'doctor-1' | 'doctor-2' | 'doctor-3';
}

export interface SaludFaqItem {
  question: string;
  answer: string;
}

export const saludContent = {
  brandName: 'Clínica Albor',
  tagline: 'Odontología Integral y Medicina Preventiva',
  nav: [
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Equipo', href: '#equipo' },
    { label: 'Instalaciones', href: '#instalaciones' },
    { label: 'Horarios', href: '#horarios' },
    { label: 'Preguntas', href: '#preguntas' },
  ],
  hero: {
    headline: 'Atención odontológica y preventiva pensada para que vengas tranquilo.',
    subheadline:
      'Turnos organizados sin esperas prolongadas, explicaciones claras en cada paso y consultorios luminosos preparados para acompañarte en tus controles periódicos.',
    primaryCta: 'Solicitar turno',
    secondaryCta: 'Conocer especialidades',
    hoursNote: 'Lun a Vie · 8:30 a 19:30 · Sábados 9:00 a 13:00 (horarios ilustrativos)',
  },
  specialties: [
    {
      id: 'odontologia-general',
      name: 'Odontología general y preventiva',
      area: 'Salud bucal',
      description:
        'Controles periódicos, higiene profesional, evaluación diagnóstica y seguimiento preventivo para adultos y familias.',
      typicalVisit: 'Consulta inicial de evaluación y plan de cuidado.',
    },
    {
      id: 'ortodoncia',
      name: 'Ortodoncia y alineadores',
      area: 'Alineación dental',
      description:
        'Estudio de mordida y opciones de tratamiento personalizadas, explicadas paso a paso antes de comenzar.',
      typicalVisit: 'Evaluación integral y opciones según cada caso.',
    },
    {
      id: 'rehabilitacion',
      name: 'Implantología y rehabilitación oral',
      area: 'Restauración',
      description:
        'Planificación coordinada para recuperar función y estética dental con seguimiento ordenado en cada etapa.',
      typicalVisit: 'Diagnóstico clínico y planificación por fases.',
    },
    {
      id: 'medicina-preventiva',
      name: 'Medicina clínica preventiva',
      area: 'Control general',
      description:
        'Chequeos periódicos de rutina, orientación en hábitos cotidianos y seguimiento clínico general en un entorno calmo.',
      typicalVisit: 'Consulta sin apuros con espacio para resolver dudas.',
    },
    {
      id: 'dermatologia',
      name: 'Dermatología clínica',
      area: 'Cuidado de la piel',
      description:
        'Control preventivo de piel y lunares, acompañamiento dermatológico y rutinas de cuidado responsables.',
      typicalVisit: 'Revisión clínica y pautas de prevención.',
    },
    {
      id: 'nutricion',
      name: 'Nutrición clínica',
      area: 'Hábitos y bienestar',
      description:
        'Planes alimentarios realistas adaptados a tu rutina diaria, enfocados en sostenibilidad y salud a largo plazo.',
      typicalVisit: 'Primera entrevista y seguimiento mensual.',
    },
  ] as readonly SaludSpecialty[],
  facilities: {
    heading: 'Un espacio diseñado para bajar el ritmo antes de cada consulta.',
    body:
      'Pensamos la clínica desde la experiencia del paciente: luz natural, salas silenciosas, consultorios equipados y una recepción organizada para que cada turno comience a horario.',
    highlights: [
      {
        title: 'Turnos espaciados y puntuales',
        detail: 'Organizamos la agenda para dedicar tiempo real a escuchar cada consulta sin corridas.',
      },
      {
        title: 'Comunicación clara',
        detail: 'Antes de cualquier procedimiento te explicamos alternativas, etapas y cuidados posteriores.',
      },
      {
        title: 'Ambiente luminoso y accesible',
        detail: 'Consultorios en planta baja, señalización clara y sala de espera confortable.',
      },
    ],
  },
  team: {
    heading: 'Equipo profesional',
    disclaimer:
      'Perfiles ilustrativos creados para esta demostración interactiva de Bycode Studio. No corresponden a profesionales ni matrículas reales.',
    members: [
      {
        id: 'valeria-mendez',
        name: 'Dra. Valeria Méndez (perfil ilustrativo)',
        role: 'Odontología General y Preventiva',
        focus: 'Diagnóstico integral y cuidado conservador',
        bio: 'Enfoque centrado en controles periódicos, explicación clara y acompañamiento respetuoso para pacientes con sensibilidad a la consulta odontológica.',
        imageKey: 'doctor-1',
      },
      {
        id: 'martin-iribarren',
        name: 'Dr. Martín Iribarren (perfil ilustrativo)',
        role: 'Medicina Clínica Preventiva',
        focus: 'Chequeos generales y seguimiento anual',
        bio: 'Acompañamiento clínico ordenado con foco en prevención, organización de estudios de rutina y seguimiento personalizado.',
        imageKey: 'doctor-2',
      },
      {
        id: 'lucia-ferreyra',
        name: 'Dra. Lucía Ferreyra (perfil ilustrativo)',
        role: 'Ortodoncia y Alineadores',
        focus: 'Planificación digital y seguimiento de mordida',
        bio: 'Evaluación integral para jóvenes y adultos priorizando comodidad, claridad en cada etapa y controles ágiles.',
        imageKey: 'doctor-3',
      },
    ] as readonly SaludTeamMember[],
  },
  hoursAndLocation: {
    heading: 'Horarios de atención y ubicación ilustrativa',
    schedule: [
      { days: 'Lunes a viernes', hours: '8:30 a 19:30 hs' },
      { days: 'Sábados', hours: '9:00 a 13:00 hs' },
      { days: 'Domingos y feriados', hours: 'Cerrado' },
    ],
    locationTitle: 'Sede ilustrativa de demostración',
    locationDetail:
      'Barrio residencial céntrico · Planta baja accesible (dirección omitida intencionalmente por tratarse de una demo interactiva).',
    parkingNote: 'Acceso cercano a transporte público y estacionamiento en la zona.',
  },
  faq: [
    {
      question: '¿Cómo funciona la solicitud de turnos desde la web?',
      answer:
        'Elegís la especialidad, el tipo de consulta y tu franja horaria preferida. En una clínica real, recepción recibe el pedido y confirma el horario disponible. En esta demo podés probar el flujo completo sin generar un turno real.',
    },
    {
      question: '¿Tengo que enviar estudios médicos o síntomas por el formulario?',
      answer:
        'No. Para cuidar tu privacidad, el formulario inicial solo solicita especialidad y preferencia horaria. Cualquier información clínica se conversa directamente con el profesional en consultorio.',
    },
    {
      question: '¿Qué conviene llevar a una primera consulta?',
      answer:
        'Tu documento, credencial de cobertura médica si contás con una y, si tenés estudios previos recientes, podés llevarlos en mano al consultorio.',
    },
    {
      question: '¿Se puede reprogramar un turno si surge un imprevisto?',
      answer:
        'Sí. Avisando con anticipación por el canal de recepción es posible mover la fecha para liberar ese espacio a otro paciente.',
    },
    {
      question: '¿Atienden consultas particulares y con reintegro?',
      answer:
        'Las modalidades de atención, coberturas convenidas y facturación para reintegro se informan al confirmar el turno según cada especialidad.',
    },
  ] as readonly SaludFaqItem[],
};
