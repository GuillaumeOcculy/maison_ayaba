import { DEFAULT_LOCALE, LOCALES, type Locale } from '../i18n/utils';

export const siteName = 'Maison Ayaba';

export const siteDescription: Record<Locale, string> = {
  fr: "Deux appartements entiers à Fidjrossè, Cotonou — Wabi-Sabi et Ayi, 1, 2 ou 3 chambres, réservation Airbnb",
  en: 'Two entire apartments in Fidjrossè, Cotonou — Wabi-Sabi and Ayi, 1, 2 or 3 bedrooms, Airbnb booking',
};

export const defaultLocale = DEFAULT_LOCALE;
export const locales = LOCALES;

// Avec « www » : c'est l'adresse où le site s'ouvre (l'autre y renvoie). Google doit voir la même partout.
export const baseUrl = import.meta.env.SITE || 'https://www.maison-ayaba.com';

// Updated 2026-03-15: changed from 33618666612 to new business line
export const whatsappNumber = '33666419693';

// ATTENTION : les deux noms ne s'écrivent pas pareil, il y a un point dans celui de TikTok.
export const instagramUrl = 'https://www.instagram.com/maisonayaba/';
export const tiktokUrl = 'https://www.tiktok.com/@maison.ayaba';

// Note globale Airbnb (profil hôte, toutes annonces confondues). À mettre à jour à la main.
// Relevé du 2026-12-24 sur le profil hôte : 4,69/5 sur 36 avis, statut Superhôte.
export const airbnbRating = { value: 4.69, count: 36 };

/** Profil hôte public : rend la note et le statut Superhôte vérifiables. */
export const airbnbProfileUrl = 'https://www.airbnb.fr/users/profile/1608165028400821748';

/** « 4,69/5 » en FR, « 4.69/5 » en EN. */
export const ratingLabel = (locale: Locale) =>
  `${airbnbRating.value.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US', { minimumFractionDigits: 2 })}/5`;
