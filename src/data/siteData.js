/**
 * ============================================================================
 * ÚNICA FUENTE DE VERDAD — PLANTILLA 2: SERVICIOS Y RESERVAS (WHITE-LABEL)
 * ============================================================================
 * Si vienes de Django, piensa en este archivo como el diccionario `context`
 * que envía todos los datos a la plantilla, pero compilado a HTML estático.
 *
 * Ventaja competitiva de esta plantilla:
 * Está diseñada para negocios de servicios (clínicas, profesionales independientes,
 * estudios, talleres técnicos) que muchas veces solo cuentan con 2 fotos buenas
 * (portada + consulta/equipo) y necesitan transmitir seriedad, proceso claro y
 * respaldo real para que el visitante agende por WhatsApp.
 */

export const siteData = {
  // 1. SEO y OpenGraph (vista previa limpia al compartir el enlace por WhatsApp)
  seo: {
    title: 'Pulso Kine | Kinesiología Deportiva y Rehabilitación en Providencia',
    description:
      'Evaluación personalizada, terapia manual y reintegro deportivo en Providencia y a domicilio. Boleta reembolsable en todas las Isapres. Agenda tu hora por WhatsApp.',
    ogImage:
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&h=630&q=80',
    siteUrl: 'https://pulsokine.cl',
  },

  // 2. Información general del negocio / profesional
  business: {
    name: 'Pulso Kine',
    category: 'Kinesiología y Rehabilitación',
    slogan: 'Rehabilitación basada en evidencia para volver a moverte sin dolor.',
    // Formato chileno sin "+" ni espacios: 56 + 9 + 8 dígitos
    whatsapp: '56973124890',
    email: 'contacto@pulsokine.cl',
    location: 'Providencia, Santiago (a pasos de Metro Los Leones)',
    address: 'Av. Providencia 2133, Oficina 504',
    mapsUrl: 'https://maps.google.com/?q=Av.+Providencia+2133,+Providencia,+Chile',
    hours: 'Lunes a viernes 08:30 a 20:00 hrs · Sábados 09:00 a 14:00 hrs',
    defaultWhatsappText:
      '¡Hola Pulso Kine! Me gustaría consultar disponibilidad de horas para evaluación kinesiológica.',
    // Deja en null cualquier red social que el cliente no utilice
    socials: {
      instagram: 'https://instagram.com/pulsokine.cl',
      tiktok: 'https://tiktok.com/@pulsokine.cl',
      linkedin: 'https://linkedin.com/company/pulsokine',
      facebook: null,
    },
  },

  // 3. Portada principal (Hero)
  hero: {
    badge: 'Atención presencial en Providencia y a domicilio · Reembolso Isapre',
    title: 'Recupera tu movimiento con kinesiología uno a uno',
    subtitle:
      'Sesiones individuales de 60 minutos sin compartir box. Combinamos terapia manual, ejercicio terapéutico y seguimiento real para lesiones deportivas, dolores de espalda y postoperatorios.',
    primaryCta: 'Agendar evaluación por WhatsApp',
    secondaryCta: 'Ver servicios y valores',
    whatsappText:
      'Hola Pulso Kine, quiero agendar una evaluación kinesiológica inicial. ¿Qué horarios tienen esta semana?',
    image:
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1400&h=1050&q=80',
    imageAlt:
      'Kinesióloga realizando terapia manual de columna dorsal en camilla clínica en Pulso Kine',
    // Tarjeta breve de respaldo visible bajo/junto a la imagen principal
    trustCard: {
      rating: '4.9 / 5',
      title: 'Boleta reembolsable en todas las Isapres',
      subtitle: 'Kinesiólogos titulados con registro en la Superintendencia de Salud.',
    },
  },

  // 4. Franja de 4 métricas de autoridad y confianza
  metrics: [
    {
      value: '+1.400',
      label: 'Pacientes atendidos',
      detail: 'Deportistas amateur, oficinas y postoperatorios',
    },
    {
      value: '60 min',
      label: 'Atención 100% uno a uno',
      detail: 'Sin compartir box ni rotar de profesional',
    },
    {
      value: '4.9 ★',
      label: 'Evaluación en Google',
      detail: 'Respaldado por reseñas verificadas en Santiago',
    },
    {
      value: 'Isapre',
      label: 'Reembolso directo',
      detail: 'Boleta electrónica emitida el mismo día',
    },
  ],

  // 5. Catálogo de 6 servicios en tarjetas Bento (no exige 6 fotos separadas)
  servicesSection: {
    eyebrow: 'Servicios y valores',
    title: 'Tratamientos diseñados según tu diagnóstico',
    subtitle:
      'Todas las sesiones incluyen evaluación continua y pauta de ejercicios en video para casa. Escríbenos por WhatsApp para coordinar tu horario.',
    ctaLabel: 'Agendar por WhatsApp',
  },

  services: [
    {
      id: 'evaluacion-kinesiologica',
      name: 'Evaluación Kinesiológica Inicial',
      category: 'Primer paso',
      duration: '60 min',
      modality: 'Presencial',
      description:
        'Diagnóstico funcional completo para encontrar el origen real de tu molestia, definir objetivos claros y comenzar el tratamiento desde el día uno.',
      features: [
        'Pruebas de movilidad, fuerza y postura',
        'Primera intervención de terapia manual',
        'Plan de sesiones y ejercicios para casa',
      ],
      price: '$32.000',
      highlighted: true,
      icon: 'clipboard',
      whatsappText:
        'Hola Pulso Kine, quiero agendar la Evaluación Kinesiológica Inicial ($32.000). ¿Qué horas tienen disponibles?',
    },
    {
      id: 'rehabilitacion-deportiva',
      name: 'Rehabilitación Deportiva y Reintegro',
      category: 'Deporte',
      duration: '60 min',
      modality: 'Presencial',
      description:
        'Tratamiento específico para esguinces, tendinitis, desgarros y lesiones de rodilla o tobillo con progresión de cargas hasta volver a entrenar seguro.',
      features: [
        'Readaptación específica a running, pádel o gimnasio',
        'Control de carga y prevención de recaídas',
        'Acceso a sala de ejercicio terapéutico',
      ],
      price: '$35.000',
      highlighted: false,
      icon: 'activity',
      whatsappText:
        'Hola Pulso Kine, quiero consultar por sesiones de Rehabilitación Deportiva y Reintegro.',
    },
    {
      id: 'dolor-columna-cervical',
      name: 'Terapia Manual y Dolor de Espalda',
      category: 'Columna',
      duration: '50 min',
      modality: 'Presencial',
      description:
        'Alivio efectivo para lumbago, cervicalgia, bruxismo y sobrecarga por teletrabajo mediante técnicas manuales suaves y fortalecimiento activo.',
      features: [
        'Liberación miofascial y movilidad articular',
        'Ergonomía práctica para escritorio',
        'Rutina breve anti-recidiva de 10 minutos',
      ],
      price: '$32.000',
      highlighted: false,
      icon: 'shield',
      whatsappText:
        'Hola Pulso Kine, necesito agendar Terapia Manual y Dolor de Espalda por molestias cervicales/lumbares.',
    },
    {
      id: 'rehabilitacion-postoperatoria',
      name: 'Kinesiología Postoperatoria',
      category: 'Traumatología',
      duration: '60 min',
      modality: 'Presencial / Domicilio',
      description:
        'Acompañamiento seguro tras cirugías de ligamento cruzado, meniscos, manguito rotador o prótesis, en coordinación con el protocolo de tu traumatólogo.',
      features: [
        'Manejo de inflamación y recuperación de rango',
        'Informes de avance para control médico',
        'Opción de pack de 10 sesiones con descuento',
      ],
      price: '$36.000',
      highlighted: false,
      icon: 'heart',
      whatsappText:
        'Hola Pulso Kine, quiero cotizar Kinesiología Postoperatoria (sesión o pack de 10 sesiones).',
    },
    {
      id: 'kinesiologia-domicilio',
      name: 'Kinesiología a Domicilio',
      category: 'A domicilio',
      duration: '60 min',
      modality: 'Sector Oriente / Centro',
      description:
        'Llevamos camilla portátil y equipamiento terapéutico a tu casa u oficina. Ideal para adultos mayores, movilidad reducida o postoperatorios recientes.',
      features: [
        'Cobertura en Providencia, Ñuñoa, Las Condes y Vitacura',
        'Todo el material clínico incluido',
        'Horario flexible coordinado por WhatsApp',
      ],
      price: '$45.000',
      highlighted: false,
      icon: 'home',
      whatsappText:
        'Hola Pulso Kine, quisiera consultar disponibilidad para Kinesiología a Domicilio en mi comuna.',
    },
    {
      id: 'descarga-recuperacion',
      name: 'Descarga Muscular y Recuperación',
      category: 'Preventivo',
      duration: '45 min',
      modality: 'Presencial',
      description:
        'Sesión focalizada para soltar fatiga acumulada antes o después de competencias de running, ciclismo, trail o semanas de alta intensidad.',
      features: [
        'Masoterapia deportiva profunda y estiramientos',
        'Terapia de percusión y ventosas si aplica',
        'Recomendaciones de recuperación activa',
      ],
      price: '$28.000',
      highlighted: false,
      icon: 'bolt',
      whatsappText:
        'Hola Pulso Kine, quiero reservar una sesión de Descarga Muscular y Recuperación ($28.000).',
    },
  ],

  // 6. Proceso en 3 pasos ("Cómo trabajamos")
  processSection: {
    eyebrow: 'Cómo funciona',
    title: 'Tu recuperación en 3 pasos claros',
    subtitle:
      'Sin formularios largos ni esperas eternas: coordinas directo con el equipo y desde la primera sesión te vas con un plan concreto.',
  },

  processSteps: [
    {
      step: '01',
      title: 'Nos escribes por WhatsApp',
      description:
        'Cuéntanos brevemente tu molestia, lesión o si tienes orden médica. Te respondemos en minutos con las horas disponibles esta semana.',
    },
    {
      step: '02',
      title: 'Evaluación completa uno a uno',
      description:
        'Dedica 60 minutos exclusivos con tu kinesiólogo para evaluar el origen del problema e iniciar tratamiento manual y activo de inmediato.',
    },
    {
      step: '03',
      title: 'Plan progresivo y alta real',
      description:
        'Recibes tu pauta de ejercicios en video, seguimiento por WhatsApp entre sesiones y boleta lista para reembolsar en tu Isapre.',
    },
  ],

  // 7. Sección Nosotros / Estudio y Credenciales
  about: {
    eyebrow: 'Nuestro enfoque',
    title: 'Un estudio clínico luminoso donde el tiempo es 100% para ti',
    paragraphs: [
      'Creamos Pulso Kine en Providencia para dejar atrás las sesiones apuradas donde un profesional atiende a cuatro personas a la vez. Creemos que una buena rehabilitación combina manos expertas, ejercicio bien dosificado y educación clara para que entiendas qué ocurre en tu cuerpo.',
      'Nuestro equipo está formado por kinesiólogos especialistas en traumatología y deporte con registro vigente en la Superintendencia de Salud, trabajando en boxes privados y una sala equipada para reintegro funcional real.',
    ],
    image:
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&h=750&q=80',
    imageAlt:
      'Sala luminosa de rehabilitación funcional y reintegro deportivo equipada en Pulso Kine',
    credentials: [
      {
        icon: 'award',
        title: 'Registro Superintendencia de Salud',
        description:
          'Equipo titulado con posgrado en terapia manual ortopédica y kinesiología deportiva.',
      },
      {
        icon: 'receipt',
        title: 'Boleta reembolsable y packs',
        description:
          'Emitimos boleta electrónica al instante para reembolso en Isapres y seguros complementarios.',
      },
      {
        icon: 'mapPin',
        title: 'A 3 minutos de Metro Los Leones',
        description:
          'Boxes privados climatizados, fácil acceso en transporte público y estacionamiento cercano.',
      },
    ],
  },

  // 8. Testimonios de pacientes / clientes (prueba social de alto impacto)
  testimonialsSection: {
    eyebrow: 'Experiencias reales',
    title: 'Lo que dicen quienes ya se atendieron con nosotros',
    subtitle:
      'La mayor parte de nuestros pacientes llegan recomendados por amigos, clubes deportivos y traumatólogos.',
  },

  testimonials: [
    {
      quote:
        'Llegué con una tendinitis rotuliana que llevaba cuatro meses impidiéndome correr. Desde la primera evaluación entendí por qué me dolía y en seis sesiones volví a trotar 10K sin molestias.',
      author: 'Matías Rojas',
      context: 'Corredor amateur · Providencia',
      service: 'Rehabilitación Deportiva',
      rating: 5,
    },
    {
      quote:
        'La diferencia de que te atiendan una hora completa uno a uno es enorme. Me ayudaron con un lumbago fuerte por teletrabajo y la pauta de ejercicios cortos me cambió la rutina diaria.',
      author: 'Camila Fuentes',
      context: 'Arquitecta · Ñuñoa',
      service: 'Terapia Manual y Espalda',
      rating: 5,
    },
    {
      quote:
        'Contratamos kinesiología a domicilio para el postoperatorio de rodilla de mi mamá. Puntuales, súper humanos, con todo el equipamiento y boleta lista para el reembolso en Isapre.',
      author: 'Rodrigo Valenzuela',
      context: 'Las Condes',
      service: 'Kinesiología a Domicilio',
      rating: 5,
    },
  ],

  // 9. Preguntas frecuentes (en layout 2 columnas con `<details>` nativo)
  faqSection: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Todo claro antes de tu primera sesión',
    subtitle:
      '¿Tienes una duda específica sobre tu lesión, tu previsión o cobertura a domicilio? Escríbenos directo y te orientamos sin compromiso.',
    ctaLabel: 'Consultar por WhatsApp',
  },

  faq: [
    {
      question: '¿Cómo funciona el reembolso con Isapre y qué medios de pago aceptan?',
      answer:
        'Trabajamos con pago particular al finalizar cada sesión (transferencia electrónica, débito o crédito) y te enviamos de inmediato tu boleta electrónica de honorarios con el código de prestación para reembolsar en tu Isapre o seguro complementario. También contamos con packs de 5 y 10 sesiones con tarifa preferencial.',
    },
    {
      question: '¿Necesito orden médica para agendar una evaluación?',
      answer:
        'No es obligatoria para realizar tu evaluación inicial ni sesiones preventivas o de descarga muscular. Sin embargo, si planeas reembolsar en tu Isapre o vienes de una cirugía reciente, te recomendamos traer tu orden médica o epicrisis para acelerar el trámite y coordinar con tu traumatólogo.',
    },
    {
      question: '¿Cómo agendo o reagendo una hora si me surge un imprevisto?',
      answer:
        'Todo el agendamiento se coordina directamente por WhatsApp en menos de dos minutos. Si necesitas cambiar tu hora, puedes reagendar sin costo avisándonos con al menos 12 horas de anticipación.',
    },
    {
      question: '¿Qué comunas cubren a domicilio y hay estacionamiento en la consulta?',
      answer:
        'Las visitas a domicilio cubren Providencia, Ñuñoa, Las Condes, Vitacura y Santiago Centro. Si vienes a nuestra consulta presencial en Av. Providencia 2133, estamos a 3 minutos caminando de Metro Los Leones y existen estacionamientos subterráneos públicos en la misma cuadra.',
    },
  ],

  // 10. Banner de cierre de alta conversión
  ctaBanner: {
    title: '¿Listo para volver a moverte sin dolor?',
    subtitle:
      'Agenda hoy tu evaluación kinesiológica uno a uno y da el primer paso con un plan hecho a tu medida.',
    buttonText: 'Agendar mi hora por WhatsApp',
    whatsappText:
      '¡Hola Pulso Kine! Quiero agendar una hora esta semana. ¿Me indican la disponibilidad?',
    note: 'Respuesta rápida en horario hábil · Sin pagos por adelantado',
  },
};
