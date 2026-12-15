// Fuente única de datos de negocio (NAP, horario, zonas). Todo lo que se
// repite en la web, en el JSON-LD y en llms.txt sale de aquí.

export const site = {
  name: 'Sanes Ingeniería',
  url: 'https://sanesingenieria.com',
  tagline: 'Ingeniería energética y eléctrica en Murcia',
  description:
    'Ingeniería energética y eléctrica en Murcia: fotovoltaica, eficiencia y certificado energético, recarga, boletín y proyectos. Ingenieros colegiados.',
  phone: '621 319 662',
  phoneE164: '+34621319662',
  email: 'jsanes.ing@gmail.com',
  whatsapp: 'https://wa.me/34621319662',
  hours: 'Lunes a viernes, 9:00 – 19:00',
  city: 'Murcia',
  region: 'Región de Murcia',
  country: 'ES',
  coords: '37.99° N · 1.13° O',
  brandColor: '#012D5C',
} as const;

export const waLink = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const areas = [
  'Murcia',
  'Cartagena',
  'La Unión',
  'Lorca',
  'Molina de Segura',
  'Alcantarilla',
  'La Manga del Mar Menor',
  'Torre-Pacheco',
  'San Javier',
  'Los Alcázares',
  'Mazarrón',
  'Águilas',
  'Totana',
  'Cieza',
  'Mula',
  'Yecla',
  'Jumilla',
] as const;

export const nav = [
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Cómo trabajamos', href: '/#proceso' },
  { label: 'Zona', href: '/#zona' },
  { label: 'Preguntas', href: '/#faq' },
  { label: 'Contacto', href: '/#contacto' },
] as const;

// Compromisos que la empresa ya publica. No añadir cifras que no existan.
export const facts = [
  { value: '< 24 h', label: 'Presupuesto gratuito y sin compromiso' },
  { value: '24–48 h', label: 'Certificado energético tras la visita' },
  { value: 'En el día', label: 'Boletín eléctrico tras la inspección' },
  { value: 'Colegiados', label: 'Cada documento lo firma un ingeniero' },
] as const;

export const process = [
  {
    n: '01',
    title: 'Nos cuentas qué necesitas',
    text: 'Por WhatsApp, teléfono, email o formulario. En menos de 24 horas tienes un presupuesto personalizado, cerrado y sin compromiso.',
    symbol: 'source',
  },
  {
    n: '02',
    title: 'Visita técnica',
    text: 'Un ingeniero colegiado acude a tu inmueble o instalación para medir y evaluar lo necesario. Nos adaptamos a tu horario.',
    symbol: 'meter',
  },
  {
    n: '03',
    title: 'Cálculo y ejecución',
    text: 'Elaboramos el certificado, el proyecto, la memoria o la dirección de la instalación, con la firma de un ingeniero colegiado.',
    symbol: 'breaker',
  },
  {
    n: '04',
    title: 'Entrega y tramitación',
    text: 'Te entregamos la documentación y nos ocupamos del registro y la tramitación ante los organismos correspondientes.',
    symbol: 'ground',
  },
] as const;

export const faqs = [
  {
    q: '¿Qué es un certificado energético (CEE) y cuándo lo necesito?',
    a: 'El Certificado de Eficiencia Energética (CEE) es un documento oficial que califica la eficiencia energética de un inmueble en una escala de la A (más eficiente) a la G (menos eficiente). Es obligatorio para vender o alquilar viviendas, locales y oficinas, y tiene una validez de 10 años.',
  },
  {
    q: '¿Qué es el boletín eléctrico (CIE) y para qué sirve?',
    a: 'El boletín eléctrico, oficialmente Certificado de Instalación Eléctrica (CIE), acredita que tu instalación cumple el Reglamento Electrotécnico para Baja Tensión. Lo necesitas para dar de alta el suministro, cambiar la potencia o la titularidad, o tras la inspección periódica obligatoria.',
  },
  {
    q: '¿Cuánto se tarda en obtener un certificado?',
    a: 'El certificado energético (CEE) lo entregamos normalmente en 24–48 horas tras la visita técnica. El boletín eléctrico (CIE) puede emitirse el mismo día de la inspección. En proyectos más complejos el plazo depende del trabajo, y siempre te lo decimos antes de empezar.',
  },
  {
    q: '¿Trabajáis para empresas y para particulares?',
    a: 'Sí. Desde un certificado energético para tu vivienda hasta el proyecto eléctrico completo de una nave industrial. Adaptamos la solución a cada caso.',
  },
  {
    q: '¿El presupuesto es realmente gratuito?',
    a: 'Sí, gratuito y sin compromiso. Cuéntanos qué necesitas y te preparamos una propuesta personalizada con el precio cerrado, sin sorpresas ni costes ocultos.',
  },
  {
    q: '¿Qué zonas cubrís?',
    a: 'Trabajamos en toda la Región de Murcia: Murcia capital, Cartagena, La Unión, Lorca, Molina de Segura, Alcantarilla, La Manga, el Mar Menor y el resto de municipios. Para proyectos de mayor envergadura nos desplazamos a otras localidades.',
  },
  {
    q: '¿Qué incluye una instalación de placas solares fotovoltaicas?',
    a: 'Estudio de viabilidad, diseño del sistema, tramitación de permisos y subvenciones, instalación completa, legalización ante Industria y puesta en marcha. También te asesoramos sobre la financiación y el retorno de la inversión.',
  },
  {
    q: '¿Instaláis puntos de recarga en comunidades de propietarios?',
    a: 'Sí. Hacemos puntos de recarga para vehículo eléctrico individuales y compartidos en garajes comunitarios, cumpliendo la normativa vigente (ITC-BT-52). También en viviendas unifamiliares y empresas.',
  },
] as const;
