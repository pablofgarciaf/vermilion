/**
 * Promociones por festivos. Fuente única: banner, etiquetas de tarjetas/fichas
 * y el cálculo real del precio en la reserva y el checkout leen de aquí.
 *
 * Reglas comerciales:
 *  - Descuento real sobre el precio publicado de la web. Nunca se sube un
 *    precio para tacharlo (FTC 16 CFR 233, Directiva Ómnibus UE, CMA Reino Unido).
 *  - Black Friday 2026 aplica el 15 % aprobado; cualquier campaña futura
 *    requiere activación explícita y verificación de inventario.
 *  - Sin valor añadido: el traslado privado de aeropuerto que aprobó el dueño ya
 *    viene incluido en los itinerarios, así que anunciarlo como extra gratis
 *    sería engañoso. `valueAdds` queda vacío hasta que se apruebe otro extra real.
 *  - No se acumula: gana el mayor entre descuento de grupo y promo; con código
 *    de embajador (10 %) la promo no se aplica.
 *  - Solo viajes a Galápagos y combinados Ecuador + Galápagos (ajuste del dueño
 *    del 20-oct). Ecuador continental y excursiones de un día quedan fuera.
 *
 * Las fechas llevan zona horaria de Ecuador (-05:00). `endsAt` es exclusivo:
 * la promo deja de existir sola en ese instante, sin redesplegar.
 */
export type PromotionValueAdd = 'privateTransfer';

export interface Promotion {
  /** Identificador en minúsculas; viaja al checkout como ?promo=. */
  id: string;
  /** Clave dentro de messages/*.json → promotions.items.<messageKey>. */
  messageKey: string;
  startsAt: string;
  endsAt: string;
  /** 0.05 = 5 %. */
  discountRate: number;
  valueAdds: PromotionValueAdd[];
  /** Último día visible para el cliente (fecha local de Ecuador). */
  lastDay: string;
  /** Icono decorativo del banner. */
  emoji: string;
  /** 'led': en la marquesina parpadea en color tomate para llamar la atención. */
  marqueeStyle?: 'led';
  /** Solo las campañas aprobadas y activadas pueden mostrarse o aplicarse. */
  enabled: boolean;
}

export interface PromotionCalendarEntry {
  id: string;
  label: string;
  markets: string[];
  season: string;
  /** Ventana propuesta: revisar inventario, margen y condiciones antes de activarla. */
  proposedWindow: string;
  recommendedDiscountRate: number;
  enabled: false;
}

export const PROMOTIONS: Promotion[] = [
  {
    id: 'halloween-2026',
    messageKey: 'halloween',
    startsAt: '2026-10-19T00:00:00-05:00',
    endsAt: '2026-11-01T00:00:00-05:00',
    discountRate: 0.10,
    valueAdds: [],
    lastDay: '2026-10-31',
    emoji: '🎃',
    marqueeStyle: 'led',
    enabled: false,
  },
  {
    id: 'black-friday-2026',
    messageKey: 'blackFriday',
    startsAt: '2026-11-26T00:00:00-05:00',
    endsAt: '2026-12-02T00:00:00-05:00',
    discountRate: 0.15,
    valueAdds: [],
    lastDay: '2026-12-01',
    emoji: '🛍️',
    marqueeStyle: 'led',
    enabled: true,
  },
];

/**
 * Calendario comercial preparado para 2027. Estas campañas NO se aplican ni se
 * muestran hasta crear su promoción con fechas, inventario y descuento aprobados.
 * Así evitamos descuentos accidentales y mantenemos una única fuente de planificación.
 */
export const PROMOTION_CALENDAR_2027: PromotionCalendarEntry[] = [
  { id: 'new-year', label: 'Año Nuevo', markets: ['Ecuador', 'Estados Unidos', 'UE', 'Reino Unido'], season: 'fin de año', proposedWindow: '29 dic 2026 – 3 ene 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'ecuador-carnival', label: 'Carnaval de Ecuador', markets: ['Ecuador'], season: 'Carnaval', proposedWindow: '6 – 9 feb 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'easter-spring', label: 'Semana Santa y primavera', markets: ['Ecuador', 'UE', 'Reino Unido'], season: 'Semana Santa', proposedWindow: '20 – 28 mar 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'memorial-day', label: 'Memorial Day', markets: ['Estados Unidos'], season: 'puente de mayo', proposedWindow: '28 – 31 may 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'ecuador-independence', label: 'Fiestas patrias de Ecuador', markets: ['Ecuador'], season: 'agosto', proposedWindow: '7 – 10 ago 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'northern-summer', label: 'Vacaciones de verano', markets: ['Estados Unidos', 'UE', 'Reino Unido'], season: 'verano hemisferio norte', proposedWindow: '1 jul – 31 ago 2027', recommendedDiscountRate: 0.08, enabled: false },
  { id: 'ecuador-october-holiday', label: 'Fiestas de octubre', markets: ['Ecuador'], season: 'Independencia de Guayaquil', proposedWindow: '8 – 11 oct 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'ecuador-day-of-dead', label: 'Feriado de Difuntos y Cuenca', markets: ['Ecuador'], season: 'noviembre', proposedWindow: '1 – 4 nov 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'thanksgiving', label: 'Thanksgiving', markets: ['Estados Unidos'], season: 'noviembre', proposedWindow: '25 – 29 nov 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'black-friday', label: 'Black Friday', markets: ['Estados Unidos', 'UE', 'Reino Unido', 'Ecuador'], season: 'Black Friday', proposedWindow: '26 nov – 2 dic 2027', recommendedDiscountRate: 0.15, enabled: false },
  { id: 'quito-foundation', label: 'Fiestas de Quito', markets: ['Ecuador'], season: 'diciembre', proposedWindow: '3 – 6 dic 2027', recommendedDiscountRate: 0.1, enabled: false },
  { id: 'christmas', label: 'Navidad y fin de año', markets: ['Ecuador', 'Estados Unidos', 'UE', 'Reino Unido'], season: 'Navidad', proposedWindow: '20 dic 2027 – 3 ene 2028', recommendedDiscountRate: 0.1, enabled: false },
];
