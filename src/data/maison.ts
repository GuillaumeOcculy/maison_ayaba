import type { Locale } from '../i18n/utils';
import { t } from '../i18n/utils';
import { apartments, enFcfa } from './apartments';
import { ratingLabel, airbnbRating, whatsappNumber } from './siteConfig';
import { legalUrls } from './legal';

const lienExterne = (href: string, nom: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${nom}</a>`;
const gwenaelle = lienExterne('https://www.linkedin.com/in/gwena%C3%ABlle-p%C3%A9ria-29392284/', 'Gwenaëlle Péria');
const kazStudio = lienExterne('https://www.instagram.com/kazstudio_g/', 'Kaz Studio');

/**
 * Contenu des pages « deux appartements » : accueil, Wabi-Sabi, Ayi, L'univers.
 * Ayi ouvre en février 2027 : quand il sera réservable, reprendre ici tout ce qui dit « février ».
 */
export type Bien = 'wabi' | 'ayi';

export const wa = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const urls: Record<Locale, Record<'home' | 'wabi' | 'ayi' | 'univers' | 'quartier' | 'hote' | 'blog' | 'faq' | 'legal', string>> = {
  fr: { home: '/', wabi: '/fr/wabi-sabi/', ayi: '/fr/ayi/', univers: '/fr/univers/', quartier: '/fr/fidjrosse-cotonou/', hote: '/fr/votre-hote/', blog: '/fr/blog/', faq: '/fr/faq/', legal: legalUrls.fr },
  en: { home: '/en/', wabi: '/en/wabi-sabi/', ayi: '/en/ayi/', univers: '/en/our-world/', quartier: '/en/fidjrosse-cotonou/', hote: '/en/your-host/', blog: '/en/blog/', faq: '/en/faq/', legal: legalUrls.en },
};

/** Formulaires Tally de la liste d'attente d'Ayi, un par langue (voir ListeAttente.astro). */
export const formulaireAyi: Record<Locale, string> = { fr: 'PR0roe', en: 'Eq06pr' };
/**
 * Tous les boutons « Me prévenir » mènent au formulaire de la page d'Ayi.
 * ATTENTION : pas de lien WhatsApp ici. Guillaume veut une liste de contacts, pas des messages
 * sur son numéro ; WhatsApp reste réservé aux questions (waQuestion).
 */
export const prevenirAyi: Record<Locale, string> = { fr: `${urls.fr.ayi}#prevenir`, en: `${urls.en.ayi}#prevenir` };
export const waQuestion: Record<Locale, string> = {
  fr: wa("Bonjour, j'ai une question sur vos appartements à Cotonou."),
  en: wa('Hello, I have a question about your apartments in Cotonou.'),
};

const eur = (n: number, l: Locale) => (l === 'fr' ? `${n} €` : `€${n}`);
/** « ≈ 40 000 FCFA » sous le prix en euros : beaucoup de visiteurs comptent en FCFA (Bénin, Gabon...). */
const cfa = (i: number, l: Locale) => `<small class="cfa">≈ ${enFcfa(apartments[i].pricePerNight.min, l)}</small>`;
/** « dès 60 € la nuit », et l'équivalent en FCFA dessous : le prix vient de apartments.ts. */
export const prix = (i: number, l: Locale, nuit = false) =>
  l === 'fr' ? `dès <b>${eur(apartments[i].pricePerNight.min, l)}</b>${nuit ? ' la nuit' : ''}${cfa(i, l)}` : `from <b>${eur(apartments[i].pricePerNight.min, l)}</b>${nuit ? ' a night' : ''}${cfa(i, l)}`;

/** Prix de la barre fixe du bas (mobile), sur une seule ligne. Sert aussi à la page des publicités (annonce.ts). */
export const barrePrix: Record<Locale, string> = {
  fr: `dès ${eur(apartments[0].pricePerNight.min, 'fr')} la nuit (≈ ${enFcfa(apartments[0].pricePerNight.min, 'fr')})`,
  en: `from ${eur(apartments[0].pricePerNight.min, 'en')} a night (≈ ${enFcfa(apartments[0].pricePerNight.min, 'en')})`,
};

export const formats: Record<Locale, { nom: string; voyageurs: string; taille: string; parPersonne: string }[]> = {
  fr: [
    { nom: '1 chambre', voyageurs: '1 à 2 voyageurs', taille: '122 m², 1 salle de bain', parPersonne: '30 € par personne à deux' },
    { nom: '2 chambres', voyageurs: '3 à 4 voyageurs', taille: '144 m², 2 salles de bain', parPersonne: '20 € par personne à quatre' },
    { nom: '3 chambres', voyageurs: '5 à 6 voyageurs', taille: '167 m², 3 salles de bain', parPersonne: 'moins de 17 € par personne à six' },
  ],
  en: [
    { nom: '1 bedroom', voyageurs: '1 to 2 guests', taille: '122 m², 1 bathroom', parPersonne: '€30 per person for two' },
    { nom: '2 bedrooms', voyageurs: '3 to 4 guests', taille: '144 m², 2 bathrooms', parPersonne: '€20 per person for four' },
    { nom: '3 bedrooms', voyageurs: '5 to 6 guests', taille: '167 m², 3 bathrooms', parPersonne: 'under €17 per person for six' },
  ],
};
export const formatPhotos = ['wabi-ch1', 'wabi-ch2', 'wabi-ch3b'];
export const configIds = ['1ch', '2ch', '3ch'] as const;

const note = (l: Locale) => ({ v: ratingLabel(l), n: airbnbRating.count });

const fr = {
  nav: { wabi: 'Wabi-Sabi', ayi: 'Ayi', quartier: 'Le quartier', univers: "L'univers", avis: 'Avis', faq: 'Questions', reserver: 'Réserver', menu: 'Menu', langue: 'EN', langueLong: 'English', aria: 'Menu principal' },
  voir: 'Voir Wabi-Sabi', decouvrir: 'Découvrir Ayi', prevenir: "Me prévenir de l'ouverture", airbnb: 'Réserver sur Airbnb', fevrier: 'à partir de <b>février</b>',
  home: {
    description: "Deux appartements à Fidjrossè, Cotonou : Wabi-Sabi, dès 60 € la nuit, et Ayi, à partir de février 2027. 1, 2 ou 3 chambres, transfert aéroport offert à l'arrivée. Réservation sur Airbnb.",
    h1: 'Votre adresse à <em>Cotonou</em>', bascule: {
      aria: 'Appartement',
      wabi: { texte: 'Murs blancs, bois clair et terrasse au soleil, à 10 minutes à pied de la plage.', faits: [['lits', '1, 2 ou 3 chambres'], ['terrasse', 'Grande terrasse'], ['wifi', 'WiFi actif pendant les coupures']], photos: ['le salon', 'la terrasse', 'une chambre', 'la table', 'la cuisine'] },
      ayi: { texte: "Murs rouge terre et ocre, au 2e étage d'un immeuble gardé, avec ascenseur.", faits: [['lits', '1, 2 ou 3 chambres'], ['ascenseur', 'Ascenseur et gardien'], ['courant', 'Générateur en cas de coupure'], ['parking', 'Parking pour une voiture']], photos: ['la salle à manger et son mur rouge terre', 'la salle à manger vue de côté', 'le salon et ses coussins terracotta', 'une chambre au linge terracotta', 'le salon et son fauteuil terracotta'] },
    },
  },
  comparer: {
    titre: 'Vous hésitez encore ?', disponible: 'Disponible', maintenant: 'maintenant',
    lignes: [
      ['Étage', '1er étage, sans ascenseur', '2e étage, avec ascenseur', 'ayi'],
      ['Plage de Fidjrossè', '10 minutes à pied', '5 minutes en voiture', 'wabi'],
      ['Pendant une coupure', 'WiFi sur onduleur, batteries externes dans les chambres', 'Générateur', 'ayi'],
      ['Votre voiture', "Stationnement gratuit devant l'immeuble", 'Place de parking pour une voiture', 'ayi'],
      ["À l'entrée de l'immeuble", 'Accueil en personne à votre arrivée', 'Accueil en personne, et un gardien', 'ayi'],
      ["L'ambiance", 'Murs blancs, bois clair, beaucoup de lumière', 'Murs rouge terre et ocre, moulures au plafond', ''],
      ['Chambres', '1, 2 ou 3, une salle de bain pour chacune', '1, 2 ou 3, une salle de bain et un bureau pour chacune', ''],
    ],
  },
  formats: { titre: 'Wabi-Sabi se réserve en 1, 2 ou 3 chambres', intro: "C'est le même appartement, pour un seul groupe à la fois. Les chambres que vous ne réservez pas restent fermées." },
  quartier: {
    titre: "Fidjrossè, entre la plage et l'aéroport", intro: "Un quartier résidentiel et calme de l'ouest de Cotonou, où presque tout se fait à pied.",
    lignes: [['Plage, depuis Wabi-Sabi', '10 min à pied'], ['Plage, depuis Ayi', '5 min en voiture'], ['Aéroport de Cotonou', '10 min en voiture'], ['Salle de sport', '5 min à pied'], ['Cuisine locale', 'juste en face'], ['Restaurants, cafés, supermarché', '10 min à pied']],
    note: 'Sauf mention contraire, distances depuis Wabi-Sabi.', plus: 'Tout savoir sur le quartier',
  },
  visite: {
    titre: 'Faites le tour des deux', aria: 'Pièce',
    salon: 'salon', // pour décrire les photos de salon ailleurs sur le site
    // La table en premier : c'est là que la différence de couleur entre les deux appartements se voit le mieux.
    pieces: [
      { nom: 'Table', wabi: ['wabi-repas', 'Une table ronde à la lumière'], ayi: ['ayi-rouge', 'Une grande table, un mur rouge terre'] },
      { nom: 'Salon', wabi: ['wabi-salon3', 'Murs blancs, bois clair, grande plante'], ayi: ['ayi-salon2', 'Murs ocre, coussins terracotta'] },
      { nom: 'Cuisine', wabi: ['wabi-cuisine', 'Bois clair et plan de travail blanc'], ayi: ['ayi-cuisine', 'Bois brun, évier noir, lave-linge'] },
      { nom: 'Chambres', wabi: ['wabi-ch1', 'Un mur de bois derrière le lit'], ayi: ['ayi-ch3b', 'Lit clair, tête de lit en bois'] },
      { nom: 'Salles de bain', wabi: ['wabi-sdb', 'Une par chambre'], ayi: ['ayi-sdb2', 'Une par chambre, douche ouverte'] },
    ],
  },
  kwabo: {
    titre: "Dans les deux, quelqu'un vous attend", intro: "« Kwabo » veut dire bienvenue en fon. C'est aussi le nom de notre accueil.", alt: 'Le fauteuil suspendu sur la terrasse de Wabi-Sabi',
    etapes: [['Avant le vol', "Un message pour caler l'heure d'arrivée et répondre à vos questions."], ["À l'aéroport", "Le transfert jusqu'à l'appartement est offert et organisé."], ['À la porte', 'On vous accueille en personne et on vous montre comment tout fonctionne.'], ['Pendant le séjour', 'Le ménage est offert tous les 3 à 4 jours.']],
  },
  avis: {
    titre: `Superhôte Airbnb, ${note('fr').v} sur ${note('fr').n} avis`, intro: 'Ces voyageurs ont dormi à Wabi-Sabi. Ayi ouvre en février, avec la même équipe et le même accueil.', profil: 'Voir notre profil Airbnb',
    liste: [
      ["« Cet appartement est l'un des meilleurs Airbnb dans lesquels j'ai jamais séjourné. Emplacement idéal pour les restaurants, les bars et la plage. »", 'Benjamin, avis Airbnb'],
      ['« Logement extrêmement bien situé […], impeccable, avec une décoration épurée et des meubles valorisant le savoir-faire béninois. »', 'Frantz, Paris'],
      ["« L'appartement était parfaitement équipé, avec tout ce dont nous avions besoin. »", 'Omilade, Chester, Virginie'],
    ],
  },
  faq: {
    titre: 'Vos questions', toutes: 'Toutes les questions',
    liste: [
      ['Quelle différence entre les deux appartements ?', 'Ayi est au 2e étage avec ascenseur, gardien, générateur et une place de parking. Wabi-Sabi est au 1er étage sans ascenseur, avec une grande terrasse, et plus près de la plage : 10 minutes à pied, ou 5 minutes en voiture depuis Ayi. Pour le reste, tout est pareil : climatisation dans chaque pièce, lave-linge, cuisine équipée et WiFi. Les deux se réservent en 1, 2 ou 3 chambres.'],
      ['Quand Ayi sera-t-il disponible ?', "À partir de février 2027. Laissez-nous votre numéro ou votre e-mail sur la page d'Ayi, et nous vous prévenons dès l'ouverture des réservations. Wabi-Sabi se réserve dès maintenant."],
      ["Vais-je partager l'appartement avec d'autres voyageurs ?", "Non. Quel que soit le format, l'appartement est rien que pour vous."],
      ['Comment réserver ?', 'Vous choisissez votre appartement ici, puis vous réservez et payez sur Airbnb.'],
    ],
  },
  fin: { titre: 'À bientôt à <em>Cotonou</em>.', texte: 'Wabi-Sabi se réserve dès maintenant. Ayi ouvre en février.', choisir: 'Choisir mon appartement', whatsapp: 'Écrire sur WhatsApp', alt: 'La terrasse de Wabi-Sabi au soleil' },
  pied: { slogan: 'Royauté africaine, confort contemporain. Deux appartements à Cotonou, au Bénin.', hote: 'Votre hôte', quartier: 'Le quartier', legal: 'Mentions légales', faq: 'Questions fréquentes' },
  barre: { accueil: ['Deux appartements', barrePrix.fr, 'Choisir'], wabi: ['Wabi-Sabi', barrePrix.fr, 'Réserver'], ayi: ['Ayi', 'à partir de février', 'Me prévenir'] },
  appart: {
    un: 'un appartement Maison Ayaba', combien: 'Combien de chambres ?', paiement: 'Vous réservez et payez sur Airbnb. Frais Airbnb en plus, affichés avant le paiement.',
    ouvre: 'À partir de février', ouvreTexte: "1, 2 ou 3 chambres, rien que pour vous. Laissez-nous votre nom, nous vous prévenons dès l'ouverture des réservations.", ouvreNote: 'La réservation se fera sur Airbnb, comme pour Wabi-Sabi.',
    wabi: {
      titre: 'Wabi-Sabi — un appartement Maison Ayaba à Fidjrossè, Cotonou', description: 'Appartement clair avec grande terrasse à Fidjrossè, Cotonou, à 10 minutes à pied de la plage. 1, 2 ou 3 chambres, dès 60 € la nuit, WiFi actif pendant les coupures.',
      lieu: 'un appartement Maison Ayaba, à Fidjrossè', h2: 'Un appartement clair, avec terrasse, près de la plage', nb: 'Au 1er étage, sans ascenseur.',
      faits: [['lits', '1, 2 ou 3 chambres, une salle de bain pour chacune'], ['terrasse', 'Grande terrasse'], ['wifi', 'WiFi sur onduleur, actif pendant les coupures'], ['clim', 'Climatisation dans chaque pièce'], ['linge', 'Lave-linge'], ['mer', 'Plage de Fidjrossè à 10 minutes à pied'], ['parking', "Stationnement gratuit devant l'immeuble"], ['cle', "Accueil en personne et transfert aéroport offert à l'arrivée"]],
      pieces: ['Le salon', 'La terrasse', 'La table et la cuisine', 'Chambre 1', 'Chambre 2', 'Chambre 3'],
      autre: ['Ayi ouvre en février', '1 à 3 chambres, un ascenseur, un générateur et une place de parking.', 'Voir Ayi', "La salle à manger d'Ayi"],
    },
    ayi: {
      titre: 'Ayi — un appartement Maison Ayaba à Cotonou, dès février 2027', description: "Ayi, un appartement ocre et rouge terre à Cotonou, dans un immeuble gardé avec ascenseur, générateur et parking. 1, 2 ou 3 chambres, à partir de février 2027.",
      lieu: 'un appartement Maison Ayaba, à partir de février 2027', h2: 'Un appartement ocre et rouge terre, dans un immeuble gardé', nb: '',
      faits: [['ascenseur', '2e étage avec ascenseur'], ['courant', 'Générateur en cas de coupure'], ['clim', 'Climatisation dans chaque pièce'], ['linge', 'Lave-linge'], ['parking', 'Place de parking pour une voiture'], ['gardien', "Gardien dans l'immeuble"], ['lits', '1, 2 ou 3 chambres, une salle de bain et un bureau pour chacune'], ['mer', 'Plage de Fidjrossè à 5 minutes en voiture'], ['cle', "Accueil en personne et transfert aéroport offert à l'arrivée"]],
      pieces: ['Le salon', 'La table et la cuisine', 'Chambre 1 et sa salle de bain', 'Chambre 2 et sa salle de bain', 'Chambre 3 et sa salle de bain'],
      autre: ['Vous venez avant février ? Wabi-Sabi est ouvert', 'Une grande terrasse, 1 à 3 chambres.', 'Voir Wabi-Sabi', 'La terrasse de Wabi-Sabi'],
    },
  },
  univers: {
    titre: "L'univers de Maison Ayaba, appartements à Cotonou", description: "Ayaba veut dire reine. Découvrez l'univers de Maison Ayaba : Ayi, la terre en fon, Wabi-Sabi, une invitation à ralentir, et Kwabo, notre façon de vous accueillir à Cotonou.",
    h1: 'Ayaba veut dire <em>reine</em>.', intro: "Maison Ayaba, c'est une collection d'appartements à Cotonou où chaque voyageur est reçu avec les mêmes égards.",
    phrase: "Chaque appartement a son univers. Ce qui ne change pas, c'est la façon de vous recevoir.", deco: `Décoration imaginée avec ${gwenaelle}, architecte d'intérieur chez ${kazStudio}.`,
    altCeramique: 'Une céramique brute devant un mur de bois, à Wabi-Sabi', altMasque: 'Un masque sculpté sur un mur enduit à la main, à Ayi',
    wabi: { mot: 'Une invitation à ralentir', textes: ["Le wabi-sabi est une philosophie japonaise qui trouve la beauté dans les choses simples et imparfaites. L'appartement la suit à la lettre : peu d'objets, bien choisis, et beaucoup de lumière.", "On s'y pose et on souffle."], details: [['u-etagere', 'Le bois', 'Des lames claires qui réchauffent les murs blancs.'], ['u-vase', 'La matière brute', 'Des céramiques irrégulières, belles telles quelles.'], ['wabi-terrasse2', 'La lumière', 'Une terrasse au soleil pour prendre son temps.']] },
    ayi: { mot: 'La terre, en fon', textes: ["L'orange brûlé que l'on retrouve partout rappelle la terre de barre, cette terre rouge que l'on voit de Ouidah à Porto-Novo.", 'Ayi ressemble à Cotonou : vivant, chaleureux, un peu solaire.'], details: [['u-mur', 'Les murs', 'Enduits à la main, beige chaud ou rouge terre.'], ['u-coussins', 'Le velours', "Un grand canapé dans lequel on s'enfonce."], ['u-cadres', 'Les œuvres', "Des motifs africains, comme des clins d'œil à la ville."]] },
    kwabo: ['« Kwabo » veut dire bienvenue en fon', "Quel taxi prendre, à quel prix, et comment trouver un logement quand les adresses sont rarement précises ? Vous n'aurez pas à y penser. Un chauffeur vous attend à l'aéroport et vous dépose à l'appartement. Le trajet est offert."],
    la: ['Tout est déjà là', "Envie de voir plus loin ? Nous travaillons avec des guides touristiques pour vous faire découvrir le Bénin."], liste: ['Café et thé', 'Gel douche', 'Papier toilette', 'Vaisselle et ustensiles', 'Lit bébé', 'Télévision', 'WiFi dans toutes les pièces', 'Guide du quartier'], altTable: 'La table dressée, à Wabi-Sabi',
    fin: "Vous posez vos valises. <em>On s'est occupé du reste.</em>", reserver: 'Réserver Wabi-Sabi', prevenir: 'Me prévenir pour Ayi',
  },
};

const en: typeof fr = {
  nav: { wabi: 'Wabi-Sabi', ayi: 'Ayi', quartier: 'The area', univers: 'Our world', avis: 'Reviews', faq: 'Questions', reserver: 'Book', menu: 'Menu', langue: 'FR', langueLong: 'Français', aria: 'Main menu' },
  voir: 'See Wabi-Sabi', decouvrir: 'Discover Ayi', prevenir: 'Tell me when it opens', airbnb: 'Book on Airbnb', fevrier: 'from <b>February</b>',
  home: {
    description: 'Two apartments in Fidjrossè, Cotonou: Wabi-Sabi, from €60 a night, and Ayi, from February 2027. 1, 2 or 3 bedrooms, complimentary airport pick-up. Book on Airbnb.',
    h1: 'Your address in <em>Cotonou</em>', bascule: {
      aria: 'Apartment',
      wabi: { texte: 'White walls, pale wood and a sunny terrace, a 10-minute walk from the beach.', faits: [['lits', '1, 2 or 3 bedrooms'], ['terrasse', 'Large terrace'], ['wifi', 'WiFi that stays on during outages']], photos: ['the living room', 'the terrace', 'a bedroom', 'the table', 'the kitchen'] },
      ayi: { texte: 'Earth-red and ochre walls, on the 2nd floor of a guarded building with an elevator.', faits: [['lits', '1, 2 or 3 bedrooms'], ['ascenseur', 'Elevator and guard'], ['courant', 'Generator during outages'], ['parking', 'Parking for one car']], photos: ['the dining room and its earth-red wall', 'the dining room from the side', 'the living room and its terracotta cushions', 'a bedroom with terracotta linen', 'the living room and its terracotta armchair'] },
    },
  },
  comparer: {
    titre: 'Still deciding?', disponible: 'Available', maintenant: 'now',
    lignes: [
      ['Floor', '1st floor, no elevator', '2nd floor, with elevator', 'ayi'],
      ['Fidjrossè beach', '10-minute walk', '5-minute drive', 'wabi'],
      ['During an outage', 'WiFi on an inverter, power banks in the bedrooms', 'Generator', 'ayi'],
      ['Your car', 'Free parking in front of the building', 'A parking space for one car', 'ayi'],
      ['At the building', 'In-person welcome when you arrive', 'In-person welcome, and a guard', 'ayi'],
      ['The mood', 'White walls, pale wood, plenty of light', 'Earth-red and ochre walls, plaster moldings', ''],
      ['Bedrooms', '1, 2 or 3, each with a bathroom', '1, 2 or 3, each with a bathroom and a desk', ''],
    ],
  },
  formats: { titre: 'Book Wabi-Sabi with 1, 2 or 3 bedrooms', intro: "It's the same apartment, for one group at a time. The bedrooms you don't book stay closed." },
  quartier: {
    titre: 'Fidjrossè, between the beach and the airport', intro: 'A quiet residential neighborhood in the west of Cotonou, where you can walk almost everywhere.',
    lignes: [['Beach, from Wabi-Sabi', '10-min walk'], ['Beach, from Ayi', '5-min drive'], ['Cotonou airport', '10-min drive'], ['Gym', '5-min walk'], ['Local food', 'right across the street'], ['Restaurants, cafés, supermarket', '10-min walk']],
    note: 'Unless stated otherwise, distances are from Wabi-Sabi.', plus: 'All about the neighborhood',
  },
  visite: {
    titre: 'Take a tour of both', aria: 'Room',
    salon: 'living room', // pour décrire les photos de salon ailleurs sur le site
    pieces: [
      { nom: 'Table', wabi: ['wabi-repas', 'A round table in the light'], ayi: ['ayi-rouge', 'A large table, an earth-red wall'] },
      { nom: 'Living room', wabi: ['wabi-salon3', 'White walls, pale wood, a tall plant'], ayi: ['ayi-salon2', 'Ochre walls, terracotta cushions'] },
      { nom: 'Kitchen', wabi: ['wabi-cuisine', 'Pale wood and a white worktop'], ayi: ['ayi-cuisine', 'Brown wood, black sink, washing machine'] },
      { nom: 'Bedrooms', wabi: ['wabi-ch1', 'A wood wall behind the bed'], ayi: ['ayi-ch3b', 'Pale bed, wooden headboard'] },
      { nom: 'Bathrooms', wabi: ['wabi-sdb', 'One per bedroom'], ayi: ['ayi-sdb2', 'One per bedroom, open shower'] },
    ],
  },
  kwabo: {
    titre: 'In both, someone is waiting for you', intro: '“Kwabo” means welcome in Fon. It is also the name of our welcome.', alt: 'The hanging chair on the Wabi-Sabi terrace',
    etapes: [['Before your flight', 'A message to agree on your arrival time and answer your questions.'], ['At the airport', 'The transfer to the apartment is complimentary and arranged for you.'], ['At the door', 'We welcome you in person and show you how everything works.'], ['During your stay', 'Complimentary cleaning every 3 to 4 days.']],
  },
  avis: {
    titre: `Airbnb Superhost, ${note('en').v} from ${note('en').n} reviews`, intro: 'These guests stayed at Wabi-Sabi. Ayi opens in February, with the same team and the same welcome.', profil: 'See our Airbnb profile',
    liste: [
      ['“This apartment is one of the best Airbnbs I have ever stayed in. Ideal location for restaurants, bars and the beach.”', 'Benjamin, Airbnb review'],
      ['“Exceptionally well located […], spotless, with understated decor and furniture that showcases Beninese craftsmanship.”', 'Frantz, Paris'],
      ['“The apartment was well-stocked with everything we needed.”', 'Omilade, Chester, Virginia'],
    ],
  },
  faq: {
    titre: 'Your questions', toutes: 'All questions',
    liste: [
      ["What's the difference between the two apartments?", 'Ayi is on the 2nd floor with an elevator, a guard, a generator and a parking space. Wabi-Sabi is on the 1st floor (one flight up) without an elevator, with a large terrace, and closer to the beach: a 10-minute walk, or a 5-minute drive from Ayi. Everything else is the same: air conditioning in every room, a washing machine, an equipped kitchen and WiFi. Both can be booked with 1, 2 or 3 bedrooms.'],
      ['When will Ayi be available?', 'From February 2027. Leave your number or email on the Ayi page and we will tell you as soon as bookings open. Wabi-Sabi can be booked now.'],
      ['Will I share the apartment with other guests?', 'No. Whichever format you book, the apartment is yours alone.'],
      ['How do I book?', 'You choose your apartment here, then book and pay on Airbnb.'],
    ],
  },
  fin: { titre: 'See you soon in <em>Cotonou</em>.', texte: 'Wabi-Sabi can be booked now. Ayi opens in February.', choisir: 'Choose my apartment', whatsapp: 'Message us on WhatsApp', alt: 'The Wabi-Sabi terrace in the sun' },
  pied: { slogan: 'African royalty, contemporary comfort. Two apartments in Cotonou, Benin.', hote: 'Your host', quartier: 'The area', legal: 'Legal notice', faq: 'FAQ' },
  barre: { accueil: ['Two apartments', barrePrix.en, 'Choose'], wabi: ['Wabi-Sabi', barrePrix.en, 'Book'], ayi: ['Ayi', 'from February', 'Tell me'] },
  appart: {
    un: 'a Maison Ayaba apartment', combien: 'How many bedrooms?', paiement: 'You book and pay on Airbnb. Airbnb fees are added and shown before you pay.',
    ouvre: 'From February', ouvreTexte: '1, 2 or 3 bedrooms, yours alone. Leave us your name and we will tell you as soon as bookings open.', ouvreNote: 'You will book on Airbnb, as with Wabi-Sabi.',
    wabi: {
      titre: 'Wabi-Sabi — a Maison Ayaba apartment in Fidjrossè, Cotonou', description: 'A bright apartment with a large terrace in Fidjrossè, Cotonou, a 10-minute walk from the beach. 1, 2 or 3 bedrooms, from €60 a night, WiFi that stays on during outages.',
      lieu: 'a Maison Ayaba apartment, in Fidjrossè', h2: 'A bright apartment with a terrace, near the beach', nb: 'On the 1st floor (one flight up), no elevator.',
      faits: [['lits', '1, 2 or 3 bedrooms, each with its own bathroom'], ['terrasse', 'Large terrace'], ['wifi', 'WiFi on an inverter, stays on during outages'], ['clim', 'Air conditioning in every room'], ['linge', 'Washing machine'], ['mer', 'Fidjrossè beach, a 10-minute walk'], ['parking', 'Free parking in front of the building'], ['cle', 'In-person welcome and complimentary airport pick-up']],
      pieces: ['The living room', 'The terrace', 'The table and kitchen', 'Bedroom 1', 'Bedroom 2', 'Bedroom 3'],
      autre: ['Ayi opens in February', '1 to 3 bedrooms, an elevator, a generator and a parking space.', 'See Ayi', 'The dining room at Ayi'],
    },
    ayi: {
      titre: 'Ayi — a Maison Ayaba apartment in Cotonou, from February 2027', description: 'Ayi, an ochre and earth-red apartment in Cotonou, in a guarded building with an elevator, a generator and parking. 1, 2 or 3 bedrooms, from February 2027.',
      lieu: 'a Maison Ayaba apartment, from February 2027', h2: 'An ochre and earth-red apartment, in a guarded building', nb: '',
      faits: [['ascenseur', '2nd floor with elevator'], ['courant', 'Generator for power outages'], ['clim', 'Air conditioning in every room'], ['linge', 'Washing machine'], ['parking', 'Parking space for one car'], ['gardien', 'Guard in the building'], ['lits', '1, 2 or 3 bedrooms, each with a bathroom and a desk'], ['mer', 'Fidjrossè beach, a 5-minute drive'], ['cle', 'In-person welcome and complimentary airport pick-up']],
      pieces: ['The living room', 'The table and kitchen', 'Bedroom 1 and its bathroom', 'Bedroom 2 and its bathroom', 'Bedroom 3 and its bathroom'],
      autre: ['Coming before February? Wabi-Sabi is open', 'A large terrace, 1 to 3 bedrooms.', 'See Wabi-Sabi', 'The Wabi-Sabi terrace'],
    },
  },
  univers: {
    titre: 'The world of Maison Ayaba, apartments in Cotonou', description: 'Ayaba means queen. Discover the world of Maison Ayaba: Ayi, earth in Fon, Wabi-Sabi, an invitation to slow down, and Kwabo, the way we welcome you to Cotonou.',
    h1: 'Ayaba means <em>queen</em>.', intro: 'Maison Ayaba is a collection of apartments in Cotonou where every guest is received with the same care.',
    phrase: 'Each apartment has its own world. What never changes is the way we welcome you.', deco: `Interiors designed with ${gwenaelle}, interior architect at ${kazStudio}.`,
    altCeramique: 'A raw ceramic in front of a wood wall, at Wabi-Sabi', altMasque: 'A carved mask on a hand-plastered wall, at Ayi',
    wabi: { mot: 'An invitation to slow down', textes: ['Wabi-sabi is a Japanese philosophy that finds beauty in simple, imperfect things. The apartment follows it to the letter: a few well-chosen objects, and plenty of light.', 'You settle in and breathe.'], details: [['u-etagere', 'Wood', 'Pale slats that warm the white walls.'], ['u-vase', 'Raw materials', 'Irregular ceramics, beautiful just as they are.'], ['wabi-terrasse2', 'Light', 'A sunny terrace for taking your time.']] },
    ayi: { mot: 'Earth, in Fon', textes: ['The burnt orange you see everywhere recalls terre de barre, the red earth found from Ouidah to Porto-Novo.', 'Ayi is like Cotonou: lively, warm, a little sunny.'], details: [['u-mur', 'The walls', 'Plastered by hand, in warm beige or earth red.'], ['u-coussins', 'The velvet', 'A big sofa to sink into.'], ['u-cadres', 'The artworks', 'African patterns, a nod to the city.']] },
    kwabo: ['“Kwabo” means welcome in Fon', "Which taxi to take, at what price, and how to find a place when addresses are rarely precise? You won't have to think about it. A driver meets you at the airport and takes you to the apartment. The ride is on us."],
    la: ['Everything is already there', 'Want to see more? We work with tour guides who can show you Benin.'], liste: ['Coffee and tea', 'Shower gel', 'Toilet paper', 'Dishes and utensils', 'Baby crib', 'Television', 'WiFi in every room', 'Neighborhood guide'], altTable: 'The table set for a meal, at Wabi-Sabi',
    fin: "Drop your bags. <em>We've taken care of the rest.</em>", reserver: 'Book Wabi-Sabi', prevenir: 'Tell me when Ayi opens',
  },
};

export const M: Record<Locale, typeof fr> = { fr, en };

/** Photos de chaque page d'appartement : bandeau du haut, puis pièce par pièce (même ordre que `pieces`). */
export const photos: Record<Bien, { une: string[]; pieces: string[][] }> = {
  wabi: { une: ['salon3', 'terrasse2', 'salon4', 'cuisine', 'ch1'], pieces: [['salon3', 'salon1', 'salon4'], ['terrasse2', 'terrasse'], ['repas', 'cuisine', 'cuisine2'], ['ch1', 'ch1b', 'sdb2'], ['ch2b', 'ch2', 'ch2c'], ['ch3b', 'ch3c', 'sdb']] },
  ayi: { une: ['salon2', 'repas', 'ch3b', 'ch2', 'salon3'], pieces: [['salon2', 'salon3', 'salon4', 'entree', 'salon'], ['repas', 'repas2', 'repas3', 'cuisine', 'cuisine2'], ['ch1', 'ch1b', 'ch1d', 'sdb1', 'sdb1b'], ['ch2', 'ch2c', 'sdb2'], ['ch3b', 'ch3c', 'sdb3', 'sdb3b']] },
};

export const metaTitreAccueil = (l: Locale) => t(l, 'home.metaTitle');
