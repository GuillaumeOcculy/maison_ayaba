import type { Locale } from '../i18n/utils';
import { airbnbRating, ratingLabel } from './siteConfig';
import { barrePrix } from './maison';

/**
 * Textes de la page des publicités (/fr/reserver-cotonou/ et /en/book-cotonou/).
 * Une version par publicité : le haut de page reprend la promesse de la pub.
 */
export type Version = 'securite' | 'trust' | 'airport' | 'wifi';

interface TextesVersion {
  h1: string; texte: string; alt: string;
  souci: [titre: string, texte: string, chute: string];
  avis?: { auteur: string; texte: string };
  liste?: { titre: string; points: [icone: string, texte: string][] };
  fin: string;
}
interface Textes {
  titre: string; description: string; bouton: string; superhote: string;
  combien: string; formats: [nombre: string, mot: string, chambres: string][]; nouvelOnglet: string; mention: string;
  ayi: string; faitsAria: string; faits: [icone: string, titre: string, texte: string][];
  preuve: string; frais: string; rassure: [icone: string, texte: string][]; complet: [titre: string, texte: string, lien: string];
  faqTitre: string; faq: [question: string, reponse: string][]; finTexte: string; finBouton: string; barre: [string, string, string]; pied: string;
  versions: Record<Version, TextesVersion>;
}

export const photoVersion: Record<Version, string> = { securite: 'wabi-salon3', trust: 'wabi-salon3', airport: 'wabi-terrasse2', wifi: 'wabi-ch1b' };

const n = airbnbRating.count;

export const annonce: Record<Locale, Textes> = {
  fr: {
    titre: 'Appartements à Cotonou, Fidjrossè — quartier calme, sans mauvaise surprise | Maison Ayaba',
    description: `Deux appartements à Fidjrossè, quartier résidentiel calme de Cotonou. Superhôte Airbnb, ${ratingLabel('fr')} sur ${n} avis, photos fidèles, climatisation, transfert aéroport offert à l'arrivée. Dès 60 € la nuit, paiement protégé par Airbnb.`,
    bouton: 'Voir les prix',
    superhote: `Superhôte Airbnb, ${ratingLabel('fr')} sur ${n} avis`,
    combien: 'Combien serez-vous ?',
    formats: [['1 à 2', 'voyageurs', '1 chambre'], ['3 à 4', 'voyageurs', '2 chambres'], ['5 à 6', 'voyageurs', '3 chambres']],
    nouvelOnglet: "(ouvre l'annonce Airbnb dans un nouvel onglet)",
    mention: 'Prix par nuit selon les dates, hors frais Airbnb. Vous réservez sur Airbnb, paiement protégé.',
    ayi: "Un nouvel appartement ouvrira ses portes, avec ascenseur, générateur et parking.",
    faitsAria: 'Ce qui est compris à Wabi-Sabi',
    faits: [['wifi', 'WiFi sur onduleur', 'actif pendant les coupures'], ['clim', 'Clim dans chaque pièce', 'salon et chambres'], ['avion', 'Transfert aéroport', "offert à l'arrivée"], ['mer', 'Plage à 10 minutes', 'à pied, depuis Wabi-Sabi']],
    preuve: 'Vous avez vu les photos. Eux y ont dormi.',
    frais: 'Frais Airbnb en plus, affichés avant le paiement.',
    rassure: [['avion', "Transfert aéroport offert à l'arrivée"], ['cle', 'Accueil en personne à votre arrivée'], ['courant', "Électricité comprise jusqu'à 20 kWh par jour"], ['gardien', 'Réservation et paiement sécurisés sur Airbnb']],
    complet: ['Vos dates sont déjà prises ?', 'Les trois formats partagent le même calendrier. Écrivez-nous : nous vous indiquons les dates libres les plus proches.', 'Écrire sur WhatsApp'],
    faqTitre: 'Avant de réserver',
    faq: [
      ["Comment être sûr que l'appartement ressemble aux photos ?", `Jose-Carlos y a passé 5 nuits et l'a trouvé « exactement comme sur les photos ». Nous avons le statut Superhôte, ${ratingLabel('fr')} sur ${n} avis, et votre paiement passe par Airbnb.`],
      ["Vais-je partager l'appartement ?", "Non. Quel que soit le format, l'appartement est rien que pour vous."],
      ['Quelle différence entre Wabi-Sabi et Ayi ?', 'Wabi-Sabi se réserve dès maintenant : 1er étage sans ascenseur, grande terrasse, plage à 10 minutes à pied. Ayi ouvre en février : 2e étage avec ascenseur, gardien, générateur et une place de parking, plage à 5 minutes en voiture. Climatisation dans chaque pièce, lave-linge et cuisine équipée dans les deux.'],
      ['Êtes-vous joignables une fois sur place ?', 'Oui. Olivia, votre contact, répond sur WhatsApp avant et pendant votre séjour.'],
      ['Et si le courant saute ?', "À Wabi-Sabi, le WiFi reste actif grâce à un onduleur dédié, et un relais le diffuse dans toutes les pièces. La lumière et la clim s'arrêtent le temps de la coupure. Ayi a un générateur."],
      ["Faut-il payer l'électricité en plus ?", "Non, pour un usage normal : 20 kWh par jour sont compris dans le prix, climatisation incluse. Seule une consommation excessive, par exemple la clim laissée en marche toute la journée en votre absence, donnerait lieu à un supplément pour le dépassement."],
      ['Le ménage est-il compris ?', "Oui, il est offert tous les 3 à 4 jours. Le lave-linge est à votre disposition et la télévision propose de nombreuses chaînes internationales, sans supplément."],
      ['Comment réserver ?', "Choisissez 1, 2 ou 3 chambres : un clic vous mène à l'annonce Airbnb correspondante, où vous réservez et payez."],
    ],
    finTexte: "Wabi-Sabi n'accueille qu'un groupe à la fois : si vos dates sont libres, c'est le moment de les réserver. Paiement protégé, équipe joignable avant et pendant votre séjour.",
    finBouton: 'Choisir mon appartement',
    barre: ['Wabi-Sabi', barrePrix.fr, 'Voir les prix'],
    pied: 'Fidjrossè, Cotonou, Bénin',
    versions: {
      securite: {
        h1: 'Cotonou en toute <em>sérénité</em>, même pour un premier séjour.',
        texte: 'Un quartier résidentiel réputé, à deux pas du Lycée International Français. Serrure connectée, coffre-fort, une équipe joignable à tout moment, y compris la nuit.',
        alt: 'Le salon lumineux de Wabi-Sabi, à Fidjrossè',
        souci: ['Première fois à Cotonou ? Vous voulez savoir où vous arrivez.', "Vous réservez de loin, peut-être pour votre premier séjour au Bénin. Le quartier est-il agréable à vivre ? L'endroit ressemble-t-il vraiment aux photos ? Et s'il y a un souci, y aura-t-il quelqu'un pour vous répondre ?", 'Votre séjour est trop précieux pour le jouer à pile ou face.'],
        avis: { auteur: 'Omilade', texte: '« Olivia est un ange ! Tellement gentille et serviable. Le quartier se fait très bien à pied, et il est aussi très calme et paisible. »' },
        fin: "Venez à Cotonou <em>l'esprit tranquille</em>.",
      },
      trust: {
        h1: "Réserver à Cotonou depuis l'étranger, sans <em>mauvaise surprise</em>.",
        texte: "Des avis vérifiés, une équipe qui répond, un appartement conforme aux photos. Climatisation dans chaque pièce, une salle de bain par chambre, transfert aéroport offert à l'arrivée.",
        alt: 'Le salon lumineux de Wabi-Sabi, à Fidjrossè',
        souci: ["Réserver de loin, c'est faire confiance à des photos.", "C'est joli, presque trop. Les photos sont-elles fidèles ? La clim fonctionne-t-elle vraiment ? Y aura-t-il des frais à l'arrivée ? Et s'il y a un souci, qui vous répond ?", 'Vous devez savoir exactement ce qui vous attend, avant de payer.'],
        avis: { auteur: 'Jose-Carlos', texte: "« L'appartement était propre, confortable et bien équipé, exactement comme sur les photos. »" },
        fin: 'Réservez en sachant <em>ce qui vous attend</em>.',
      },
      airport: {
        h1: 'Vous atterrissez à Cotonou. Un chauffeur <em>vous attend</em>.',
        texte: "Transfert de l'aéroport à l'appartement offert et organisé, accueil en personne, une équipe qui répond sur WhatsApp. Vous posez vos valises et vous êtes chez vous.",
        alt: 'Le fauteuil suspendu sur la terrasse de Wabi-Sabi',
        souci: ["Le moment le plus stressant, c'est l'arrivée.", "L'avion atterrit dans une ville que vous ne connaissez pas. Trouver un taxi fiable, négocier le prix, expliquer l'adresse, trouver la bonne porte : ce n'est pas comme ça que vous voulez commencer votre séjour.", "Votre arrivée s'organise avant même que vous ne décolliez."],
        avis: { auteur: 'Estelle', texte: "« Merci au chauffeur qui est venu nous chercher à l'aéroport, et l'hôte était vraiment disponible, réactif et à l'écoute. »" },
        fin: "Atterrissez <em>l'esprit tranquille</em>.",
      },
      wifi: {
        h1: 'À Cotonou, le courant saute. <em>Pas votre WiFi.</em>',
        texte: "À Wabi-Sabi, un onduleur dédié garde votre connexion active pendant les coupures. Un relais couvre toutes les pièces, jusqu'à la chambre la plus éloignée.",
        alt: 'Une chambre de Wabi-Sabi et son bureau',
        souci: ['Au Bénin, une coupure de courant peut couper votre journée de travail.', 'Vous devez rester joignable : vos réunions en visio, un dossier à envoyer, vos proches à appeler. Dans beaucoup de logements, la connexion tombe en même temps que le courant.', 'Votre connexion ne doit pas dépendre du réseau électrique.'],
        liste: { titre: 'Pour travailler à Wabi-Sabi', points: [['courant', 'Un onduleur dédié au WiFi, actif pendant les coupures'], ['wifi', 'Un relais dans toutes les pièces'], ['cable', 'Une prise Ethernet pour vos réunions en visio'], ['bureau', 'Un bureau dans la chambre, au calme']] },
        fin: 'Restez joignable, <em>même quand le courant saute</em>.',
      },
    },
  },
  en: {
    titre: 'Apartments in Cotonou, Fidjrossè — quiet neighborhood, no nasty surprises | Maison Ayaba',
    description: `Two apartments in Fidjrossè, a quiet residential area of Cotonou. Airbnb Superhost, ${ratingLabel('en')} from ${n} reviews, true-to-life photos, air conditioning, complimentary airport pick-up. From €60 a night, payment protected by Airbnb.`,
    bouton: 'See prices',
    superhote: `Airbnb Superhost, ${ratingLabel('en')} from ${n} reviews`,
    combien: 'How many of you?',
    formats: [['1 to 2', 'guests', '1 bedroom'], ['3 to 4', 'guests', '2 bedrooms'], ['5 to 6', 'guests', '3 bedrooms']],
    nouvelOnglet: '(opens the Airbnb listing in a new tab)',
    mention: 'Price per night depending on dates, before Airbnb fees. You book on Airbnb, with protected payment.',
    ayi: 'A new apartment is about to open its doors, with an elevator, a generator and parking.',
    faitsAria: 'Included at Wabi-Sabi',
    faits: [['wifi', 'WiFi with battery backup', 'stays on during power cuts'], ['clim', 'A/C in every room', 'living room and bedrooms'], ['avion', 'Airport pick-up', 'complimentary and arranged'], ['mer', 'Beach 10 minutes away', 'on foot, from Wabi-Sabi']],
    preuve: "You've seen the photos. They have slept here.",
    frais: 'Airbnb fees extra, shown before you pay.',
    rassure: [['avion', 'Complimentary airport pick-up, arranged for you'], ['cle', 'Welcomed in person when you arrive'], ['courant', 'Electricity included up to 20 kWh a day'], ['gardien', 'Secure booking and payment on Airbnb']],
    complet: ['Your dates already taken?', 'All three formats share one calendar. Message us and we will point you to the nearest free dates.', 'Message us on WhatsApp'],
    faqTitre: 'Before you book',
    faq: [
      ['How can I be sure the apartment looks like the photos?', `Jose-Carlos spent 5 nights here and found it “exactly as shown in the pictures”. We are Superhosts, rated ${ratingLabel('en')} from ${n} reviews, and your payment goes through Airbnb.`],
      ['Will I share the apartment?', 'No. Whichever format you choose, the apartment is yours alone.'],
      ['What is the difference between Wabi-Sabi and Ayi?', 'You can book Wabi-Sabi now: 1st floor with no elevator, a large terrace, a 10-minute walk from the beach. Ayi opens in February: 2nd floor with an elevator, a guard, a generator and a parking space, a 5-minute drive from the beach. Both have air conditioning in every room, a washing machine and an equipped kitchen.'],
      ["Are you reachable once I'm there?", 'Yes. Olivia, your contact, answers on WhatsApp before and during your stay.'],
      ['What if the power goes out?', 'At Wabi-Sabi, the WiFi stays on thanks to a dedicated inverter, and a repeater carries it to every room. The lights and A/C stop for the duration of the outage. Ayi has a generator.'],
      ['Do I have to pay extra for electricity?', "Not for normal use: 20 kWh a day are included in the price, air conditioning too. Only excessive use, for example leaving the A/C on all day while you're out, would add a charge for the excess."],
      ['Is cleaning included?', 'Yes, it is complimentary every 3 to 4 days. The washing machine is yours to use and the TV has many international channels, at no extra cost.'],
      ['How do I book?', 'Choose 1, 2 or 3 bedrooms: one click takes you to the matching Airbnb listing, where you book and pay.'],
    ],
    finTexte: 'Wabi-Sabi hosts one group at a time: if your dates are free, now is the time to book them. Protected payment, and a team you can reach before and during your stay.',
    finBouton: 'Choose my apartment',
    barre: ['Wabi-Sabi', barrePrix.en, 'See prices'],
    pied: 'Fidjrossè, Cotonou, Benin',
    versions: {
      securite: {
        h1: 'Cotonou with complete <em>peace of mind</em>, even on a first trip.',
        texte: 'A well-regarded residential area, steps from the Lycée International Français. Smart lock, a safe, a team you can reach at any time, day or night.',
        alt: 'The bright living room at Wabi-Sabi, in Fidjrossè',
        souci: ['First time in Cotonou? You want to know where you are landing.', "You're booking from afar, perhaps for your first stay in Benin. Is the neighborhood pleasant to live in? Does the place really look like the photos? And if something goes wrong, will someone be there to answer?", 'Your stay is too precious to leave to chance.'],
        avis: { auteur: 'Omilade', texte: "“The host Olivia is an angel! She was so kind and so helpful. The area is very walkable and it's also very quiet and peaceful.”" },
        fin: 'Come to Cotonou <em>with peace of mind</em>.',
      },
      trust: {
        h1: 'Book in Cotonou from abroad, with <em>no nasty surprises</em>.',
        texte: 'Verified reviews, a team that answers, an apartment true to the photos. Air conditioning in every room, a bathroom for each bedroom, complimentary airport pick-up.',
        alt: 'The bright living room at Wabi-Sabi, in Fidjrossè',
        souci: ['Booking from afar means trusting photos.', "It looks good, almost too good. Are the photos accurate? Does the air conditioning really work? Will there be fees on arrival? And if something goes wrong, who answers?", 'You should know exactly what awaits you before you pay.'],
        avis: { auteur: 'Jose-Carlos', texte: '“The apartment was clean, cozy, and well equipped, exactly as shown in the pictures.”' },
        fin: 'Book knowing <em>what awaits you</em>.',
      },
      airport: {
        h1: 'You land in Cotonou. A driver is <em>waiting for you</em>.',
        texte: "Complimentary airport pick-up arranged before you arrive, an in-person welcome, a team that answers on WhatsApp. You drop your bags and you're home.",
        alt: 'The hanging chair on the terrace at Wabi-Sabi',
        souci: ['The most stressful moment is the arrival.', "Your plane lands in a city you don't know. Finding a reliable taxi, negotiating the fare, explaining the address, finding the right door: that's not how you want to start your stay.", 'Your arrival is arranged before you even take off.'],
        avis: { auteur: 'Estelle', texte: '“Thanks to the driver who picked us up at the airport, and the host was truly available, responsive and attentive.”' },
        fin: 'Land <em>with peace of mind</em>.',
      },
      wifi: {
        h1: "In Cotonou, the power cuts out. <em>Your WiFi doesn't.</em>",
        texte: 'At Wabi-Sabi, a dedicated inverter keeps your connection on through outages. A repeater covers every room, down to the farthest bedroom.',
        alt: 'A bedroom at Wabi-Sabi and its desk',
        souci: ['In Benin, a power cut can cut your working day short.', 'You need to stay reachable: your video meetings, a file to send, family to call. In many places, the connection drops along with the power.', "Your connection shouldn't depend on the power grid."],
        liste: { titre: 'For working at Wabi-Sabi', points: [['courant', 'An inverter just for the WiFi, on during outages'], ['wifi', 'A repeater covering every room'], ['cable', 'An Ethernet connection for your video meetings'], ['bureau', 'A desk in the bedroom, in peace and quiet']] },
        fin: 'Stay reachable, <em>even when the power cuts out</em>.',
      },
    },
  },
};
