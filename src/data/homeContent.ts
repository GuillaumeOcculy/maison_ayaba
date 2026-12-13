import type { Locale } from '../i18n/utils';

// Textes de la page d'accueil (refonte décembre 2026).
// Règles : pas de gardien, arrivée accueillie en personne (pas autonome),
// transfert aéroport « offert / organisé », aucune preuve sociale inventée.

export const homeContent = {
  fr: {
    nav: {
      apartments: 'Appartements',
      photos: 'Photos',
      quartier: 'Le quartier',
      reviews: 'Avis',
      faq: 'Questions',
      book: 'Réserver',
    },
    hero: {
      titleStart: 'Votre appartement à Cotonou, ',
      titleEm: 'sans mauvaise surprise',
      titleEnd: '',
      subtitle:
        "L'appartement que vous réservez est celui que vous trouvez. À Fidjrossè, à 10 minutes à pied de la plage : une salle de bain par chambre, la climatisation dans chaque pièce et un WiFi qui tient pendant les coupures.",
      primaryCta: 'Choisir mon appartement',
      secondaryCta: 'Voir les photos',
      facts: 'De 1 à 6 voyageurs · dès 60 € la nuit · transfert aéroport offert',
      place: 'Fidjrossè · Cotonou · Bénin',
      imageAlt: "Le salon lumineux de l'appartement Wabi-Sabi à Fidjrossè, Cotonou",
    },
    trust: {
      aria: 'Ce qui est compris',
      items: [
        { icon: 'wifi', title: 'WiFi sur onduleur', text: 'actif pendant les coupures' },
        { icon: 'clim', title: 'Clim dans chaque pièce', text: 'salon et chambres' },
        { icon: 'plane', title: 'Transfert aéroport', text: 'offert et organisé' },
        { icon: 'sea', title: 'Plage à 10 min', text: 'à pied' },
      ],
    },
    cards: {
      eyebrow: 'Wabi-Sabi — un appartement Maison Ayaba',
      lead:
        "Un seul appartement, un seul groupe à la fois. Quand vos dates sont réservées dans un format, elles ne sont plus disponibles dans les deux autres. Chaque chambre a sa salle de bain, et les chambres non réservées restent fermées : personne d'autre ne séjourne chez vous.",
      note: 'Réservation et paiement sécurisés sur Airbnb. Une question avant de réserver ?',
      noteLink: 'Écrivez-nous sur WhatsApp',
    },
    gallery: {
      eyebrow: 'En images',
      title: 'Entrez, vous êtes chez vous',
      lead:
        "Des pièces lumineuses, du mobilier en bois fait par des artisans béninois et des salles de bain à l'italienne. Les photos montrent l'appartement complet, en 3 chambres. En 1 ou 2 chambres, les pièces de vie sont les mêmes, rien que pour vous, et les chambres non réservées restent fermées.",
      all: (n: number) => `Voir les ${n} photos`,
    },
    kwabo: {
      eyebrow: 'Le protocole Kwabo',
      titleStart: '« Kwabo » veut dire ',
      titleEm: 'bienvenue',
      titleEnd: ' en fon',
      lead:
        "Arriver dans une ville qu'on ne connaît pas, c'est la partie la plus stressante du voyage. Alors on s'en occupe avant même que vous atterrissiez.",
      imageAlt: 'La terrasse, avec son fauteuil suspendu en rotin et ses coussins terracotta',
      steps: [
        { title: 'Avant votre arrivée', text: "Un message pour tout préparer ensemble : horaire du vol, conseils, questions pratiques." },
        { title: "Le transfert et l'accueil", text: "Transfert depuis l'aéroport offert et organisé. À l'appartement, quelqu'un vous accueille en personne et vous installe." },
        { title: 'Les petites attentions', text: "Café en dosettes à disposition, batteries externes dans les chambres, parapluies, modes d'emploi des appareils." },
        { title: 'Pendant votre séjour', text: "Ménage offert tous les 3 à 4 jours. Lave-linge à disposition, pratique pour les longs séjours, et télévision avec chaînes internationales. Le tout sans supplément." },
      ],
    },
    quartier: {
      eyebrow: 'Le quartier',
      title: "Fidjrossè, entre la plage et l'aéroport",
      lead:
        "Un quartier résidentiel et calme de l'ouest de Cotonou, à deux pas du Lycée international français. Tout se fait à pied, y compris la plage, à 10 minutes.",
      imageAlt: 'Cocotiers sur le sable de la plage de Fidjrossè',
      caption: 'La plage de Fidjrossè, à 10 minutes à pied. Photo : Belsun, CC BY 3.0, via Wikimedia Commons.',
      distances: [
        { label: 'Aéroport de Cotonou', value: '10 min en voiture' },
        { label: 'Plage de Fidjrossè', value: '10 min à pied' },
        { label: 'Salle de sport', value: '5 min à pied' },
        { label: 'Cuisine locale', value: 'juste en face' },
        { label: 'Restaurants, cafés, supermarché', value: '10 min à pied' },
      ],
      cta: 'Découvrir le quartier',
      href: '/fr/fidjrosse-cotonou/',
    },
    reviews: {
      eyebrow: 'Avis vérifiés Airbnb',
      title: 'Ce que disent nos voyageurs',
      superhost: 'Superhôte Airbnb',
      reviewsWord: 'avis',
      origins: 'Voyageurs venus de Lagos, Paris, Abidjan, Bruxelles…',
      all: (n: number) => `Lire les ${n} avis sur Airbnb`,
    },
    faq: {
      eyebrow: 'Avant de réserver',
      title: 'Vos questions',
      lead: "Les réponses aux questions qu'on nous pose le plus souvent.",
      all: 'Toutes les questions',
      href: '/fr/faq/',
    },
    final: {
      title: 'Prêt pour Cotonou ?',
      text: "Choisissez votre format et réservez en quelques minutes. Le transfert depuis l'aéroport est organisé avant votre arrivée.",
      cta: 'Choisir mon appartement',
      whatsapp: 'Une question ? WhatsApp',
    },
  },
  en: {
    nav: {
      apartments: 'Apartments',
      photos: 'Photos',
      quartier: 'The neighborhood',
      reviews: 'Reviews',
      faq: 'Questions',
      book: 'Book',
    },
    hero: {
      titleStart: 'Your apartment in Cotonou, ',
      titleEm: 'no nasty surprises',
      titleEnd: '',
      subtitle:
        'The apartment you book is the one you find. In Fidjrossè, a 10-minute walk from the beach: a bathroom for each bedroom, air conditioning in every room and WiFi that holds through power cuts.',
      primaryCta: 'Choose my apartment',
      secondaryCta: 'See the photos',
      facts: '1 to 6 guests · from €60 a night · complimentary airport transfer',
      place: 'Fidjrossè · Cotonou · Benin',
      imageAlt: 'The bright living room of the Wabi-Sabi apartment in Fidjrossè, Cotonou',
    },
    trust: {
      aria: "What's included",
      items: [
        { icon: 'wifi', title: 'WiFi on a UPS', text: 'stays on during power cuts' },
        { icon: 'clim', title: 'A/C in every room', text: 'living room and bedrooms' },
        { icon: 'plane', title: 'Airport transfer', text: 'complimentary and arranged' },
        { icon: 'sea', title: 'Beach 10 min away', text: 'on foot' },
      ],
    },
    cards: {
      eyebrow: 'Wabi-Sabi — a Maison Ayaba apartment',
      lead:
        'One apartment, one group at a time. Once your dates are booked in one format, they are no longer available in the other two. Each bedroom has its own bathroom, and bedrooms you do not book stay closed: no one else stays in your home.',
      note: 'Secure booking and payment on Airbnb. A question before you book?',
      noteLink: 'Message us on WhatsApp',
    },
    gallery: {
      eyebrow: 'In pictures',
      title: 'Come in, make yourself at home',
      lead:
        'Bright rooms, wooden furniture made by Beninese craftsmen and walk-in showers. The photos show the full apartment, with 3 bedrooms. With 1 or 2 bedrooms, the living spaces are the same, yours alone, and the bedrooms you do not book stay closed.',
      all: (n: number) => `See all ${n} photos`,
    },
    kwabo: {
      eyebrow: 'The Kwabo protocol',
      titleStart: '“Kwabo” means ',
      titleEm: 'welcome',
      titleEnd: ' in Fon',
      lead:
        "Arriving in a city you don't know is the most stressful part of a trip. So we take care of it before you even land.",
      imageAlt: 'The terrace, with its hanging rattan chair and terracotta cushions',
      steps: [
        { title: 'Before you arrive', text: 'A message to prepare everything together: flight time, tips, practical questions.' },
        { title: 'Transfer and welcome', text: 'Complimentary airport transfer, arranged for you. At the apartment, someone welcomes you in person and settles you in.' },
        { title: 'Little touches', text: 'Coffee pods ready in the kitchen, power banks in the bedrooms, umbrellas, instructions for every appliance.' },
        { title: 'During your stay', text: 'Complimentary cleaning every 3 to 4 days. A washing machine to use, handy for longer stays, and a TV with international channels. All at no extra cost.' },
      ],
    },
    quartier: {
      eyebrow: 'The neighborhood',
      title: 'Fidjrossè, between the beach and the airport',
      lead:
        'A calm residential area in west Cotonou, steps from the Lycée International Français. Everything is within walking distance, including the beach, 10 minutes away.',
      imageAlt: 'Coconut palms on the sand of Fidjrossè beach',
      caption: 'Fidjrossè beach, a 10-minute walk away. Photo: Belsun, CC BY 3.0, via Wikimedia Commons.',
      distances: [
        { label: 'Cotonou airport', value: '10 min by car' },
        { label: 'Fidjrossè beach', value: '10 min on foot' },
        { label: 'Gym', value: '5 min on foot' },
        { label: 'Local food', value: 'right across the street' },
        { label: 'Restaurants, cafés, supermarket', value: '10 min on foot' },
      ],
      cta: 'Discover the neighborhood',
      href: '/en/fidjrosse-cotonou/',
    },
    reviews: {
      eyebrow: 'Verified Airbnb reviews',
      title: 'What our guests say',
      superhost: 'Airbnb Superhost',
      reviewsWord: 'reviews',
      origins: 'Guests from Lagos, Paris, Abidjan, Brussels…',
      all: (n: number) => `Read all ${n} reviews on Airbnb`,
    },
    faq: {
      eyebrow: 'Before you book',
      title: 'Your questions',
      lead: 'Answers to the questions we are asked most often.',
      all: 'All questions',
      href: '/en/faq/',
    },
    final: {
      title: 'Ready for Cotonou?',
      text: 'Choose your format and book in a few minutes. Your airport transfer is arranged before you arrive.',
      cta: 'Choose my apartment',
      whatsapp: 'A question? WhatsApp',
    },
  },
} satisfies Record<Locale, unknown>;

/** Avis court placé entre les prix et les photos (accueil) et sous le bloc « problème » de la landing « sans surprise ». Extrait fidèle. */
export const photosQuote: { author: string; text: Record<Locale, string> } = {
  author: 'Jose-Carlos',
  text: {
    fr: "L'appartement était propre, confortable et bien équipé, exactement comme sur les photos.",
    en: 'The apartment was clean, cozy, and well equipped, exactly as shown in the pictures.',
  },
};

/** Extraits fidèles (coupés, jamais réécrits) des avis mis en avant sur l'accueil. */
export const featuredReviewExcerpts: Record<string, Record<Locale, string>> = {
  Frantz: {
    fr: "Logement extrêmement bien situé […], impeccable, avec une décoration épurée et des meubles valorisant le savoir-faire béninois. […] Cet appartement dépasse très largement le niveau global des appartements proposés à Cotonou.",
    en: 'Exceptionally well located […], spotless, with understated decor and furniture that showcases Beninese craftsmanship. […] This apartment is well above the general standard of apartments offered in Cotonou.',
  },
  Ore: {
    fr: "Il était clair que les gestionnaires avaient beaucoup réfléchi au confort des voyageurs : batteries externes dans les chambres, parapluies, tapis d'exercice […]. L'appartement est également à deux pas de la plage, ce qui est vraiment la cerise sur le gâteau.",
    en: "It was clear the managers had put a lot of thought into guests' comfort: power banks in the bedrooms, umbrellas, exercise mats […]. The apartment is also a stone's throw from the beach, which is really the icing on the cake.",
  },
  Benjamin: {
    fr: "Si vous voyez que cet appartement est disponible, vous devriez absolument le réserver. […] Cet appartement est l'un des meilleurs Airbnb dans lesquels j'ai jamais séjourné. Emplacement idéal pour les restaurants, les bars et la plage.",
    en: "If you see this apartment is available, you should absolutely book it. […] This apartment is one of the best Airbnbs I have ever stayed in. Ideal location for restaurants, bars and the beach.",
  },
};
