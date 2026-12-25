/**
 * Les photos du blog : une seule liste pour la page du blog, les articles et les suggestions en bas d'article,
 * en français et en anglais. Avant, la même liste était recopiée dans quatre pages.
 *
 * Pourquoi ces photos : une image doit montrer ce que dit l'article. Les premières venaient d'une banque d'images et
 * montraient autre chose (un parking en Russie pour Cotonou, une carte d'Angleterre pour le Bénin). Elles ont été
 * remplacées par de vraies photos de Cotonou et du Bénin, et par nos propres photos des appartements.
 *
 * ATTENTION, avant d'ajouter une photo prise sur internet :
 *  - vérifier sa licence sur sa page. CC0 = usage libre, sans crédit à afficher. CC BY = il faut citer l'auteur sous l'image ;
 *  - pas de monument récent du Bénin (statue de l'Amazone, par exemple) : son image n'est pas libre pour un usage commercial ;
 *  - personne ne doit être reconnaissable, et les plaques d'immatriculation doivent être effacées.
 *
 * POUR CONTINUER : un nouvel article = une ligne dans PHOTOS, avec le nom de l'article dans chaque langue
 * (le nom du fichier dans src/content/blog/, sans « .md »).
 */
import type { Locale } from '../i18n/utils';

// Photos de Wikimedia Commons, toutes CC0 (licences vérifiées le 24/12/2026). Recadrées, lumière légèrement corrigée.
// MyLady333 : https://commons.wikimedia.org/wiki/File:La_plage_Fidjross%C3%A8_%C3%A0_Cotonou_au_B%C3%A9nin.jpg
import plage from '../assets/images/blog/fidjrosse-vagues.jpg';
// Fermi12 : https://commons.wikimedia.org/wiki/File:GANVI%C3%89_LA_BELLE_CIT%C3%89_LACUSTRE_11.jpg
import ganvie from '../assets/images/blog/ganvie-pirogue.jpg';
// Geraud93 : https://commons.wikimedia.org/wiki/File:Zangbeto_lors_des_Vodun_Days_2026_2.jpg
import zangbeto from '../assets/images/blog/zangbeto-vodun-days.jpg';
// Fadelkora : https://commons.wikimedia.org/wiki/File:Embouteillage_dans_les_rues_de_Cotonou.jpg (plaques effacées)
import zems from '../assets/images/blog/zems-cotonou.jpg';
// Adoscam : https://commons.wikimedia.org/wiki/File:Vue_panoramique_du_quartier_%C3%A0_Cadj%C3%A9houn_%C3%A0_Cotonou_au_B%C3%A9nin_01.jpg
import cadjehoun from '../assets/images/blog/cadjehoun.jpg';

// Nos photos de Wabi-Sabi, les mêmes que sur la page de l'appartement.
import salon from '../assets/images/maison/wabi-salon4.jpg';
import terrasse from '../assets/images/maison/wabi-terrasse2.jpg';
import bureau from '../assets/images/maison/wabi-ch2c.jpg';

// Images générales (banque d'images Unsplash) : elles illustrent un sujet, pas un lieu précis.
import electricite from '../assets/images/blog/electricite.jpg';
import cuisine from '../assets/images/blog/cuisine-beninoise.jpg';

interface PhotoArticle {
  /** Nom de l'article dans chaque langue : c'est aussi la fin de son adresse. */
  article: Record<Locale, string>;
  src: ImageMetadata;
  /** Ce que montre vraiment la photo : lu à voix haute aux personnes malvoyantes, et par Google. */
  alt: Record<Locale, string>;
}

const PHOTOS: PhotoArticle[] = [
  {
    article: { fr: 'securite-cotonou', en: 'cotonou-safety' },
    src: cadjehoun,
    alt: {
      fr: 'Villas et palmiers de Cadjehoun, un quartier résidentiel de Cotonou, avec l\'océan au fond',
      en: 'Villas and palm trees in Cadjehoun, a residential neighborhood of Cotonou, with the ocean behind',
    },
  },
  {
    article: { fr: 'transport-cotonou', en: 'cotonou-transport' },
    src: zems,
    alt: {
      fr: 'Des zems, les motos-taxis aux chauffeurs en jaune, dans la circulation de Cotonou',
      en: 'Zems, the motorcycle taxis with drivers in yellow, in Cotonou traffic',
    },
  },
  {
    article: { fr: 'appartement-meuble-cotonou', en: 'furnished-apartment-cotonou' },
    src: salon,
    alt: {
      fr: 'Le salon de Wabi-Sabi, appartement meublé à Cotonou : Smart TV, climatisation et coin repas',
      en: 'The living room at Wabi-Sabi, a furnished apartment in Cotonou: smart TV, air conditioning and dining area',
    },
  },
  {
    article: { fr: 'coupures-electricite-cotonou', en: 'power-outages-cotonou' },
    src: electricite,
    alt: {
      fr: 'Lignes électriques au coucher du soleil',
      en: 'Power lines at sunset',
    },
  },
  {
    article: { fr: 'quartier-fidjrosse-cotonou', en: 'fidjrosse-neighborhood-cotonou' },
    src: plage,
    alt: {
      fr: 'La plage de Fidjrossè, à Cotonou',
      en: 'Fidjrossè beach, Cotonou',
    },
  },
  {
    article: { fr: 'appartement-vs-hotel-cotonou', en: 'apartment-vs-hotel-cotonou' },
    src: terrasse,
    alt: {
      fr: 'La terrasse de Wabi-Sabi, un appartement Maison Ayaba à Cotonou',
      en: 'The terrace at Wabi-Sabi, a Maison Ayaba apartment in Cotonou',
    },
  },
  {
    article: { fr: 'que-faire-cotonou', en: 'things-to-do-cotonou' },
    src: ganvie,
    alt: {
      fr: 'Une pirogue chargée de marchandises à Ganvié, la cité lacustre près de Cotonou',
      en: 'A pirogue loaded with goods in Ganvié, the lake village near Cotonou',
    },
  },
  {
    article: { fr: 'voyager-benin-guide', en: 'travel-benin-guide' },
    src: zangbeto,
    alt: {
      fr: 'Des Zangbeto, grands masques de raphia, pendant les Vodun Days au Bénin',
      en: 'Zangbeto, tall raffia masks, during the Vodun Days in Benin',
    },
  },
  {
    article: { fr: 'digital-nomad-cotonou', en: 'digital-nomad-cotonou' },
    src: bureau,
    alt: {
      fr: 'Le bureau d\'une chambre de Wabi-Sabi, à Cotonou, avec un ordinateur portable',
      en: 'A bedroom desk with a laptop at Wabi-Sabi, in Cotonou',
    },
  },
  {
    article: { fr: 'cuisine-beninoise-guide', en: 'beninese-food-guide' },
    src: cuisine,
    alt: {
      fr: 'Cuisine béninoise — plats locaux',
      en: 'Beninese cuisine — local dishes',
    },
  },
];

/** Les photos d'une langue, rangées par nom d'article : `photosBlog('fr')['que-faire-cotonou']`. */
export function photosBlog(langue: Locale): Record<string, { src: ImageMetadata; alt: string }> {
  return Object.fromEntries(PHOTOS.map((p) => [p.article[langue], { src: p.src, alt: p.alt[langue] }]));
}
