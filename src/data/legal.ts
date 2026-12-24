import type { Locale } from '../i18n/utils';

/** Adresses des pages de mentions légales (liens de pied de page, hreflang, sélecteur de langue). */
export const legalUrls: Record<Locale, string> = {
  fr: '/fr/mentions-legales/',
  en: '/en/legal-notice/',
};

/** Société éditrice. Source : extrait RCCM du 09/10/2025 et attestation IFU du 10/10/2025. */
export const company = {
  name: 'PRESTIGES SERVICES BENIN',
  rccm: 'RB/COT/25 B 41275',
  ifu: '3202547462936',
  manager: 'Guillaume Occuly',
  email: 'contact@maison-ayaba.com',
};

/** Hébergeur. Adresse relevée sur vercel.com/legal/privacy-policy (Vercel n'y publie pas de téléphone). */
export const host = {
  name: 'Vercel Inc.',
  address: '440 N Barranca Avenue #4133, Covina, CA 91723',
  email: 'privacy@vercel.com',
  url: 'https://vercel.com',
};

export const siteMaker = {
  name: 'Appvise Consulting',
  url: 'https://www.appvise-consulting.com/site-sur-mesure',
};
