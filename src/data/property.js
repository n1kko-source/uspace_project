import fachada1 from '../assets/imagenes/fachada_1.webp'
import fachada2 from '../assets/imagenes/fachada_2.webp'
import primerPiso from '../assets/imagenes/primer_piso.webp'
import banoPrimerPiso from '../assets/imagenes/bano_primer_piso.webp'
import entrada from '../assets/imagenes/entrada.webp'
import hall from '../assets/imagenes/hall.webp'
import sala from '../assets/imagenes/sala.webp'
import sala2 from '../assets/imagenes/sala_2.webp'
import comedor from '../assets/imagenes/comedor.webp'
import comedorCocina from '../assets/imagenes/comedor_cocina.webp'
import cocina from '../assets/imagenes/cocina.webp'
import patio from '../assets/imagenes/patio.webp'
import patio2 from '../assets/imagenes/patio_2.webp'
import banoPatio from '../assets/imagenes/bano_patio.webp'
import habitacionPrincipal from '../assets/imagenes/habitacion_principal.webp'
import habitacionPrincipal2 from '../assets/imagenes/habitacion_principal_2.webp'
import vestier from '../assets/imagenes/vestier_habitacion_principal.webp'
import banoPrincipal from '../assets/imagenes/bano_habitacion_principal.webp'
import banoPrincipal2 from '../assets/imagenes/bano_habitacion_principal_2.webp'
import habitacion1 from '../assets/imagenes/habitacion_1.webp'
import habitacion12 from '../assets/imagenes/habitacion_1_2.webp'
import habitacion21 from '../assets/imagenes/habitacion_2_1.webp'
import habitacion22 from '../assets/imagenes/habitacion_2_2.webp'
import habitacion3 from '../assets/imagenes/habitacion_3.webp'
import bano2 from '../assets/imagenes/bano_2.webp'
import tourVideo from '../assets/video/video.mp4'
import tourVideoMobile from '../assets/video/video-mobile.mp4'

/**
 * Datos locales del Apartamento Lombardía.
 * Imágenes: src/assets/imagenes/ · Video: src/assets/video/
 */

export const property = {
  id: 'local-property-1',
  name: 'Apartamento Lombardía',
  description:
    'Apartamento en tercer piso con 4 habitaciones, 3 baños, 2 parqueaderos, bodega y habitación en el primer piso. Amplios espacios luminosos en Conjunto Cerrado Lombardía.',
  address: 'AV Universitaria #42A-60, Conjunto Cerrado Lombardía',
  area_sqm: 162.58,
  bedrooms: 4,
  bathrooms: 3,
  price: 650_000_000,
  currency: 'COP',
  features: [
    '4 habitaciones',
    '3 baños',
    '2 parqueaderos',
    'Bodega',
    'Habitación en primer piso',
    'Tercer piso',
    '162,58 m²',
    'Conjunto cerrado',
  ],
  contact_phone: '3112952757',
  contact_email: '',
}

/** Imagen principal del hero (composición diseñada) */
export const heroImage = fachada2

export const video = {
  id: 'local-video-1',
  property_id: property.id,
  video_url: tourVideo,
  /** Versión ligera para móvil (más keyframes = scrubbing fluido) */
  video_url_mobile: tourVideoMobile,
  poster_url: heroImage,
  duration_sec: null,
  orientation: 'vertical',
}

export const markers = [
  {
    id: 'm1',
    property_id: property.id,
    label: 'Entrada',
    description: 'Acceso principal al apartamento.',
    scroll_position: 0.05,
  },
  {
    id: 'm2',
    property_id: property.id,
    label: 'Sala',
    description: 'Espacio social luminoso.',
    scroll_position: 0.28,
  },
  {
    id: 'm3',
    property_id: property.id,
    label: 'Cocina',
    description: 'Zona de cocina y comedor.',
    scroll_position: 0.52,
  },
  {
    id: 'm4',
    property_id: property.id,
    label: 'Habitaciones',
    description: 'Área privada y descanso.',
    scroll_position: 0.75,
  },
]

export const photos = [
  { id: 'p1', image_url: fachada2, caption: 'Fachada', order_index: 1 },
  { id: 'p2', image_url: fachada1, caption: 'Fachada', order_index: 2 },
  { id: 'p3', image_url: entrada, caption: 'Entrada', order_index: 3 },
  { id: 'p4', image_url: hall, caption: 'Hall', order_index: 4 },
  { id: 'p5', image_url: sala, caption: 'Sala', order_index: 5 },
  { id: 'p6', image_url: sala2, caption: 'Sala', order_index: 6 },
  { id: 'p7', image_url: comedor, caption: 'Comedor', order_index: 7 },
  { id: 'p8', image_url: comedorCocina, caption: 'Comedor y cocina', order_index: 8 },
  { id: 'p9', image_url: cocina, caption: 'Cocina', order_index: 9 },
  { id: 'p10', image_url: patio, caption: 'Zona de servicio', order_index: 10 },
  { id: 'p11', image_url: patio2, caption: 'Patio / servicio', order_index: 11 },
  { id: 'p12', image_url: banoPatio, caption: 'Baño de servicio', order_index: 12 },
  { id: 'p13', image_url: habitacionPrincipal, caption: 'Habitación principal', order_index: 13 },
  { id: 'p14', image_url: habitacionPrincipal2, caption: 'Habitación principal', order_index: 14 },
  { id: 'p15', image_url: vestier, caption: 'Vestier', order_index: 15 },
  { id: 'p16', image_url: banoPrincipal, caption: 'Baño principal', order_index: 16 },
  { id: 'p17', image_url: banoPrincipal2, caption: 'Baño principal', order_index: 17 },
  { id: 'p18', image_url: habitacion1, caption: 'Habitación 1', order_index: 18 },
  { id: 'p19', image_url: habitacion12, caption: 'Habitación 1', order_index: 19 },
  { id: 'p20', image_url: habitacion21, caption: 'Habitación 2', order_index: 20 },
  { id: 'p21', image_url: habitacion22, caption: 'Habitación 2', order_index: 21 },
  { id: 'p22', image_url: habitacion3, caption: 'Habitación 3', order_index: 22 },
  { id: 'p23', image_url: bano2, caption: 'Baño', order_index: 23 },
  {
    id: 'p24',
    image_url: primerPiso,
    caption: 'Habitación primer piso',
    order_index: 24,
    pairGroup: 'primer_piso',
  },
  {
    id: 'p25',
    image_url: banoPrimerPiso,
    caption: 'Baño primer piso',
    order_index: 25,
    pairGroup: 'primer_piso',
  },
]
