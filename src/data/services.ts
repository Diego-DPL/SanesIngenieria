// Catálogo de servicios. Cada grupo es un «circuito» del cuadro general (C1…C4)
// y cada servicio con `slug` tiene página propia en /servicios/<slug>/.

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  circuit: string;
  name: string;
  short: string;
  /** <title> y H1 orientados a búsqueda local */
  seoTitle: string;
  h1: string;
  description: string;
  lead: string;
  what: string[];
  when: string[];
  includes: string[];
  norm: { label: string; text: string };
  plazo: string;
  faqs: Faq[];
}

export interface Group {
  id: string;
  title: string;
  tension: string;
  blurb: string;
  items: { label: string; slug: string }[];
}

export const groups: Group[] = [
  {
    id: 'C1',
    title: 'Energía, renovables e ingeniería eléctrica',
    tension: 'Autoconsumo, eficiencia y baja tensión',
    blurb: 'Autoconsumo fotovoltaico, recarga de vehículo eléctrico, eficiencia y certificación energética, y proyectos y certificados de instalaciones eléctricas.',
    items: [
      { label: 'Instalaciones fotovoltaicas', slug: 'instalaciones-fotovoltaicas-murcia' },
      { label: 'Puntos de carga de vehículos eléctricos', slug: 'punto-recarga-vehiculo-electrico-murcia' },
      { label: 'Auditoría de eficiencia energética', slug: 'auditoria-energetica-murcia' },
      { label: 'Certificado de eficiencia energética (CEE)', slug: 'certificado-energetico-murcia' },
      { label: 'Proyectos eléctricos', slug: 'proyectos-electricos-murcia' },
      { label: 'Boletín eléctrico (CIE)', slug: 'boletin-electrico-murcia' },
    ],
  },
  {
    id: 'C2',
    title: 'Ingeniería para industrias y edificios',
    tension: 'Proyecto y actividad',
    blurb: 'Proyectos técnicos para la construcción, la apertura y la legalización de naves, locales y edificios.',
    items: [
      { label: 'Proyectos de instalaciones', slug: 'ingenieria-industrial-murcia' },
      { label: 'Proyectos de naves industriales', slug: 'ingenieria-industrial-murcia' },
      { label: 'Proyectos de ingeniería civil', slug: 'ingenieria-industrial-murcia' },
    ],
  },
  {
    id: 'C3',
    title: 'Topografía y gestión de suelos',
    tension: 'Medición en campo',
    blurb: 'Medimos el terreno con precisión para que sepas exactamente qué tienes, dónde acaba y qué se puede hacer en él.',
    items: [
      { label: 'Estudios del terreno', slug: 'topografia-murcia' },
      { label: 'Medición de parcelas', slug: 'topografia-murcia' },
      { label: 'Deslindes', slug: 'topografia-murcia' },
      { label: 'Levantamiento topográfico', slug: 'topografia-murcia' },
    ],
  },
  {
    id: 'C4',
    title: 'Consultoría y legalización',
    tension: 'Trámite y registro',
    blurb: 'Documentación técnica, registros y gestiones ante Industria y otros organismos.',
    items: [
      { label: 'Servicios técnicos', slug: 'legalizacion-instalaciones-murcia' },
      { label: 'Gestiones ante Industria', slug: 'legalizacion-instalaciones-murcia' },
    ],
  },
];

export const services: Service[] = [
  {
    slug: 'certificado-energetico-murcia',
    circuit: 'C1',
    name: 'Certificado energético (CEE)',
    short: 'Obligatorio para vender o alquilar. Entrega en 24–48 h.',
    seoTitle: 'Certificado energético en Murcia (CEE) en 24–48 h',
    h1: 'Certificado energético en Murcia',
    description:
      'Certificado de eficiencia energética (CEE) en Murcia, Cartagena y toda la Región. Visita técnica, etiqueta A–G y registro incluidos. Entrega en 24–48 h. Presupuesto gratuito.',
    lead: 'El documento que necesitas para vender o alquilar tu vivienda, local u oficina. Lo visitamos, lo calculamos, lo registramos y te entregamos la etiqueta en 24–48 horas.',
    what: [
      'El Certificado de Eficiencia Energética (CEE) es un documento oficial que califica cuánta energía consume un inmueble y cuánto CO₂ emite, en una escala de la A (más eficiente) a la G (menos eficiente).',
      'Lo elabora un técnico competente tras visitar el inmueble, se inscribe en el registro de la comunidad autónoma y tiene una validez de 10 años.',
    ],
    when: [
      'Vas a vender una vivienda, un local o una oficina',
      'Vas a alquilar un inmueble a un nuevo inquilino',
      'Quieres anunciar el inmueble: la etiqueta debe aparecer en la publicidad',
      'Tu certificado anterior ha caducado',
      'Vas a solicitar ayudas a la rehabilitación energética',
    ],
    includes: [
      'Visita técnica al inmueble y toma de datos',
      'Cálculo de la calificación con programa reconocido',
      'Etiqueta energética de la A a la G',
      'Recomendaciones de mejora de la eficiencia',
      'Registro en el organismo competente',
    ],
    norm: {
      label: 'Real Decreto 390/2021',
      text: 'Regula el procedimiento básico para la certificación de la eficiencia energética de los edificios en España.',
    },
    plazo: '24–48 h tras la visita',
    faqs: [
      {
        q: '¿Quién tiene que encargar el certificado energético?',
        a: 'El propietario del inmueble. Es quien debe ponerlo a disposición del comprador o del inquilino y mostrar la etiqueta en los anuncios.',
      },
      {
        q: '¿Hace falta que un técnico visite la vivienda?',
        a: 'Sí. La normativa exige que el técnico competente realice al menos una visita al inmueble para tomar datos reales. Un certificado sin visita no es válido.',
      },
      {
        q: '¿Cuánto dura un certificado energético?',
        a: 'Tiene una validez de 10 años. Pasado ese plazo, o si reformas el inmueble de forma que cambie su calificación, hay que renovarlo.',
      },
      {
        q: '¿Qué pasa si mi vivienda saca una letra baja?',
        a: 'Nada: puedes vender o alquilar con cualquier letra. El certificado es informativo e incluye recomendaciones para mejorarla si te interesa.',
      },
    ],
  },
  {
    slug: 'boletin-electrico-murcia',
    circuit: 'C1',
    name: 'Boletín eléctrico (CIE)',
    short: 'Para alta de luz, cambio de potencia o titular. Emisión en el día.',
    seoTitle: 'Boletín eléctrico en Murcia (CIE) en el día',
    h1: 'Boletín eléctrico en Murcia',
    description:
      'Boletín eléctrico o Certificado de Instalación Eléctrica (CIE) en Murcia y toda la Región. Para alta de luz, aumento de potencia o cambio de titular. Emisión en el día. Presupuesto gratuito.',
    lead: 'El certificado que te pide la compañía para dar de alta la luz o cambiar la potencia. Revisamos tu instalación, lo emitimos y lo tramitamos ante Industria, a menudo el mismo día.',
    what: [
      'El boletín eléctrico, oficialmente Certificado de Instalación Eléctrica (CIE), acredita que la instalación de una vivienda, local o nave cumple el Reglamento Electrotécnico para Baja Tensión y es segura.',
      'Sin él, la distribuidora no conecta un suministro nuevo ni amplía la potencia por encima de lo que la instalación tiene reconocido.',
    ],
    when: [
      'Das de alta la luz en una vivienda o local nuevo',
      'Vuelves a dar de alta un suministro que llevaba tiempo dado de baja',
      'Necesitas más potencia de la que admite tu instalación',
      'Cambias el titular de un suministro en una instalación antigua',
      'Has reformado o ampliado la instalación eléctrica',
      'Te lo exigen tras una inspección periódica',
    ],
    includes: [
      'Inspección completa de la instalación eléctrica',
      'Verificaciones y medidas reglamentarias',
      'Emisión del certificado de instalación (CIE)',
      'Tramitación y registro ante Industria',
      'Asesoramiento si hay que corregir algo antes',
    ],
    norm: {
      label: 'REBT · Real Decreto 842/2002',
      text: 'Reglamento Electrotécnico para Baja Tensión y sus instrucciones técnicas complementarias (ITC-BT).',
    },
    plazo: 'El mismo día de la inspección',
    faqs: [
      {
        q: '¿Boletín eléctrico y CIE son lo mismo?',
        a: 'Sí. «Boletín» es el nombre popular; el nombre oficial es Certificado de Instalación Eléctrica (CIE).',
      },
      {
        q: '¿Cuándo me va a pedir la compañía un boletín nuevo?',
        a: 'En altas nuevas, cuando pides más potencia de la que tiene reconocida la instalación y, en instalaciones antiguas, en algunos cambios de titular o al reactivar un suministro dado de baja.',
      },
      {
        q: '¿Y si mi instalación no cumple la normativa?',
        a: 'Te decimos exactamente qué hay que adecuar antes de emitir el certificado. No firmamos una instalación que no sea segura.',
      },
      {
        q: '¿Cuánto tardáis?',
        a: 'Si la instalación está en condiciones, el boletín puede emitirse el mismo día de la inspección.',
      },
    ],
  },
  {
    slug: 'proyectos-electricos-murcia',
    circuit: 'C1',
    name: 'Proyectos eléctricos',
    short: 'Baja y media tensión para industria, comercio y edificios.',
    seoTitle: 'Proyectos eléctricos en Murcia',
    h1: 'Proyectos eléctricos en Murcia',
    description:
      'Proyectos eléctricos de baja y media tensión en Murcia: industrias, locales, garajes y edificios. Cálculo, esquemas unifilares, dirección técnica y legalización ante Industria. Ingenieros colegiados.',
    lead: 'Calculamos, dibujamos y firmamos la instalación eléctrica de tu industria, local o edificio. Y la acompañamos hasta que queda legalizada y en servicio.',
    what: [
      'Un proyecto eléctrico es el documento técnico que define una instalación antes de ejecutarla: previsión de cargas, secciones de conductores, protecciones, puesta a tierra y esquemas unifilares.',
      'El Reglamento de Baja Tensión establece qué instalaciones lo necesitan firmado por un técnico titulado competente: industrias, locales de pública concurrencia, garajes y otras a partir de ciertos límites de potencia o uso.',
    ],
    when: [
      'Abres o amplías una industria, un taller o una nave',
      'Tu local es de pública concurrencia (hostelería, comercio, oficinas con público)',
      'Proyectas un garaje, un edificio de viviendas o un alumbrado exterior',
      'Necesitas un centro de transformación o una acometida en media tensión',
      'Industria te pide proyecto para legalizar una instalación existente',
    ],
    includes: [
      'Previsión de cargas y cálculos eléctricos justificados',
      'Esquemas unifilares y planos de la instalación',
      'Memoria, pliego de condiciones y presupuesto',
      'Dirección técnica y certificado final',
      'Legalización y gestiones ante Industria',
    ],
    norm: {
      label: 'REBT · ITC-BT-04',
      text: 'Documentación y puesta en servicio de las instalaciones: define cuáles requieren proyecto y cuáles memoria técnica de diseño.',
    },
    plazo: 'Según alcance; plazo cerrado en el presupuesto',
    faqs: [
      {
        q: '¿Mi instalación necesita proyecto o basta con una memoria técnica?',
        a: 'Depende del tipo de instalación, su uso y su potencia, según la ITC-BT-04 del Reglamento de Baja Tensión. Cuéntanos tu caso y te lo decimos antes de presupuestar.',
      },
      {
        q: '¿Trabajáis también en media tensión?',
        a: 'Sí, hacemos proyectos eléctricos tanto de baja como de media tensión.',
      },
      {
        q: '¿Os encargáis de la legalización?',
        a: 'Sí. Además del proyecto, llevamos la dirección técnica y las gestiones ante Industria hasta la puesta en servicio.',
      },
    ],
  },
  {
    slug: 'instalaciones-fotovoltaicas-murcia',
    circuit: 'C1',
    name: 'Instalaciones fotovoltaicas',
    short: 'Autoconsumo solar para viviendas y empresas, llave en mano.',
    seoTitle: 'Instalaciones fotovoltaicas en Murcia',
    h1: 'Instalaciones fotovoltaicas en Murcia',
    description:
      'Placas solares y autoconsumo fotovoltaico en Murcia para viviendas y empresas: estudio de viabilidad, diseño, permisos, subvenciones, instalación y legalización. Presupuesto gratuito en 24 h.',
    lead: 'Murcia es una de las regiones con más horas de sol de Europa. Diseñamos tu instalación de autoconsumo para que cada panel esté justificado con números, y la dejamos legalizada y produciendo.',
    what: [
      'Una instalación fotovoltaica de autoconsumo convierte la radiación solar en electricidad que consumes al momento en tu vivienda o tu empresa. Lo que no usas puedes verterlo a la red y compensarlo en la factura.',
      'Que funcione bien depende del diseño: orientación, sombras, tu curva de consumo y un dimensionado honesto. Ahí es donde entra la ingeniería.',
    ],
    when: [
      'Quieres bajar la factura eléctrica de tu vivienda',
      'Tu empresa consume sobre todo en horas de sol',
      'Tienes cubierta libre en una nave o un edificio',
      'Vas a instalar un punto de recarga y quieres cargar con sol',
      'Quieres una instalación ya existente bien legalizada',
    ],
    includes: [
      'Estudio de viabilidad y análisis de tu consumo',
      'Diseño y dimensionado del sistema',
      'Tramitación de permisos y subvenciones',
      'Instalación completa',
      'Legalización ante Industria y puesta en marcha',
      'Asesoramiento sobre financiación y retorno',
    ],
    norm: {
      label: 'Real Decreto 244/2019',
      text: 'Regula las condiciones administrativas, técnicas y económicas del autoconsumo de energía eléctrica.',
    },
    plazo: 'Según alcance; plazo cerrado en el presupuesto',
    faqs: [
      {
        q: '¿Qué pasa con la energía que produzco y no consumo?',
        a: 'En autoconsumo con excedentes puedes verterla a la red. En la modalidad de compensación simplificada, tu comercializadora te la descuenta en la factura.',
      },
      {
        q: '¿Os encargáis de los permisos y de las subvenciones?',
        a: 'Sí. Tramitamos los permisos, la legalización ante Industria y las ayudas disponibles en cada momento.',
      },
      {
        q: '¿Cómo sé cuántas placas necesito?',
        a: 'Lo calculamos a partir de tu consumo real, tu cubierta y tus horarios. El estudio de viabilidad es el primer paso y forma parte del servicio.',
      },
    ],
  },
  {
    slug: 'punto-recarga-vehiculo-electrico-murcia',
    circuit: 'C1',
    name: 'Puntos de recarga de vehículo eléctrico',
    short: 'En garajes privados, comunidades y empresas. Según ITC-BT-52.',
    seoTitle: 'Punto de recarga de coche eléctrico en Murcia',
    h1: 'Puntos de recarga de vehículo eléctrico en Murcia',
    description:
      'Instalación y legalización de puntos de recarga para vehículo eléctrico en Murcia: viviendas, garajes comunitarios y empresas. Cumpliendo ITC-BT-52. Presupuesto gratuito en 24 h.',
    lead: 'Carga en casa o en tu empresa con una instalación segura y legalizada. Estudiamos tu garaje, elegimos el esquema de conexión correcto y lo dejamos funcionando.',
    what: [
      'Un punto de recarga es un circuito dedicado y protegido para cargar un vehículo eléctrico. Su instalación está regulada por una instrucción técnica específica, la ITC-BT-52.',
      'La clave es el esquema de conexión: no es lo mismo una vivienda unifamiliar que una plaza en un garaje comunitario o una flota de empresa.',
    ],
    when: [
      'Tienes o vas a comprar un coche eléctrico o híbrido enchufable',
      'Tu plaza está en un garaje comunitario',
      'Tu comunidad quiere una solución compartida',
      'Tu empresa quiere cargar su flota o dar servicio a clientes',
    ],
    includes: [
      'Estudio de la instalación existente y de la potencia disponible',
      'Elección del esquema de conexión según ITC-BT-52',
      'Instalación del punto de recarga y sus protecciones',
      'Documentación técnica y legalización',
      'Soluciones individuales y compartidas',
    ],
    norm: {
      label: 'REBT · ITC-BT-52',
      text: 'Instalaciones con fines especiales: infraestructura para la recarga de vehículos eléctricos.',
    },
    plazo: 'Según alcance; plazo cerrado en el presupuesto',
    faqs: [
      {
        q: '¿Necesito permiso de la comunidad para instalarlo en mi plaza?',
        a: 'Para un punto de uso privado en tu plaza individual, la Ley de Propiedad Horizontal solo exige comunicarlo previamente a la comunidad. El coste lo asume quien lo instala.',
      },
      {
        q: '¿Tengo que subir la potencia contratada?',
        a: 'No siempre. Depende de la potencia que tengas, del cargador y de cuándo cargues. Lo estudiamos antes de proponerte nada.',
      },
      {
        q: '¿Hacéis instalaciones para comunidades y empresas?',
        a: 'Sí: puntos individuales, soluciones compartidas en comunidades de propietarios, viviendas unifamiliares y empresas.',
      },
    ],
  },
  {
    slug: 'auditoria-energetica-murcia',
    circuit: 'C1',
    name: 'Auditoría de eficiencia energética',
    short: 'Análisis del consumo de tu empresa y plan de medidas de ahorro.',
    seoTitle: 'Auditoría energética en Murcia',
    h1: 'Auditoría energética en Murcia',
    description:
      'Auditorías de eficiencia energética en Murcia para empresas, industrias y edificios. Medimos dónde consumes y proponemos medidas de ahorro con números. Ingenieros colegiados.',
    lead: 'Medimos dónde, cuándo y cuánta energía consume tu empresa, y te entregamos un plan de medidas ordenado por ahorro e inversión.',
    what: [
      'Una auditoría energética es un estudio sistemático del consumo de una instalación: analiza facturas, equipos y hábitos de uso, y propone mejoras cuantificadas.',
      'Es obligatoria cada cuatro años para las grandes empresas y muy recomendable para cualquier negocio con una factura energética relevante.',
    ],
    when: [
      'Tu empresa está obligada a auditarse periódicamente',
      'La factura de luz o gas pesa demasiado en tus costes',
      'Vas a invertir en fotovoltaica, climatización o iluminación y quieres acertar',
      'Quieres optar a ayudas a la eficiencia energética',
    ],
    includes: [
      'Análisis de facturas y contratos de suministro',
      'Inventario y medición de equipos e instalaciones',
      'Identificación de los consumos principales',
      'Propuesta de medidas con ahorro e inversión estimados',
      'Informe técnico firmado',
    ],
    norm: {
      label: 'Real Decreto 56/2016',
      text: 'Auditorías energéticas, acreditación de proveedores de servicios y auditores energéticos.',
    },
    plazo: 'Según alcance; plazo cerrado en el presupuesto',
    faqs: [
      {
        q: '¿Qué empresas están obligadas a hacer una auditoría energética?',
        a: 'Las grandes empresas: a grandes rasgos, las de 250 o más trabajadores, o las que superan a la vez 50 millones de euros de volumen de negocio y 43 millones de balance. Deben auditarse cada cuatro años.',
      },
      {
        q: 'Soy una pyme, ¿me interesa?',
        a: 'Si la energía es un coste relevante en tu negocio, sí. La auditoría te dice qué medidas compensan y cuáles no antes de gastar.',
      },
    ],
  },
  {
    slug: 'ingenieria-industrial-murcia',
    circuit: 'C2',
    name: 'Naves industriales, instalaciones e ingeniería civil',
    short: 'Proyectos para construir, abrir y legalizar tu actividad.',
    seoTitle: 'Naves industriales e instalaciones en Murcia',
    h1: 'Ingeniería industrial en Murcia',
    description:
      'Proyectos de naves industriales, instalaciones, licencias de actividad e ingeniería civil en Murcia. Ingenieros colegiados: proyecto, dirección técnica y legalización. Presupuesto gratuito.',
    lead: 'El proyecto técnico que tu nave, tu local o tu obra necesita para construirse, abrir y funcionar en regla. Un único equipo técnico de principio a fin.',
    what: [
      'Antes de levantar una nave o abrir un negocio hace falta un proyecto firmado que justifique que el edificio y sus instalaciones cumplen la normativa: estructura, electricidad, protección contra incendios, ventilación, climatización.',
      'Lo redactamos, lo defendemos ante el ayuntamiento e Industria y dirigimos su ejecución.',
    ],
    when: [
      'Vas a construir, ampliar o adecuar una nave industrial',
      'Necesitas licencia de apertura o de actividad para tu negocio',
      'Tu edificio necesita proyecto de instalaciones',
      'Tienes una obra de ingeniería civil que proyectar',
    ],
    includes: [
      'Proyectos de naves industriales',
      'Proyectos de instalaciones para industria y edificios',
      'Proyectos y licencias de apertura y actividad',
      'Proyectos de ingeniería civil',
      'Dirección técnica y certificados finales',
    ],
    norm: {
      label: 'Proyecto firmado y visado',
      text: 'Documentación técnica redactada por ingenieros colegiados, conforme a la normativa urbanística, industrial y de seguridad aplicable.',
    },
    plazo: 'Según alcance; plazo cerrado en el presupuesto',
    faqs: [
      {
        q: '¿Tramitáis la licencia de apertura de mi negocio?',
        a: 'Sí. Redactamos el proyecto de actividad y te acompañamos en la tramitación de la licencia de apertura.',
      },
      {
        q: '¿Hacéis el proyecto completo de una nave?',
        a: 'Sí: el proyecto de la nave y el de sus instalaciones, con dirección técnica y legalización.',
      },
    ],
  },
  {
    slug: 'topografia-murcia',
    circuit: 'C3',
    name: 'Topografía y gestión de suelos',
    short: 'Levantamientos, medición de parcelas, deslindes y estudios.',
    seoTitle: 'Topografía en Murcia: levantamientos y deslindes',
    h1: 'Topografía en Murcia',
    description:
      'Topógrafos en Murcia: levantamientos topográficos, medición de parcelas, deslindes y estudios del terreno en toda la Región. Planos y coordenadas georreferenciadas. Presupuesto gratuito.',
    lead: 'Medimos tu terreno con precisión y te lo entregamos en un plano que se entiende: superficie real, linderos, cotas y coordenadas.',
    what: [
      'La topografía describe un terreno con exactitud: su forma, su superficie, sus desniveles y sus límites. Es la base de cualquier proyecto, compraventa o regularización de una finca.',
      'Trabajamos en campo y entregamos planos y coordenadas georreferenciadas, la base que piden Catastro y el Registro de la Propiedad para coordinar una finca.',
    ],
    when: [
      'Vas a comprar, vender o segregar una parcela',
      'La superficie del Catastro no coincide con la realidad',
      'Tienes dudas o un conflicto de lindes con un vecino',
      'Vas a proyectar una obra y necesitas el terreno medido',
    ],
    includes: [
      'Levantamiento topográfico',
      'Medición de parcelas',
      'Deslindes',
      'Estudios del terreno',
      'Planos y coordenadas georreferenciadas',
    ],
    norm: {
      label: 'Medición georreferenciada',
      text: 'Planos con coordenadas oficiales, aptos como base técnica para proyectos y para la coordinación entre Catastro y Registro.',
    },
    plazo: 'Según alcance; plazo cerrado en el presupuesto',
    faqs: [
      {
        q: '¿Qué es un deslinde?',
        a: 'Es la operación de fijar sobre el terreno los límites exactos entre dos fincas. Se apoya en una medición topográfica y en la documentación de cada propiedad.',
      },
      {
        q: '¿En qué se diferencia un levantamiento de una medición de parcela?',
        a: 'La medición te da la superficie y el perímetro; el levantamiento añade el relieve y todos los elementos del terreno, que es lo que necesita un proyecto.',
      },
    ],
  },
  {
    slug: 'legalizacion-instalaciones-murcia',
    circuit: 'C4',
    name: 'Consultoría técnica y legalización',
    short: 'Servicios técnicos y gestiones ante Industria.',
    seoTitle: 'Legalización de instalaciones en Murcia',
    h1: 'Legalización de instalaciones en Murcia',
    description:
      'Consultoría técnica y legalización de instalaciones en Murcia: documentación, registros y gestiones ante Industria. Ingenieros colegiados. Presupuesto gratuito en 24 h.',
    lead: 'Si tu instalación funciona pero no tiene papeles, o Industria te ha pedido algo que no entiendes, nos encargamos de la documentación y de la tramitación.',
    what: [
      'Toda instalación sujeta a reglamento —eléctrica, industrial, de un local— debe estar documentada y registrada. Cuando falta ese registro, o cuando cambia algo, hay que legalizarla.',
      'Preparamos la documentación técnica que corresponda y hacemos las gestiones ante la Administración en tu nombre.',
    ],
    when: [
      'Tienes una instalación en uso sin documentación',
      'Has recibido un requerimiento de Industria',
      'Vas a comprar o alquilar un local o nave y quieres saber cómo está',
      'Necesitas un informe o un certificado técnico',
    ],
    includes: [
      'Revisión del estado técnico y documental',
      'Redacción de la documentación necesaria',
      'Gestiones y registro ante Industria',
      'Servicios técnicos y asesoramiento',
    ],
    norm: {
      label: 'Registro ante Industria',
      text: 'Tramitación ante el órgano competente en materia de industria de la Región de Murcia.',
    },
    plazo: 'Según alcance; plazo cerrado en el presupuesto',
    faqs: [
      {
        q: '¿Podéis legalizar una instalación que ya está hecha?',
        a: 'En la mayoría de los casos sí. Revisamos qué hay, qué falta para cumplir y preparamos la documentación para registrarla.',
      },
      {
        q: '¿Os ocupáis vosotros del papeleo?',
        a: 'Sí, hacemos las gestiones ante Industria por ti y te entregamos la documentación registrada.',
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
export const groupById = (id: string) => groups.find((g) => g.id === id)!;
