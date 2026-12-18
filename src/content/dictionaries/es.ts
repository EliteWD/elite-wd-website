import type { Dictionary } from "./en";

/** Única fuente para todos los CTA principales de estimado (nav, hero, tarjetas, barras, planificador, comprobador). */
const estimateCta = "Solicitar estimado gratis";

export const es: Dictionary = {
  common: {
    skipToContent: "Saltar al contenido",
    nav: {
      home: "Inicio",
      windows: "Ventanas de impacto",
      doors: "Puertas de impacto",
      financing: "Financiamiento",
      areas: "Áreas de servicio",
      about: "Nosotros",
      contact: "Contacto",
      menu: "Menú",
      close: "Cerrar",
    },
    language: {
      label: "Idioma",
      switchTo: "English",
    },
    cta: {
      estimate: estimateCta,
      estimateShort: estimateCta,
      call: "Llamar",
      learnMore: "Más información",
      explore: "Explorar",
      viewAll: "Ver todo",
      payments: "Ver pagos mensuales",
      financingOptions: "Ver mis opciones",
    },
    announcement: {
      text: "Financiamiento disponible —",
      link: "mira tus opciones en 2 minutos",
    },
    footer: {
      tagline: "Ventanas y puertas de impacto, instaladas en todo el suroeste de Florida.",
      products: "Productos",
      company: "Empresa",
      contact: "Contacto",
      areas: "Áreas que servimos",
      license: "Licencia FL",
      registeredInsured: "Empresa registrada y asegurada",
      rights: "Todos los derechos reservados.",
      privacy: "Política de privacidad",
      terms: "Términos",
    },
  },

  meta: {
    home: {
      title: "Ventanas y puertas de impacto en el suroeste de Florida",
      description:
        "Ventanas y puertas de impacto contra huracanes instaladas en Cape Coral, Fort Myers, Naples y todo el suroeste de Florida. Más de 15 años de experiencia acumulada por nuestro equipo. Cada proyecto con supervisión directa del dueño. Empresa registrada y asegurada. Estimados gratis en casa.",
    },
    windows: {
      title: "Ventanas de impacto",
      description:
        "Ventanas de impacto para hogares del suroeste de Florida: single-hung, correderas, fijas y formas a medida, con vidrio laminado y eficiente.",
    },
    doors: {
      title: "Puertas de impacto",
      description:
        "Puertas corredizas, francesas y de entrada resistentes a impacto, fabricadas para el suroeste de Florida e instaladas con permisos e inspecciones incluidos.",
    },
    areas: {
      title: "Áreas de servicio",
      description:
        "Instalamos ventanas y puertas de impacto en los condados de Lee, Collier y Charlotte, incluyendo Fort Myers, Cape Coral, Naples, Bonita Springs y Estero.",
    },
    about: {
      title: "Nosotros",
      description:
        "Una empresa registrada y asegurada del suroeste de Florida, con más de 15 años de experiencia acumulada por su equipo, especializada en la venta e instalación de ventanas y puertas de impacto. Cada proyecto cuenta con supervisión directa del dueño.",
    },
    contact: {
      title: "Estimado gratis",
      description:
        "Solicita un estimado gratis en casa para ventanas y puertas de impacto en cualquier parte del suroeste de Florida.",
    },
    financing: {
      title: "Financiamiento",
      description:
        "Paga tus ventanas y puertas de impacto mes a mes con Hearth: una sola solicitud, más de 15 prestamistas, proyectos de $1,000 a $250,000. Ver tus opciones no afecta tu crédito.",
    },
    privacy: {
      title: "Política de privacidad",
      description:
        "Cómo Elite W&D Installers LLC recopila, usa y protege la información que compartes a través de elitewdi.com.",
    },
    terms: {
      title: "Términos",
      description:
        "Términos de uso de elitewdi.com, de los estimados gratis y de los mensajes de texto de Elite W&D Installers LLC.",
    },
  },

  home: {
    hero: {
      label: "Ventanas y puertas de impacto",
      title: "Hechas para la tormenta.\nDiseñadas para la vista.",
      subtitle:
        "Vidrio certificado contra huracanes, instalado con precisión en todo el suroeste de Florida.",
    },
    trust: [
      { stat: "+15 años", label: "de experiencia acumulada por nuestro equipo" },
      { stat: "Registrada", label: "y totalmente asegurada" },
      { stat: "100%", label: "de los proyectos con supervisión directa del dueño" },
      { stat: "Fabricantes", label: "líderes del mercado" },
    ],
    highlight: {
      eyebrow: "Protección lista antes de que llegue la tormenta",
      title: "Cuando el viento sube, tu casa ya está preparada.",
      body: "No tienes que sacar paneles, instalarlos ni esperar al último momento. Tus puertas y ventanas de impacto están diseñadas para ayudarte a proteger tu hogar todos los días, manteniendo la luz y la comodidad dentro.",
      tagline: "Más protección. Menos estrés. Más tranquilidad.",
    },
    features: {
      title: "Cada abertura, diseñada con ingeniería.",
      items: [
        {
          stat: "Resistente a impacto",
          label: "Probado contra escombros",
          body: "Los productos cuentan con Aprobación de Producto de Florida para las presiones e impactos de un huracán.",
        },
        {
          stat: "Filtro UV",
          label: "Protege tus interiores",
          body: "La capa laminada filtra la luz ultravioleta que decolora pisos y muebles.",
        },
        {
          stat: "Siempre lista",
          label: "Sin paneles",
          body: "La protección está en el vidrio: no hay nada que instalar antes de una tormenta.",
        },
        {
          stat: "Más silencio",
          label: "Menos ruido exterior",
          body: "El vidrio laminado reduce notablemente el ruido del tráfico, el viento y el vecindario.",
        },
        {
          stat: "Low-E",
          label: "Vidrio eficiente",
          body: "Los recubrimientos de baja emisividad ayudan a mantener el calor afuera y el aire acondicionado adentro.",
        },
      ],
    },
    products: {
      title: "Elige tu protección.",
      body: "Trabajamos con una amplia variedad de fabricantes líderes, para que cada recomendación se elija pensando en tu hogar y no en el catálogo de una sola marca.",
      windows: {
        name: "Ventanas de impacto",
        tagline: "Claridad que no cede.",
        body: "Single-hung, correderas horizontales, fijas y formas arquitectónicas a medida.",
      },
      doors: {
        name: "Puertas de impacto",
        tagline: "Abiertas al exterior. Cerradas a la tormenta.",
        body: "Puertas corredizas, francesas y de entrada con vidrio y herrajes resistentes a impacto.",
      },
    },
    brands: {
      title: "Fabricantes con los que trabajamos.",
      body: "Instalamos ventanas y puertas de impacto de fabricantes del sur de Florida, aprobadas por el Código de Construcción de Florida.",
      note: "Ventanas y puertas de impacto",
    },
    comparison: {
      title: "¿Ventanas de impacto o paneles anticiclónicos?",
      subtitle:
        "Ambos protegen tus aberturas. La diferencia está en cómo te preparas antes de una tormenta.",
      impact: "Ventanas de impacto",
      shutters: "Paneles anticiclónicos",
      rows: [
        { label: "Protección antes de una tormenta", impact: "Siempre instalada", shutters: "Requieren instalación" },
        { label: "Luz natural durante la tormenta", impact: "Mantiene la entrada de luz", shutters: "Puede reducirse o bloquearse, según el panel" },
        { label: "Preparación previa", impact: "No requiere instalación adicional", shutters: "Deben colocarse antes de la tormenta" },
        { label: "Reducción de ruido exterior", impact: "Puede ayudar a reducirlo", shutters: "No están diseñados para reducir ruido" },
        { label: "Protección UV", impact: "Disponible según la configuración del vidrio", shutters: "No es su función principal" },
        { label: "Espacio de almacenamiento", impact: "No requiere almacenamiento", shutters: "Puede requerir espacio para los paneles" },
      ],
    },
    process: {
      title: "De la primera visita a la inspección final.",
      steps: [
        { title: "Consulta gratis", body: "Visitamos tu casa, medimos cada abertura y te mostramos estilos, vidrios y marcos." },
        { title: "Cotización clara", body: "Una propuesta detallada y desglosada. Sin presión, sin sorpresas." },
        { title: "Permisos y pedido", body: "Facilitamos la obtención de permisos y pedimos productos fabricados a la medida exacta." },
        { title: "Instalación", body: "Nuestro equipo instala, sella y termina cada abertura, y deja tu casa limpia." },
        { title: "Inspección final", body: "Revisamos todo contigo una vez terminada la instalación y volvemos el día de la inspección final del condado o ciudad para acompañarte en el proceso." },
      ],
    },
    areas: {
      title: "Locales del suroeste de Florida.",
      body: "Servimos a propietarios en los condados de Lee, Collier y Charlotte.",
    },
    faq: {
      title: "Preguntas frecuentes.",
      items: [
        {
          q: "¿Qué hace que una ventana sea “de impacto”?",
          a: "Las ventanas de impacto usan vidrio laminado —dos vidrios unidos a una capa intermedia resistente— en un marco reforzado. El conjunto se prueba contra escombros arrastrados por el viento y ciclos repetidos de presión, y el vidrio permanece en el marco aunque se agriete.",
        },
        {
          q: "¿Con qué marcas trabajan?",
          a: "Trabajamos con una variedad de fabricantes líderes de ventanas y puertas de impacto. En lugar de imponer una sola marca, te recomendamos el producto que mejor se adapta a las aberturas, el estilo y el presupuesto de tu hogar, siempre con Aprobación de Producto de Florida.",
        },
        {
          q: "¿Necesito permiso para cambiar ventanas o puertas?",
          a: "En la mayoría de las ciudades y condados del suroeste de Florida, sí. Nosotros tramitamos el permiso, instalamos según el código y coordinamos la inspección final.",
        },
        {
          q: "¿Las ventanas de impacto pueden bajar mi seguro?",
          a: "Las aseguradoras de Florida deben ofrecer descuentos por medidas de mitigación de viento, y las aberturas de impacto son una de ellas. Una inspección de mitigación de viento después de la instalación lo documenta para tu aseguradora.",
        },
        {
          q: "¿Cuánto tiempo toma el proceso?",
          a: "La instalación suele tomar unos pocos días en una casa típica. Los tiempos de fabricación varían según el producto, por eso tu estimado incluye un cronograma específico.",
        },
        {
          q: "¿Todavía necesitaré paneles anticiclónicos?",
          a: "No. Las ventanas y puertas de impacto bien instaladas ofrecen la protección por sí solas, así que esas aberturas ya no necesitan paneles.",
        },
        {
          q: "¿Ofrecen financiamiento?",
          a: "Sí, a través de nuestro socio Hearth: con una sola solicitud te conecta con más de 15 prestamistas, para proyectos de $1,000 a $250,000 y puntajes de crédito desde 550. Financiamiento sujeto a aprobación de crédito; Hearth no es un prestamista, y las tasas y condiciones varían.",
        },
        {
          q: "¿Afecta mi crédito ver las opciones?",
          a: "No. La precalificación toma unos 2 minutos y es una consulta suave, así que no afecta tu puntaje de crédito.",
        },
      ],
    },
    cta: {
      title: "Imagina cómo podría verse tu casa.",
      body: "Agenda un estimado gratis y sin compromiso en tu hogar.",
    },
    reviews: {
      title: "Lo que dicen nuestros clientes.",
      basedOn: "Basado en {n} reseñas de Google",
      starsLabel: "Calificación de {n} de 5",
      write: "Déjenos una reseña en Google",
      seeAll: "Ver todas las reseñas en Google",
      attribution: "Reseñas de Google.",
    },
    planner: {
      title: "Planifica tu proyecto en 30 segundos.",
      body: "Tres preguntas rápidas y tu solicitud de estimado queda lista para enviar.",
      step: "Paso {n} de 3",
      questions: {
        project: "¿Qué necesitas?",
        openings: "¿Cuántas aberturas aproximadamente?",
        city: "¿Dónde está la casa?",
      },
      openings: ["1–5", "6–10", "11–20", "20+"],
      cityOther: "Otra ciudad",
      back: "Atrás",
      restart: "Empezar de nuevo",
      summary: "Tu proyecto",
      openingsLabel: "aberturas",
      cta: estimateCta,
    },
  },

  windows: {
    hero: {
      label: "Ventanas de impacto",
      title: "Claridad que no cede.",
      subtitle: "Vidrio laminado y eficiente en un marco hecho para la costa de Florida.",
    },
    localNav: { overview: "Resumen", styles: "Estilos", glass: "Vidrio", frames: "Marcos" },
    overview: {
      title: "Protección contra huracanes a través de la cual puedes ver.",
      body: "Cada ventana que instalamos es de impacto y cuenta con Aprobación de Producto de Florida. El resultado: una casa protegida todo el año, más silenciosa cada día y más luminosa que nunca detrás de paneles.",
    },
    styles: {
      title: "Un estilo para cada abertura.",
      items: [
        { name: "Single-hung", body: "Hoja superior fija y hoja inferior que abre. Clásica, limpia y económica." },
        { name: "Corredera horizontal", body: "Hojas que se deslizan de lado a lado, ideales para aberturas anchas." },
        { name: "Ventana fija", body: "Un vidrio fijo y sin interrupciones que enmarca la vista." },
        { name: "Formas a medida", body: "Arcos, inclinadas y formas geométricas para aberturas arquitectónicas." },
      ],
    },
    glass: {
      title: "Vidrio a la medida de tu luz.",
      body: "Elige el equilibrio entre claridad, privacidad y control de calor para cada espacio.",
      simulator: {
        label: "Previsualiza una opción de vidrio",
        note: "Simulación visual. El tono y la apariencia reales varían según el fabricante: te llevamos muestras reales a la consulta.",
      },
      items: [
        { name: "Transparente Low-E", body: "Máxima claridad con un recubrimiento que refleja el calor." },
        { name: "Tinte gris", body: "Reduce el reflejo y el calor con un tono frío y neutro." },
        { name: "Tinte bronce", body: "Un tono cálido que suaviza el sol intenso de la tarde." },
        { name: "Vidrio de privacidad", body: "Diseños translúcidos para baños y espacios hacia la calle." },
        { name: "Laminado aislado", body: "Una cámara de aire adicional para más eficiencia y silencio." },
      ],
    },
    frames: {
      title: "Marcos hechos para el aire salino.",
      items: [
        { name: "Aluminio", body: "Perfiles delgados y gran resistencia para aberturas grandes y un estilo moderno." },
        { name: "Vinilo", body: "Excelente aislamiento y bajo mantenimiento para eficiencia diaria." },
      ],
      note: "Los acabados disponibles varían según el fabricante. Te mostramos muestras en tu consulta.",
    },
  },

  doors: {
    hero: {
      label: "Puertas de impacto",
      title: "Abiertas al exterior.\nCerradas a la tormenta.",
      subtitle: "Puertas de impacto para aprovechar al máximo la vida en Florida.",
    },
    localNav: { overview: "Resumen", styles: "Estilos", details: "Detalles" },
    overview: {
      title: "Las aberturas más grandes merecen la protección más fuerte.",
      body: "Las puertas suelen ser las aberturas más grandes de una casa, y las más expuestas. Nuestras puertas de impacto combinan vidrio laminado, marcos reforzados y herrajes de cierre multipunto, para que la vista a tu lanai siga abierta y tu casa siga sellada.",
    },
    styles: {
      title: "Puertas para cada entrada.",
      items: [
        { name: "Puertas corredizas", body: "Paneles amplios que se deslizan suavemente y abren la sala al lanai." },
        { name: "Multi-slide y pocket", body: "Paneles que se apilan o desaparecen en la pared para una esquina totalmente abierta." },
        { name: "Puertas francesas", body: "Puertas dobles con bisagra y un perfil elegante y atemporal." },
        { name: "Puertas de entrada", body: "Una primera impresión impactante, resistente a impacto y pensada para la seguridad." },
      ],
    },
    details: {
      title: "Detalles que importan.",
      items: [
        { stat: "Multipunto", label: "Herrajes de cierre", body: "El cierre se ajusta en varios puntos del marco para un sellado más firme y seguro." },
        { stat: "Laminado", label: "Vidrio de impacto", body: "Vidrio que se mantiene unido al recibir un golpe, dejando el viento y el agua afuera." },
        { stat: "Sellado", label: "Resistencia al agua", body: "Umbrales y burletes diseñados para la lluvia empujada por el viento." },
      ],
    },
  },

  areas: {
    hero: {
      label: "Áreas de servicio",
      title: "Todo el suroeste de Florida.",
      subtitle: "Equipos locales en los condados de Lee, Collier y Charlotte.",
    },
    note: "¿No ves tu ciudad? Llámanos, es muy probable que lleguemos a tu zona.",
    checker: {
      title: "¿Llegamos a tu zona?",
      label: "Tu ciudad",
      placeholder: "ej. Naples",
      button: "Comprobar",
      yes: "Sí, damos servicio en {city}.",
      no: "{city} aún no está en nuestra lista, pero llámanos: es muy probable que lleguemos a tu zona.",
      empty: "Escribe una ciudad.",
      cta: estimateCta,
      mapLabel: "Mapa del suroeste de Florida con los condados de Lee, Collier y Charlotte, donde trabajamos",
    },
  },

  about: {
    hero: {
      label: "Nosotros",
      title: "Locales. Enfocados. Precisos.",
      subtitle: "Una sola especialidad: proteger los hogares del suroeste de Florida con ventanas y puertas de impacto.",
    },
    credentials: {
      title: "Experiencia en la que puedes confiar.",
      body: "Más de 15 años de experiencia acumulada por nuestro equipo, supervisión directa del dueño en cada proyecto, una empresa registrada y asegurada, y acceso a una amplia variedad de fabricantes para ofrecerte la solución ideal para tu hogar.",
    },
    story: {
      title: "Por qué lo hacemos.",
      // TODO: reemplazar con la historia real de la empresa.
      paragraphs: [
        "Vivir en la costa del Golfo significa prepararse para la temporada de tormentas cada año. Fundamos esta empresa para hacerlo más fácil: reemplazar el ritual de colgar paneles por una protección que simplemente siempre está ahí.",
        "Nos enfocamos en una sola cosa y la hacemos con cuidado: medir con precisión, recomendar con honestidad e instalar cada abertura según el código, con permisos e inspecciones de principio a fin.",
      ],
    },
    values: {
      title: "Cómo trabajamos.",
      items: [
        { name: "Precisión", body: "Cada abertura medida e instalada con especificaciones exactas." },
        { name: "Honestidad", body: "Cotizaciones claras y desglosadas, y recomendaciones que se ajustan a tu casa y presupuesto." },
        { name: "Respeto", body: "Obras limpias, equipos puntuales y comunicación clara en cada paso." },
      ],
    },
  },

  financing: {
    hero: {
      label: "Financiamiento",
      title: "Protege tu hogar hoy.\nPágalo mes a mes.",
      subtitle:
        "Ya no tienes que pagar todo el proyecto de una vez. Mira tus opciones de financiamiento en 2 minutos, desde tu celular, sin afectar tu crédito.",
    },
    stats: [
      { stat: "$250K", label: "proyectos desde $1,000 hasta $250,000" },
      { stat: "550", label: "puntajes de crédito desde 550" },
      { stat: "2 min", label: "para ver tus opciones" },
      { stat: "15+", label: "prestamistas, una sola solicitud" },
    ],
    options: {
      title: "Tres formas de pagar.",
      body: "Ofrecemos las tres. Según tu crédito y tu proyecto, te ayudamos a escoger la que más te conviene.",
      items: [
        { name: "Préstamo personal", body: "Cuotas mensuales fijas. No usa tu casa como garantía y no hay multa por pagar antes." },
        { name: "Tarjeta al 0% de interés", body: "Para clientes que califiquen: un periodo promocional sin intereses." },
        { name: "Préstamo sobre tu casa", body: "Para proyectos grandes, usando el valor de tu vivienda (HELOC)." },
      ],
    },
    calculator: {
      title: "Calcula tu pago mensual.",
      body: "La calculadora de Hearth muestra pagos solo como ejemplo. Tu tasa y tu pago reales dependen de tu crédito y de la aprobación del prestamista.",
      frameTitle: "Calculadora de pagos mensuales",
    },
    steps: {
      title: "Cómo funciona.",
      items: [
        { title: "Llena tus datos", body: "Toca “Ver mis opciones” y completa el formulario corto de Hearth desde tu celular." },
        { title: "Mira tus ofertas en minutos", body: "La precalificación es una consulta suave: no afecta tu puntaje de crédito." },
        { title: "Elige la tuya", body: "Escoge la oferta que te convenga y apartamos tu fecha de instalación." },
      ],
    },
    benefits: {
      title: "¿Por qué esperar?",
      items: [
        { stat: "30 días", label: "Tu precio, congelado", body: "Tu precio congelado por 30 días." },
        { stat: "Sin multa", label: "Paga antes cuando quieras", body: "No hay penalidad por pagar el préstamo antes de tiempo." },
        { stat: "1–5 días", label: "Fondos rápidos", body: "Una vez aprobado, el dinero suele estar disponible en 1 a 5 días hábiles." },
      ],
    },
    faq: {
      title: "Preguntas sobre financiamiento.",
      items: [
        {
          q: "¿Afecta mi crédito ver las opciones?",
          a: "No. La precalificación es una consulta suave, así que no afecta tu puntaje de crédito.",
        },
        {
          q: "¿Quién presta el dinero?",
          a: "Hearth te conecta con más de 15 prestamistas con una sola solicitud; el prestamista es quien aprueba. Hearth no es un prestamista y Elite W&D Installers LLC no otorga préstamos.",
        },
        {
          q: "¿Hay multa si pago antes?",
          a: "No. No hay penalidad por pagar antes de tiempo.",
        },
        {
          q: "¿Qué puntaje de crédito necesito?",
          a: "Los prestamistas de Hearth consideran puntajes de crédito desde 550. Tus opciones y tu tasa dependen de tu crédito y del prestamista.",
        },
        {
          q: "¿Qué tasas hay?",
          a: "Tasas desde 7.9% APR para clientes que califican. Tu tasa real depende de tu crédito y del prestamista.",
        },
        {
          q: "¿Qué tan rápido está el dinero?",
          a: "Una vez aprobado y aceptada una oferta, el dinero suele estar disponible en 1 a 5 días hábiles.",
        },
      ],
    },
    cta: {
      title: "¿Listo para ver tus opciones?",
      body: "Toma unos 2 minutos y no afecta tu crédito.",
    },
    legal:
      "Financiamiento sujeto a aprobación de crédito. Hearth es una empresa de tecnología, no un prestamista; conecta a los propietarios con sus prestamistas asociados. Tasas desde 7.9% APR para clientes que califican; las tasas, plazos y productos varían según el crédito y el prestamista. Elite W&D Installers LLC no otorga préstamos.",
    newTab: "(abre el sitio de Hearth en otra pestaña)",
    bannerAlt: "Elite W&D Installers ahora es socio de Hearth: tus ventanas nuevas, pagos mensuales. Ver opciones de financiamiento.",
  },

  contact: {
    hero: {
      label: "Estimado gratis",
      title: "Protejamos tu hogar.",
      subtitle: "Cuéntanos sobre tu proyecto y agendaremos una consulta gratis en tu casa.",
    },
    info: {
      title: "¿Prefieres hablar?",
      phone: "Teléfono",
      email: "Correo",
      area: "Área de servicio",
    },
    form: {
      name: "Nombre completo",
      phone: "Teléfono",
      email: "Correo electrónico",
      city: "Ciudad",
      cityPlaceholder: "Selecciona tu ciudad",
      cityOther: "Otra",
      project: "Proyecto",
      projectOptions: {
        windows: "Ventanas de impacto",
        doors: "Puertas de impacto",
        both: "Ventanas y puertas",
      },
      propertyType: "¿Qué tipo de propiedad es?",
      propertyTypeOptions: {
        singleNoHoa: "Casa unifamiliar sin asociación (HOA)",
        singleHoa: "Casa unifamiliar dentro de una comunidad con HOA",
        condo: "Condominio",
        other: "Otro",
      },
      timeline: "¿Cuándo te gustaría realizar el proyecto?",
      timelineOptions: {
        asap: "Lo antes posible",
        oneToThree: "En 1–3 meses",
        threeToSix: "En 3–6 meses",
        researching: "Solo estoy cotizando por ahora",
      },
      openings: "Número aproximado de aberturas",
      openingsPlaceholder: "ej. 12",
      message: "¿Algo más que debamos saber?",
      submit: "Solicitar mi estimado",
      sending: "Enviando…",
      success: "Gracias. Recibimos tu solicitud y te contactaremos pronto.",
      successFinancing: "Mientras te llamamos, mira tus opciones de pago:",
      financing: "¿Te interesa pagar en cuotas?",
      financingOptions: {
        yes: "Sí",
        no: "No",
        maybe: "Tal vez",
      },
      optional: "(opcional)",
      notConnected: "Las solicitudes en línea están casi listas. Por ahora, llámanos y agendamos tu estimado de inmediato:",
      error: "Algo salió mal. Inténtalo de nuevo o llámanos:",
      errors: {
        name: "Escribe tu nombre.",
        phone: "Escribe un teléfono válido.",
        email: "Escribe un correo válido.",
        city: "Selecciona tu ciudad.",
        project: "Elige un tipo de proyecto.",
        propertyType: "Elige el tipo de propiedad.",
        timeline: "Elige cuándo te gustaría realizarlo.",
      },
      smsConsent: "Sí, escríbanme a este número para agendar más rápido",
      smsDisclosure:
        "Opcional. Al marcar esta casilla, aceptas recibir mensajes de texto de Elite W&D Installers LLC sobre tu solicitud de estimado, como coordinación de la visita, recordatorios de cita y novedades del proyecto. La frecuencia varía. Pueden aplicar tarifas de mensajes y datos. Responde STOP para cancelar o HELP para ayuda.",
      privacy: "Usaremos tu información para responder a tu solicitud.",
      privacyLink: "Política de privacidad",
      termsLink: "Términos",
    },
  },

  privacy: {
    label: "Legal",
    title: "Política de privacidad",
    updated: "Última actualización: 8 de diciembre de 2026",
    intro:
      "Esta política explica qué información recopila Elite W&D Installers LLC (\"nosotros\") cuando visitas elitewdi.com o nos contactas, cómo la usamos y qué opciones tienes.",
    sections: [
      {
        title: "Información que recopilamos",
        body: [
          "Información que nos das: cuando solicitas un estimado o nos contactas, recopilamos tu nombre, teléfono, correo electrónico, ciudad, detalles del proyecto (tipo de proyecto, tipo de propiedad, plazo, número aproximado de aberturas), si te interesa pagar en cuotas y cualquier mensaje que incluyas.",
          "Información que se recopila automáticamente: cuando navegas por el sitio, nosotros y nuestros socios recopilamos las páginas que visitas, los botones que tocas (por ejemplo, el botón de llamar), el tipo de navegador y dispositivo, la dirección IP y tu ubicación aproximada, mediante cookies y tecnologías similares.",
        ],
      },
      {
        title: "Cómo usamos tu información",
        body: [
          "Para responder a tu solicitud, preparar estimados, agendar visitas y mantenerte informado sobre tu proyecto.",
          "Para entender cómo se usa el sitio y mejorarlo.",
          "Para medir los resultados de nuestra publicidad y mostrar nuestros anuncios a personas que puedan estar interesadas en nuestros servicios.",
          "Para mantener registros de la empresa y cumplir con obligaciones legales.",
        ],
      },
      {
        title: "Pixel de Meta y publicidad",
        body: [
          "Usamos el Pixel de Meta, una herramienta de Meta Platforms (Facebook e Instagram), para medir visitas y acciones en nuestro sitio, como ver una página de productos, tocar el botón de llamar o enviar el formulario de estimado.",
          "Usamos las coincidencias avanzadas automáticas de Meta. Cuando envías el formulario, tu correo y tu teléfono se convierten en un código cifrado (hash) en tu navegador antes de enviarse a Meta, que los usa para relacionar la visita con una cuenta de Meta. Esto nos ayuda a medir nuestros anuncios y a llegar a personas que probablemente estén interesadas en nuestros servicios. Meta no recibe de nosotros tu correo ni tu teléfono en forma legible.",
          "Si llegas desde uno de nuestros anuncios de Meta, guardamos en tu navegador, hasta por 90 días, el identificador del clic en el anuncio y el identificador del navegador del Pixel (un código aleatorio, no tu nombre ni tus datos de contacto). Al enviar el formulario los añadimos a tu solicitud para saber qué anuncios llevaron a una cita o a una venta y avisarle a Meta.",
          "Puedes controlar cómo Meta usa esta información para mostrarte anuncios en tus preferencias de anuncios de Meta, y puedes limitar las cookies en la configuración de tu navegador.",
        ],
        links: [
          { label: "Preferencias de anuncios de Meta", href: "https://www.facebook.com/adpreferences" },
          { label: "Exclusión de la Digital Advertising Alliance", href: "https://optout.aboutads.info" },
        ],
      },
      {
        title: "Con quién compartimos la información",
        body: [
          "No vendemos tu información personal. Solo la compartimos con proveedores que nos ayudan a operar la empresa, y únicamente en la medida necesaria para que lo hagan:",
          "GoHighLevel, nuestro sistema de gestión de clientes, que guarda las solicitudes de estimado y avisa a nuestro equipo. Netlify, que aloja este sitio web. Meta, para la medición de publicidad descrita arriba.",
          "Hearth, nuestro socio de financiamiento: si usas la calculadora de pagos o el enlace de financiamiento de nuestro sitio, la información que escribes va directamente a Hearth y a sus prestamistas asociados, y se rige por la política de privacidad de Hearth. Elite W&D Installers LLC no otorga préstamos.",
          "También podemos divulgar información si la ley lo exige o para proteger nuestros derechos, a nuestros clientes o al público.",
        ],
      },
      {
        title: "Mensajes de texto",
        body: [
          "Cómo te suscribes: en nuestro formulario de estimado puedes marcar la casilla opcional debajo del teléfono (\"Sí, escríbanme a este número para agendar más rápido\"). Solo quienes marcan esa casilla reciben mensajes de texto de Elite W&D Installers LLC. Marcarla no es necesario para pedir un estimado.",
          "Qué te escribimos: mensajes sobre tu solicitud de estimado, como coordinación de la visita, recordatorios de cita y novedades del proyecto. Guardamos tu número, tu elección de consentimiento y la fecha en que te suscribiste.",
          "Si nos das tu número de teléfono, podemos llamarte o enviarte mensajes de texto sobre tu solicitud y tu proyecto. La frecuencia de los mensajes varía. Pueden aplicar tarifas de mensajes y datos. Responde STOP en cualquier momento para dejar de recibir mensajes de texto, o HELP para obtener ayuda.",
          "No compartimos ni vendemos tu número de celular ni tu consentimiento para recibir mensajes de texto a terceros para sus propios fines de marketing. No compartiremos información móvil con terceros ni afiliados con fines de marketing o promoción. Los datos de suscripción y el consentimiento para mensajes de texto no se compartirán con ningún tercero.",
        ],
      },
      {
        title: "Cookies",
        body: [
          "Las cookies son pequeños archivos que guarda tu navegador. Las usamos, a través del Pixel de Meta, para medir visitas y publicidad. Puedes bloquearlas o borrarlas en la configuración de tu navegador; el sitio seguirá funcionando.",
        ],
      },
      {
        title: "Cuánto tiempo guardamos la información",
        body: [
          "Guardamos tu información el tiempo necesario para responderte, completar tu proyecto, mantener registros de garantía y de la empresa, o cumplir requisitos legales. Después, la eliminamos o la conservamos de forma que ya no te identifique.",
        ],
      },
      {
        title: "Seguridad",
        body: [
          "Usamos medidas razonables para proteger tu información, como conexiones cifradas (HTTPS) y acceso limitado a nuestro equipo y proveedores. Ningún método de transmisión o almacenamiento es completamente seguro, por lo que no podemos garantizar una seguridad absoluta.",
        ],
      },
      {
        title: "Tus opciones",
        body: [
          "Puedes pedirnos ver, corregir o eliminar la información personal que tenemos sobre ti, o que dejemos de contactarte, escribiéndonos o llamándonos con los datos de abajo. Responderemos en un plazo razonable.",
        ],
      },
      {
        title: "Menores de edad",
        body: [
          "Este sitio está dirigido a adultos. No recopilamos a sabiendas información de menores de 13 años.",
        ],
      },
      {
        title: "Cambios a esta política",
        body: [
          "Podemos actualizar esta política de vez en cuando. La fecha al principio indica cuándo se cambió por última vez.",
        ],
      },
    ],
    contact: {
      title: "Contáctanos",
      body: "¿Preguntas sobre esta política o sobre tu información? Contacta a Elite W&D Installers LLC:",
    },
  },

  terms: {
    label: "Legal",
    title: "Términos",
    updated: "Última actualización: 31 de octubre de 2026",
    intro:
      "Estos términos aplican cuando usas elitewdi.com, solicitas un estimado o recibes mensajes de texto de Elite W&D Installers LLC (\"nosotros\"). Al usar el sitio, los aceptas.",
    sections: [
      {
        title: "Mensajes de texto (SMS)",
        body: [
          "Programa: actualizaciones de estimados de Elite W&D Installers. Si marcas la casilla de mensajes de texto en nuestro formulario de estimado, te escribiremos sobre tu solicitud: para confirmarla, agendar tu estimado en casa y dar seguimiento a tu proyecto. No enviamos mensajes promocionales masivos.",
          "La frecuencia de los mensajes varía. Pueden aplicar tarifas de mensajes y datos. No es necesario aceptar los mensajes de texto para solicitar un estimado ni para contratar nuestros servicios.",
          "Responde STOP en cualquier momento para dejar de recibir mensajes; te lo confirmaremos y no te escribiremos más, salvo que vuelvas a suscribirte. Responde HELP para obtener ayuda, o contáctanos al teléfono o correo de abajo.",
          "Las operadoras no son responsables por mensajes demorados o no entregados.",
          "Debes tener 18 años o más para suscribirte a los mensajes de texto.",
          "Tu número de celular y tu consentimiento se manejan como se describe en nuestra Política de privacidad, y nunca se comparten con terceros para su marketing.",
        ],
      },
      {
        title: "Estimados",
        body: [
          "Los estimados son gratis y sin compromiso. El precio final se entrega por escrito después de medir tus aberturas en persona, y puede cambiar si cambia el alcance del proyecto.",
        ],
      },
      {
        title: "Contenido del sitio",
        body: [
          "Procuramos que la información de este sitio sea correcta, pero los detalles de productos, fotos y descripciones son de referencia general y no forman parte de ningún contrato. Tu propuesta escrita y tu contrato rigen tu proyecto.",
        ],
      },
      {
        title: "Cambios a estos términos",
        body: [
          "Podemos actualizar estos términos de vez en cuando. La fecha al principio indica cuándo se cambiaron por última vez.",
        ],
      },
    ],
    contact: {
      title: "Contáctanos",
      body: "¿Preguntas sobre estos términos o sobre nuestros mensajes de texto? Contacta a Elite W&D Installers LLC:",
    },
  },

  alt: {
    homeExterior: "Casa moderna del suroeste de Florida con puerta corrediza de impacto de cuatro paneles negros y ventanas single-hung de impacto junto a la piscina",
    stormInterior: "Sala tranquila vista desde adentro mientras la lluvia de huracán golpea la puerta corrediza de impacto",
    windowProduct: "Ventana single-hung de impacto con marco de aluminio negro instalada en estuco blanco",
    doorOpen: "Puerta corrediza de impacto de aluminio negro con un panel entreabierto hacia la terraza de travertino",
    glassMacro: "Corte de un marco de ventana de impacto que muestra el vidrio laminado y el perfil de aluminio",
    lockDetail: "Primer plano de las manijas y cerraduras de una puerta corrediza de impacto",
    installHands: "Instalador sellando la junta entre el marco de una ventana de impacto recién instalada y la pared",
    aerial: "Vista aérea de casas frente a canales en Cape Coral, Florida, al atardecer",
    frontElevation: "Fachada de una casa moderna con puerta de entrada de vidrio de impacto, laterales y ventanas single-hung",
    frenchDoors: "Puertas francesas de impacto de aluminio negro que abren hacia una terraza de travertino",
    multiSlide: "Puerta multi-slide de impacto con los paneles apilados, abierta hacia la piscina y el lanai",
    entryDoor: "Puerta de entrada de vidrio de impacto con laterales fijos iguales en aluminio negro",
    livingRoom: "Sala tranquila detrás de puertas corredizas y ventanas de impacto al atardecer",
    consultation: "Medición de una abertura de ventana durante una consulta gratis en casa",
    styleSingleHung: "Ventana single-hung de impacto con marco de aluminio negro en estuco blanco",
    styleHorizontalRoller: "Ventana corredera horizontal de impacto con dos hojas iguales",
    stylePicture: "Gran ventana fija de impacto que enmarca la vista",
    styleCustomShape: "Ventana de impacto a medida con arco semicircular superior",
    financingHero: "Casa moderna del suroeste de Florida al anochecer con ventanas de impacto de marco negro y la cocina iluminada",
    doorSlidingStyle: "Puerta corrediza de impacto de marco negro abierta desde la sala hacia la piscina y el lanai",
    featureImpact: "Vidrio laminado de impacto cuarteado por un golpe durante una tormenta, entero y sin romperse",
    featureUv: "Sala con piso de madera y sofá claro bañados de sol detrás de ventanas de impacto con filtro UV",
    featureStormReady: "Casa con ventanas y puertas de impacto cerradas bajo la lluvia de una tormenta, sin paneles",
    featureQuiet: "Dormitorio tranquilo de noche detrás de una ventana de impacto, con la calle afuera",
    featureLowE: "Puerta de impacto con vidrio Low-E que refleja palmas y el atardecer",
    doorMultipointLock: "Herraje de cierre multipunto en el canto de una puerta corrediza de impacto de aluminio negro",
    doorThreshold: "Umbral y burletes de una puerta corrediza de impacto con lluvia afuera y el piso de adentro seco",
    frameAluminum: "Esquina de una ventana de impacto con marco de aluminio negro en estuco blanco",
    frameVinyl: "Esquina de una ventana de impacto con marco de vinilo blanco en estuco blanco",
    financingPersonalLoan: "Mano con un celular que muestra una solicitud aprobada, en una sala con ventanas de impacto",
    financingCard: "Etiqueta con 0% colgada de la manija de una puerta corrediza de impacto nueva",
    countyCredit: "Foto de Charlotte County: Isles Yacht Club, CC BY 2.0 (color ajustado).",
    financingHeloc: "Maqueta de una casa sobre los planos con todas las ventanas y puertas marcadas",
    countyLee: "Canal con casas y muelles entre palmeras en Fort Myers Beach, condado de Lee",
    countyCollier: "El muelle de Naples al atardecer bajo un cielo de nubes naranjas",
    countyCharlotte: "Marina de Punta Gorda con palmeras y yates en el condado de Charlotte",
  },

  // Formal (usted) like the welcome email this page is opened from.
  textUs: {
    metaTitle: "Escríbale a Carlos",
    label: "Elite W&D Installers",
    title: "Escríbame para coordinar su visita",
    subtitle: "Abriendo su app de mensajes…",
    body: "Si no se abrió, toque el botón de abajo. Inclúyame la dirección de la casa y el día y la hora que le quedan mejor.",
    message: "Hola Carlos, quiero coordinar mi estimado gratis. Mi dirección es: ",
    send: "Enviar mensaje",
    call: "Llamar",
    desktop: "¿Está en una computadora? Escriba a este número desde su celular:",
  },

  notFound: {
    title: "Esta página no está aquí.",
    body: "Es posible que la página que buscas se haya movido.",
    home: "Volver al inicio",
  },
};
