export type GastroCategoryId = 'cafe' | 'frias' | 'pasteleria' | 'salados';

export interface GastroCategory {
  id: GastroCategoryId;
  label: string;
}

export interface GastroMenuItem {
  id: string;
  name: string;
  category: GastroCategoryId;
  categoryLabel: string;
  description: string;
  priceArs: number;
  tag?: string;
  imageKey: string;
}

export const gastroCategories: readonly GastroCategory[] = [
  { id: 'cafe', label: 'Café de especialidad' },
  { id: 'frias', label: 'Bebidas frías' },
  { id: 'pasteleria', label: 'Pastelería y laminados' },
  { id: 'salados', label: 'Salados de masa madre' },
];

export const gastroMenuItems: readonly GastroMenuItem[] = [
  // Café de especialidad (4)
  {
    id: 'flat-white',
    name: 'Flat White de la casa',
    category: 'cafe',
    categoryLabel: 'Café de especialidad',
    description: 'Doble ristretto de tueste medio con microespuma sedosa. Notas a avellana tostada y cacao.',
    priceArs: 4200,
    tag: 'Clásico de barra',
    imageKey: 'flatwhite',
  },
  {
    id: 'filtrado-v60',
    name: 'Filtrado V60 origen único',
    category: 'cafe',
    categoryLabel: 'Café de especialidad',
    description: 'Extracción manual limpia y aromática, servida en jarra de vidrio para disfrutar a distintas temperaturas.',
    priceArs: 4600,
    tag: 'Lote de estación',
    imageKey: 'v60',
  },
  {
    id: 'cortado-doble',
    name: 'Cortado doble en vaso',
    category: 'cafe',
    categoryLabel: 'Café de especialidad',
    description: 'Espresso intenso equilibrado con un toque justo de leche texturizada. Opción bebida vegetal.',
    priceArs: 3900,
    imageKey: 'cortado',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte ceremonial',
    category: 'cafe',
    categoryLabel: 'Café de especialidad',
    description: 'Té verde japonés batido a mano con leche cremosa, sin azúcar agregada.',
    priceArs: 4800,
    tag: 'Sin café',
    imageKey: 'matcha',
  },
  // Bebidas frías (3)
  {
    id: 'cold-brew-naranja',
    name: 'Cold Brew macerado 18 hs',
    category: 'frias',
    categoryLabel: 'Bebidas frías',
    description: 'Infusión lenta en frío servida sobre hielo cristalino con piel fresca de naranja.',
    priceArs: 4700,
    tag: 'Refrescante',
    imageKey: 'coldbrew',
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Tonic con romero',
    category: 'frias',
    categoryLabel: 'Bebidas frías',
    description: 'Doble shot de espresso sobre agua tónica artesanal, pomelo rosado y ramita de romero.',
    priceArs: 4900,
    imageKey: 'tonicespresso',
  },
  {
    id: 'limonada-jengibre',
    name: 'Limonada de menta y jengibre',
    category: 'frias',
    categoryLabel: 'Bebidas frías',
    description: 'Exprimido del día con jengibre fresco macerado y hojas de menta recién cortadas.',
    priceArs: 3800,
    tag: 'Hecha en el día',
    imageKey: 'limonada',
  },
  // Pastelería y laminados (4)
  {
    id: 'croissant-manteca',
    name: 'Croissant de manteca 48 hs',
    category: 'pasteleria',
    categoryLabel: 'Pastelería y laminados',
    description: 'Laminado artesanal con fermentación lenta, corteza crujiente y miga aireada.',
    priceArs: 3400,
    tag: 'Horneado cada mañana',
    imageKey: 'croissant',
  },
  {
    id: 'medialunas-almibar',
    name: 'Dúo de medialunas de manteca',
    category: 'pasteleria',
    categoryLabel: 'Pastelería y laminados',
    description: 'Dos medialunas tiernas pintadas con almíbar cítrico suave de naranja y limón.',
    priceArs: 2900,
    imageKey: 'medialunas',
  },
  {
    id: 'budin-limon',
    name: 'Porción de budín de limón y amapola',
    category: 'pasteleria',
    categoryLabel: 'Pastelería y laminados',
    description: 'Miga húmeda con ralladura natural, semillas de amapola y glaseado liviano.',
    priceArs: 3600,
    imageKey: 'budin',
  },
  {
    id: 'alfajor-cacao',
    name: 'Alfajor de cacao 70% y dulce de leche',
    category: 'pasteleria',
    categoryLabel: 'Pastelería y laminados',
    description: 'Tapas tiernas de cacao amargo rellenas con abundante dulce de leche repostero.',
    priceArs: 3500,
    imageKey: 'alfajor',
  },
  // Salados de masa madre (3)
  {
    id: 'tostada-palta',
    name: 'Tostada de masa madre, palta y huevo',
    category: 'salados',
    categoryLabel: 'Salados de masa madre',
    description: 'Rebanada gruesa de pan de campo tostado, palta pisada con limón, huevo poché y sésamo tostado.',
    priceArs: 7400,
    tag: 'Favorito de brunch',
    imageKey: 'tostada',
  },
  {
    id: 'focaccia-burrata',
    name: 'Sándwich en focaccia de romero',
    category: 'salados',
    categoryLabel: 'Salados de masa madre',
    description: 'Focaccia de oliva tibio con tomates asados, burrata fresca y hojas de albahaca.',
    priceArs: 8200,
    imageKey: 'focaccia',
  },
  {
    id: 'canasta-chipa',
    name: 'Canasta de chipás recién horneados',
    category: 'salados',
    categoryLabel: 'Salados de masa madre',
    description: 'Cuatro unidades tibias con mezcla de quesos estacionados, crocantes por fuera y suaves por dentro.',
    priceArs: 4500,
    tag: 'Sin harina de trigo',
    imageKey: 'chipa',
  },
];

export const gastroContent = {
  brandName: 'Tostadero Bruma',
  tagline: 'Café de especialidad y panadería de masa madre',
  nav: [
    { label: 'Propuesta', href: '#propuesta' },
    { label: 'Carta', href: '#carta' },
    { label: 'Reservar mesa', href: '#reservas' },
    { label: 'Horarios', href: '#visitanos' },
  ],
  hero: {
    headline: 'Café tostado en lotes pequeños y pan de masa madre recién salido del horno.',
    subheadline:
      'Un espacio de barrio para desayunar sin apuro, probar extracciones de estación o llevarte café recién molido y laminados tibios a casa.',
    primaryCta: 'Explorar la carta',
    secondaryCta: 'Reservar una mesa',
    hoursPill: 'Mar a Dom · 8:00 a 20:00 hs (horario ilustrativo)',
  },
  story: {
    heading: 'Tostamos todas las semanas y horneamos cada mañana desde temprano.',
    body:
      'Trabajamos con micro-lotes de temporada y fermentaciones largas de 36 a 48 horas. Buscamos que cada taza y cada pan tengan sabor limpio, honesto y constante.',
    pillars: [
      { title: 'Tueste semanal en sala', detail: 'Granos frescos molidos al momento según tu método de preparación.' },
      { title: 'Fermentación natural', detail: 'Masa madre activa y manteca de calidad en todos nuestros laminados.' },
      { title: 'Para mesa o para llevar', detail: 'Podés sentarte en el salón o encargar cajas y bolsas de café por mensaje.' },
    ],
  },
  hoursAndLocation: {
    heading: 'Horarios y ubicación ilustrativa',
    schedule: [
      { days: 'Martes a viernes', hours: '8:00 a 20:00 hs' },
      { days: 'Sábados y domingos', hours: '9:00 a 20:30 hs' },
      { days: 'Lunes', hours: 'Cerrado por tueste' },
    ],
    locationNote:
      'Esquina de barrio con vereda arbolada · Dirección exacta omitida por tratarse de una web de demostración creada por Bycode Studio.',
  },
};
