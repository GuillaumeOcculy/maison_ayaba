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
    description: "Un appartement à Fidjrossè, Cotonou, tel que vous le voyez sur les photos : clim dans chaque pièce, WiFi actif pendant les coupures, transfert aéroport offert à l'arrivée. Dès 60 € la nuit.",
    h1: "À Cotonou, un appartement <em>comme sur les photos</em>", bascule: {
      aria: 'Appartement',
      wabi: { texte: 'Le café au soleil sur la terrasse, puis la plage à 10 minutes à pied.', faits: [['lits', '1, 2 ou 3 chambres'], ['terrasse', 'Grande terrasse'], ['wifi', 'WiFi actif pendant les coupures'], ['avion', "Transfert aéroport offert à l'arrivée"]], photos: ['le salon', 'la terrasse', 'une chambre', 'la table', 'la cuisine'] },
      ayi: { texte: "Un nouvel appartement ouvrira ses portes : murs rouge terre, immeuble gardé.", faits: [['lits', '1, 2 ou 3 chambres'], ['ascenseur', 'Ascenseur et gardien'], ['courant', 'Générateur en cas de coupure'], ['parking', 'Parking pour une voiture']], photos: ['la salle à manger et son mur rouge terre', 'la salle à manger vue de côté', 'le salon et ses coussins terracotta', 'une chambre au linge terracotta', 'le salon et son fauteuil terracotta'] },
    },
  },
  comparer: {
    titre: 'Wabi-Sabi ou Ayi : lequel est fait pour vous ?', disponible: 'Disponible', maintenant: 'maintenant',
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
  formats: { titre: 'Ne payez que les chambres dont vous avez besoin', intro: `Wabi-Sabi se réserve en 1, 2 ou 3 chambres. C'est le même appartement, rien que pour vous : les chambres que vous ne réservez pas restent fermées. Le format 3 chambres est le plus réservé. Superhôte Airbnb, ${note('fr').v} sur ${note('fr').n} avis.` },
  quartier: {
    titre: "Fidjrossè, entre la plage et l'aéroport", intro: "Un quartier résidentiel et calme de l'ouest de Cotonou. Vous sortez dîner, faire vos courses ou voir la mer, et presque tout se fait à pied.",
    lignes: [['Plage, depuis Wabi-Sabi', '10 min à pied'], ['Plage, depuis Ayi', '5 min en voiture'], ['Aéroport de Cotonou', '10 min en voiture'], ['Salle de sport', '5 min à pied'], ['Cuisine locale', 'juste en face'], ['Restaurants, cafés, supermarché', '10 min à pied']],
    note: 'Sauf mention contraire, distances depuis Wabi-Sabi.', plus: 'Tout savoir sur le quartier',
  },
  visite: {
    titre: 'Visitez avant de venir', aria: 'Pièce',
    salon: 'salon', // pour décrire les photos de salon ailleurs sur le site
    // La table en premier : c'est là que la différence de couleur entre les deux appartements se voit le mieux.
    pieces: [
      { nom: 'Table', wabi: ['wabi-repas', 'Une table ronde à la lumière'], ayi: ['ayi-rouge', 'Une grande table, un mur rouge terre'] },
      { nom: 'Salon', wabi: ['wabi-salon3', 'Murs blancs, bois clair, grande plante'], ayi: ['ayi-salon2', 'Murs ocre, coussins terracotta'] },
      { nom: 'Cuisine', wabi: ['wabi-cuisine', 'Bois clair et plan de travail blanc'], ayi: ['ayi-cuisine', 'Bois brun, évier noir, lave-linge'] },
      { nom: 'Chambres', wabi: ['wabi-ch1', 'Un mur de bois derrière le lit'], ayi: ['ayi-ch3b', 'Lit clair, tête de lit en bois'] },
      { nom: 'Salles de bain', wabi: ['wabi-sdb', 'Une par chambre : pas de queue le matin'], ayi: ['ayi-sdb2', 'Une par chambre, douche ouverte'] },
    ],
  },
  kwabo: {
    titre: "Vous atterrissez, on s'occupe de la suite", intro: "« Kwabo » veut dire bienvenue en fon. C'est aussi le nom de notre accueil, le même dans les deux appartements.", alt: 'Le fauteuil suspendu sur la terrasse de Wabi-Sabi',
    etapes: [['Avant le vol', "Un message pour caler l'heure d'arrivée et répondre à vos questions. Vous partez en sachant ce qui vous attend."], ["À l'aéroport", "Pas de taxi à chercher, pas de prix à négocier : le transfert jusqu'à l'appartement est offert et organisé."], ['À la porte', 'On vous accueille en personne et on vous montre comment tout fonctionne.'], ['Pendant le séjour', 'Le ménage est offert tous les 3 à 4 jours. Une question, même la nuit ? Une équipe vous répond.']],
  },
  avis: {
    titre: `Superhôte Airbnb, ${note('fr').v} sur ${note('fr').n} avis`, intro: "Ils avaient vu les photos, comme vous. Voilà ce qu'ils ont trouvé à Wabi-Sabi. À Ayi, vous aurez la même équipe et le même accueil.", profil: 'Voir notre profil Airbnb',
    liste: [
      ["« Si vous voyez que cet appartement est disponible, vous devriez absolument le réserver. […] Cet appartement est l'un des meilleurs Airbnb dans lesquels j'ai jamais séjourné. »", 'Benjamin, avis Airbnb'],
      ['« […] on se sent comme à la maison. Cet appartement dépasse très largement le niveau global des appartements proposés à Cotonou. »', 'Frantz, Paris'],
      ["« L'appartement était propre, confortable et bien équipé, exactement comme sur les photos. »", 'Jose-Carlos, Silver Spring, Maryland'],
    ],
  },
  faq: {
    titre: 'Ce que vous voulez savoir avant de réserver', toutes: 'Toutes les questions',
    liste: [
      ['Quelle différence entre les deux appartements ?', 'Ayi est au 2e étage avec ascenseur, gardien, générateur et une place de parking. Wabi-Sabi est au 1er étage sans ascenseur, avec une grande terrasse, et plus près de la plage : 10 minutes à pied, ou 5 minutes en voiture depuis Ayi. Pour le reste, tout est pareil : climatisation dans chaque pièce, lave-linge, cuisine équipée et WiFi. Les deux se réservent en 1, 2 ou 3 chambres.'],
      ['Quand Ayi sera-t-il disponible ?', "À partir de février 2027. Laissez-nous votre numéro ou votre e-mail sur la page d'Ayi, et nous vous prévenons dès l'ouverture des réservations. Wabi-Sabi se réserve dès maintenant."],
      ["Vais-je partager l'appartement avec d'autres voyageurs ?", "Non. Quel que soit le format, l'appartement est rien que pour vous."],
      ["Comment être sûr que l'appartement ressemble aux photos ?", "Jose-Carlos y a passé 5 nuits et l'a trouvé « exactement comme sur les photos ». Laurette, elle aussi venue en 3 chambres, l'a trouvé « conforme à la description ». Tous nos avis se lisent sur notre profil Airbnb, avec notre statut Superhôte."],
      ['Et si le courant saute ?', "À Wabi-Sabi, un onduleur dédié garde le WiFi actif et des batteries externes rechargent vos téléphones. La lumière et la clim s'arrêtent le temps de la coupure : nous préférons vous le dire avant. Ayi a un générateur."],
      ['Comment réserver ?', "Vous choisissez ici le nombre de chambres, puis vous réservez et payez sur Airbnb. Les frais Airbnb s'affichent avant le paiement."],
    ],
  },
  fin: { titre: 'À Cotonou, on vous dira <em>« Kwabo »</em>.', texte: "Wabi-Sabi n'accueille qu'un groupe à la fois : si vos dates sont libres, c'est le moment de les réserver. Ayi ouvrira ses portes en février.", choisir: 'Choisir mon appartement', whatsapp: 'Écrire sur WhatsApp', alt: 'La terrasse de Wabi-Sabi au soleil' },
  pied: { slogan: 'Royauté africaine, confort contemporain. Deux appartements à Cotonou, au Bénin.', hote: 'Votre hôte', quartier: 'Le quartier', legal: 'Mentions légales', faq: 'Questions fréquentes' },
  barre: { accueil: ['Deux appartements', barrePrix.fr, 'Choisir'], wabi: ['Wabi-Sabi', barrePrix.fr, 'Réserver'], ayi: ['Ayi', 'à partir de février', 'Me prévenir'] },
  appart: {
    un: 'un appartement Maison Ayaba', combien: 'Combien de chambres ?', paiement: 'Vous réservez sur Airbnb, paiement protégé. Frais Airbnb en plus, affichés avant le paiement.',
    ouvre: 'À partir de février', ouvreTexte: "Un nouvel appartement ouvrira ses portes : 1, 2 ou 3 chambres, rien que pour vous. Laissez-nous votre nom et un contact, vous recevrez un message dès l'ouverture des réservations.", ouvreNote: 'Rien à payer maintenant. La réservation se fera sur Airbnb, comme pour Wabi-Sabi.',
    wabi: {
      titre: 'Wabi-Sabi — un appartement Maison Ayaba à Fidjrossè, Cotonou', description: "Grande terrasse, plage à 10 minutes à pied, une salle de bain par chambre et un WiFi actif pendant les coupures. À Fidjrossè, Cotonou, de 1 à 6 voyageurs, dès 60 € la nuit.",
      lieu: 'un appartement Maison Ayaba, à Fidjrossè', h2: 'Le matin sur la terrasse, la plage à 10 minutes à pied', nb: "À savoir avant de venir : l'appartement est au 1er étage, sans ascenseur. Pendant une coupure de courant, le WiFi reste actif, mais la lumière et la clim s'arrêtent.",
      faits: [['avion', "Transfert aéroport offert à l'arrivée : pas de taxi à chercher"], ['cle', 'Accueil en personne : on vous montre comment tout fonctionne'], ['lits', '1, 2 ou 3 chambres, une salle de bain pour chacune : pas de queue le matin'], ['terrasse', 'Grande terrasse, pour le café du matin et les fins de journée'], ['clim', 'Climatisation dans chaque pièce, pour bien dormir'], ['wifi', 'WiFi sur onduleur : vous restez joignable pendant les coupures'], ['mer', 'Plage de Fidjrossè à 10 minutes à pied'], ['linge', 'Lave-linge, pour partir avec moins de valises'], ['parking', "Stationnement gratuit devant l'immeuble"]],
      pieces: ['Le salon', 'La terrasse', 'La table et la cuisine', 'Chambre 1', 'Chambre 2', 'Chambre 3'],
      autre: ['Ayi ouvrira ses portes en février', 'Un ascenseur, un gardien, un générateur et une place de parking. 1 à 3 chambres.', 'Voir Ayi', "La salle à manger d'Ayi"],
    },
    ayi: {
      titre: 'Ayi — un appartement Maison Ayaba à Cotonou, dès février 2027', description: "Ayi, un appartement ocre et rouge terre à Cotonou, dans un immeuble gardé avec ascenseur, générateur et parking. 1, 2 ou 3 chambres, à partir de février 2027.",
      lieu: 'un appartement Maison Ayaba, à partir de février 2027', h2: "Les couleurs de la terre rouge, la tranquillité d'un immeuble gardé", nb: '',
      faits: [['avion', "Transfert aéroport offert à l'arrivée : pas de taxi à chercher"], ['cle', 'Accueil en personne : on vous montre comment tout fonctionne'], ['gardien', "Gardien dans l'immeuble"], ['ascenseur', "2e étage avec ascenseur : pas de valises à porter dans l'escalier"], ['courant', 'Générateur en cas de coupure'], ['lits', '1, 2 ou 3 chambres, une salle de bain et un bureau pour chacune'], ['clim', 'Climatisation dans chaque pièce, pour bien dormir'], ['parking', 'Place de parking pour une voiture'], ['linge', 'Lave-linge, pour partir avec moins de valises'], ['mer', 'Plage de Fidjrossè à 5 minutes en voiture']],
      pieces: ['Le salon', 'La table et la cuisine', 'Chambre 1 et sa salle de bain', 'Chambre 2 et sa salle de bain', 'Chambre 3 et sa salle de bain'],
      autre: ['Vous venez avant février ? Wabi-Sabi vous attend', 'Une grande terrasse et la plage à 10 minutes à pied. 1 à 3 chambres.', 'Voir Wabi-Sabi', 'La terrasse de Wabi-Sabi'],
    },
  },
  univers: {
    titre: "L'univers de Maison Ayaba, appartements à Cotonou", description: "Ayaba veut dire reine. Découvrez l'univers de Maison Ayaba : Ayi, la terre en fon, Wabi-Sabi, une invitation à ralentir, et Kwabo, notre façon de vous accueillir à Cotonou.",
    h1: 'Ayaba veut dire <em>reine</em>.', intro: "Dans nos appartements de Cotonou, nous vous recevons avec ces égards-là : un chauffeur à l'aéroport, un accueil en personne.",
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
    description: 'An apartment in Fidjrossè, Cotonou, just as you see it in the photos: A/C in every room, WiFi that stays on during outages, complimentary airport pick-up. From €60 a night.',
    h1: 'An apartment in Cotonou, <em>just like its photos</em>', bascule: {
      aria: 'Apartment',
      wabi: { texte: 'Coffee in the sun on the terrace, then a 10-minute walk to the beach.', faits: [['lits', '1, 2 or 3 bedrooms'], ['terrasse', 'Large terrace'], ['wifi', 'WiFi that stays on during outages'], ['avion', 'Complimentary airport pick-up']], photos: ['the living room', 'the terrace', 'a bedroom', 'the table', 'the kitchen'] },
      ayi: { texte: 'A new apartment is about to open its doors: earth-red walls, a guarded building.', faits: [['lits', '1, 2 or 3 bedrooms'], ['ascenseur', 'Elevator and guard'], ['courant', 'Generator during outages'], ['parking', 'Parking for one car']], photos: ['the dining room and its earth-red wall', 'the dining room from the side', 'the living room and its terracotta cushions', 'a bedroom with terracotta linen', 'the living room and its terracotta armchair'] },
    },
  },
  comparer: {
    titre: 'Wabi-Sabi or Ayi: which one is right for you?', disponible: 'Available', maintenant: 'now',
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
  formats: { titre: 'Pay only for the bedrooms you need', intro: `Book Wabi-Sabi with 1, 2 or 3 bedrooms. It's the same apartment, yours alone: the bedrooms you don't book stay closed. The 3-bedroom format is the most booked. Airbnb Superhost, ${note('en').v} from ${note('en').n} reviews.` },
  quartier: {
    titre: 'Fidjrossè, between the beach and the airport', intro: 'A quiet residential neighborhood in the west of Cotonou. Dinner, groceries, the ocean: you can walk to almost everything.',
    lignes: [['Beach, from Wabi-Sabi', '10-min walk'], ['Beach, from Ayi', '5-min drive'], ['Cotonou airport', '10-min drive'], ['Gym', '5-min walk'], ['Local food', 'right across the street'], ['Restaurants, cafés, supermarket', '10-min walk']],
    note: 'Unless stated otherwise, distances are from Wabi-Sabi.', plus: 'All about the neighborhood',
  },
  visite: {
    titre: 'Look around before you come', aria: 'Room',
    salon: 'living room', // pour décrire les photos de salon ailleurs sur le site
    pieces: [
      { nom: 'Table', wabi: ['wabi-repas', 'A round table in the light'], ayi: ['ayi-rouge', 'A large table, an earth-red wall'] },
      { nom: 'Living room', wabi: ['wabi-salon3', 'White walls, pale wood, a tall plant'], ayi: ['ayi-salon2', 'Ochre walls, terracotta cushions'] },
      { nom: 'Kitchen', wabi: ['wabi-cuisine', 'Pale wood and a white worktop'], ayi: ['ayi-cuisine', 'Brown wood, black sink, washing machine'] },
      { nom: 'Bedrooms', wabi: ['wabi-ch1', 'A wood wall behind the bed'], ayi: ['ayi-ch3b', 'Pale bed, wooden headboard'] },
      { nom: 'Bathrooms', wabi: ['wabi-sdb', 'One per bedroom: no morning queue'], ayi: ['ayi-sdb2', 'One per bedroom, open shower'] },
    ],
  },
  kwabo: {
    titre: 'You land, we take it from there', intro: '“Kwabo” means welcome in Fon. It is also the name of our welcome, the same in both apartments.', alt: 'The hanging chair on the Wabi-Sabi terrace',
    etapes: [['Before your flight', 'A message to agree on your arrival time and answer your questions. You leave home knowing what to expect.'], ['At the airport', 'No taxi to find, no fare to negotiate: the ride to the apartment is complimentary and arranged for you.'], ['At the door', 'We welcome you in person and show you how everything works.'], ['During your stay', 'Complimentary cleaning every 3 to 4 days. A question, even at night? Our team answers.']],
  },
  avis: {
    titre: `Airbnb Superhost, ${note('en').v} from ${note('en').n} reviews`, intro: 'They had seen the photos, just like you. Here is what they found at Wabi-Sabi. At Ayi, you will have the same team and the same welcome.', profil: 'See our Airbnb profile',
    liste: [
      ['“If you see this apartment is available, you should absolutely book it. […] This apartment is one of the best Airbnbs I have ever stayed in.”', 'Benjamin, Airbnb review'],
      ['“[…] you feel right at home. This apartment is well above the general standard of apartments offered in Cotonou.”', 'Frantz, Paris'],
      ['“The apartment was clean, cozy, and well equipped, exactly as shown in the pictures.”', 'Jose-Carlos, Silver Spring, Maryland'],
    ],
  },
  faq: {
    titre: 'What you want to know before booking', toutes: 'All questions',
    liste: [
      ["What's the difference between the two apartments?", 'Ayi is on the 2nd floor with an elevator, a guard, a generator and a parking space. Wabi-Sabi is on the 1st floor (one flight up) without an elevator, with a large terrace, and closer to the beach: a 10-minute walk, or a 5-minute drive from Ayi. Everything else is the same: air conditioning in every room, a washing machine, an equipped kitchen and WiFi. Both can be booked with 1, 2 or 3 bedrooms.'],
      ['When will Ayi be available?', 'From February 2027. Leave your number or email on the Ayi page and we will tell you as soon as bookings open. Wabi-Sabi can be booked now.'],
      ['Will I share the apartment with other guests?', 'No. Whichever format you book, the apartment is yours alone.'],
      ['How can I be sure the apartment looks like the photos?', 'Jose-Carlos spent 5 nights here and found it “exactly as shown in the pictures”. Laurette, who also booked 3 bedrooms, found it “exactly as described”. You can read all our reviews on our Airbnb profile, along with our Superhost status.'],
      ['What if the power goes out?', "At Wabi-Sabi, a dedicated battery backup keeps the WiFi on, and power banks recharge your phones. The lights and A/C stop for the duration of the outage: we'd rather tell you now. Ayi has a generator."],
      ['How do I book?', 'You choose the number of bedrooms here, then book and pay on Airbnb. Airbnb fees are shown before you pay.'],
    ],
  },
  fin: { titre: 'In Cotonou, you will hear <em>“Kwabo”</em>.', texte: 'Wabi-Sabi hosts one group at a time: if your dates are free, now is the time to book them. Ayi opens its doors in February.', choisir: 'Choose my apartment', whatsapp: 'Message us on WhatsApp', alt: 'The Wabi-Sabi terrace in the sun' },
  pied: { slogan: 'African royalty, contemporary comfort. Two apartments in Cotonou, Benin.', hote: 'Your host', quartier: 'The area', legal: 'Legal notice', faq: 'FAQ' },
  barre: { accueil: ['Two apartments', barrePrix.en, 'Choose'], wabi: ['Wabi-Sabi', barrePrix.en, 'Book'], ayi: ['Ayi', 'from February', 'Tell me'] },
  appart: {
    un: 'a Maison Ayaba apartment', combien: 'How many bedrooms?', paiement: 'You book on Airbnb, with protected payment. Airbnb fees are added and shown before you pay.',
    ouvre: 'From February', ouvreTexte: 'A new apartment is about to open its doors: 1, 2 or 3 bedrooms, yours alone. Leave us your name and a contact, and you will get a message as soon as bookings open.', ouvreNote: 'Nothing to pay now. You will book on Airbnb, as with Wabi-Sabi.',
    wabi: {
      titre: 'Wabi-Sabi — a Maison Ayaba apartment in Fidjrossè, Cotonou', description: 'A large terrace, the beach a 10-minute walk away, a bathroom for each bedroom and WiFi that stays on during outages. In Fidjrossè, Cotonou, for 1 to 6 guests, from €60 a night.',
      lieu: 'a Maison Ayaba apartment, in Fidjrossè', h2: 'Mornings on the terrace, the beach a 10-minute walk away', nb: 'Good to know before you come: the apartment is on the 1st floor (one flight up), with no elevator. During a power cut, the WiFi stays on, but the lights and A/C stop.',
      faits: [['avion', 'Complimentary airport pick-up: no taxi to find'], ['cle', 'In-person welcome: we show you how everything works'], ['lits', '1, 2 or 3 bedrooms, each with its own bathroom: no morning queue'], ['terrasse', 'Large terrace, for morning coffee and slow evenings'], ['clim', 'Air conditioning in every room, so you sleep well'], ['wifi', 'WiFi with battery backup: you stay reachable during outages'], ['mer', 'Fidjrossè beach, a 10-minute walk'], ['linge', 'Washing machine, so you can pack lighter'], ['parking', 'Free parking in front of the building']],
      pieces: ['The living room', 'The terrace', 'The table and kitchen', 'Bedroom 1', 'Bedroom 2', 'Bedroom 3'],
      autre: ['Ayi opens its doors in February', 'An elevator, a guard, a generator and a parking space. 1 to 3 bedrooms.', 'See Ayi', 'The dining room at Ayi'],
    },
    ayi: {
      titre: 'Ayi — a Maison Ayaba apartment in Cotonou, from February 2027', description: 'Ayi, an ochre and earth-red apartment in Cotonou, in a guarded building with an elevator, a generator and parking. 1, 2 or 3 bedrooms, from February 2027.',
      lieu: 'a Maison Ayaba apartment, from February 2027', h2: 'The colors of red earth, the peace of mind of a guarded building', nb: '',
      faits: [['avion', 'Complimentary airport pick-up: no taxi to find'], ['cle', 'In-person welcome: we show you how everything works'], ['gardien', 'Guard in the building'], ['ascenseur', '2nd floor with elevator: no bags to haul up the stairs'], ['courant', 'Generator for power outages'], ['lits', '1, 2 or 3 bedrooms, each with a bathroom and a desk'], ['clim', 'Air conditioning in every room, so you sleep well'], ['parking', 'Parking space for one car'], ['linge', 'Washing machine, so you can pack lighter'], ['mer', 'Fidjrossè beach, a 5-minute drive']],
      pieces: ['The living room', 'The table and kitchen', 'Bedroom 1 and its bathroom', 'Bedroom 2 and its bathroom', 'Bedroom 3 and its bathroom'],
      autre: ['Coming before February? Wabi-Sabi is ready for you', 'A large terrace and the beach a 10-minute walk away. 1 to 3 bedrooms.', 'See Wabi-Sabi', 'The Wabi-Sabi terrace'],
    },
  },
  univers: {
    titre: 'The world of Maison Ayaba, apartments in Cotonou', description: 'Ayaba means queen. Discover the world of Maison Ayaba: Ayi, earth in Fon, Wabi-Sabi, an invitation to slow down, and Kwabo, the way we welcome you to Cotonou.',
    h1: 'Ayaba means <em>queen</em>.', intro: 'In our Cotonou apartments, that is how we receive you: a driver at the airport, a welcome in person.',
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
