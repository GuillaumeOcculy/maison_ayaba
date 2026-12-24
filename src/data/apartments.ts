import type { Locale } from '../i18n/utils';
import { t } from '../i18n/utils';

export interface ApartmentConfig {
  name: string;
  slug: string;
  bedrooms: number;
  pricePerNight: { min: number; max: number };
  pricePerPerson?: { amount: number; guests: number };
  capacity: number;
  keyAmenityKeys: string[];
  descriptionKey: string;
  galleryImageSlugs: string[];
  airbnbUrl: string;
}

/** Équipements communs à toutes les configurations */
export const sharedAmenityKeys: string[] = [
  'amenityNames.wifi',
  'amenityNames.ethernet',
  'amenityNames.inverter',
  'amenityNames.airConditioning',
  'amenityNames.ceilingFan',
  'amenityNames.equippedKitchen',
  'amenityNames.coffeeMachine',
  'amenityNames.washingMachine',
  'amenityNames.tv',
  'amenityNames.hotWater',
  'amenityNames.linens',
  'amenityNames.hairDryer',
  'amenityNames.iron',
  'amenityNames.babyCrib',
  'amenityNames.safe',
  'amenityNames.freeParking',
  'amenityNames.beachAccess',
  'amenityNames.terrace',
  'amenityNames.outdoorDining',
  'amenityNames.cleaning',
  'amenityNames.luggageStorage',
  'amenityNames.longStays',
  'amenityNames.smokeDetector',
  'amenityNames.firstAidKit',
];

export const apartments: ApartmentConfig[] = [
  {
    name: 'Maison Ayaba — 1 Chambre',
    slug: '1-chambre',
    bedrooms: 1,
    pricePerNight: { min: 60, max: 80 },
    capacity: 2,
    keyAmenityKeys: ['amenityNames.livingRoom', 'amenityNames.wifi', 'amenityNames.inverter', 'amenityNames.airConditioning', 'amenityNames.equippedKitchen'],
    descriptionKey: 'apartment.config1chDescription',
    galleryImageSlugs: ['chambre1'],
    airbnbUrl: 'https://airbnb.fr/h/wabi-sabi-cotonou-1ch',
  },
  {
    name: 'Maison Ayaba — 2 Chambres',
    slug: '2-chambres',
    bedrooms: 2,
    pricePerNight: { min: 80, max: 100 },
    pricePerPerson: { amount: 25, guests: 4 },
    capacity: 4,
    keyAmenityKeys: ['amenityNames.livingRoom', 'amenityNames.wifi', 'amenityNames.inverter', 'amenityNames.airConditioning', 'amenityNames.equippedKitchen'],
    descriptionKey: 'apartment.config2chDescription',
    galleryImageSlugs: ['chambre2'],
    airbnbUrl: 'https://airbnb.fr/h/wabi-sabi-cotonou-2ch',
  },
  {
    name: 'Maison Ayaba — 3 Chambres',
    slug: '3-chambres',
    bedrooms: 3,
    pricePerNight: { min: 100, max: 140 },
    pricePerPerson: { amount: 23, guests: 6 },
    capacity: 6,
    keyAmenityKeys: ['amenityNames.livingRoom', 'amenityNames.wifi', 'amenityNames.inverter', 'amenityNames.airConditioning', 'amenityNames.equippedKitchen'],
    descriptionKey: 'apartment.config3chDescription',
    galleryImageSlugs: ['chambre3'],
    airbnbUrl: 'https://airbnb.fr/h/wabi-sabi-cotonou-3ch',
  },
];

export function getAmenities(apartment: ApartmentConfig, locale: Locale): string[] {
  return apartment.keyAmenityKeys.map((key) => t(locale, key));
}

export function getSharedAmenities(locale: Locale): string[] {
  return sharedAmenityKeys.map((key) => t(locale, key));
}

/**
 * Taux officiel et fixe : 1 € = 655,957 FCFA. Il ne bouge pas de jour en jour, donc pas besoin
 * d'aller chercher un taux de change. Il est le même au Bénin (XOF) et au Gabon (XAF).
 */
const EUR_TO_FCFA = 655.957;

/**
 * Montants ronds choisis par Guillaume (24/12/2026) : plus simples à lire que 39 400, 52 500 et 65 600.
 * Ce sont des ordres de grandeur (« ≈ ») : le vrai prix est donné par Airbnb.
 *
 * ATTENTION : si un prix en euros change plus haut dans ce fichier, ajouter ici son montant rond.
 * Quelques phrases écrites à la main donnent aussi le prix (fr.json, en.json, blog) : chercher
 * « 40 000 » et « 40,000 » dans src/.
 */
const FCFA_RONDS: Record<number, number> = { 60: 40000, 80: 50000, 100: 65000 };

export function enFcfa(eur: number, locale: Locale): string {
  // Prix absent de la liste : on calcule, arrondi aux 5 000 les plus proches.
  const montant = FCFA_RONDS[eur] ?? Math.round((eur * EUR_TO_FCFA) / 5000) * 5000;
  // Espaces insécables : le montant ne doit jamais être coupé en fin de ligne.
  const milliers = String(montant).replace(/\B(?=(\d{3})+$)/g, locale === 'fr' ? '\u00a0' : ',');
  return `${milliers}\u00a0FCFA`;
}
