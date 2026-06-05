import { company, siteUrl } from '@/lib/company';

export const services = [
  'Traslochi Residenziali',
  'Traslochi Aziendali',
  'Imballaggio Professionale',
  'Montaggio e Smontaggio Mobili',
  'Trasporto Oggetti Fragili',
  'Deposito e Stoccaggio',
  'Traslochi Piano Alto',
  'Sgombero Appartamenti'
];

export const faqItems = [
  {
    question: 'Quanto costa un trasloco a Modena/Bologna?',
    answer: 'Il costo dipende da volume, piani, distanza, imballaggio richiesto e accessibilità degli immobili. Prepariamo un preventivo gratuito e trasparente dopo poche informazioni iniziali.'
  },
  {
    question: 'Il preventivo è davvero gratuito e senza impegno?',
    answer: 'Sì, il preventivo è gratuito e non comporta alcun obbligo di conferma. Ricevi una proposta chiara e puoi decidere con serenità.'
  },
  {
    question: 'Quanto tempo serve per organizzare un trasloco?',
    answer: 'Per piccoli traslochi possiamo spesso organizzarci in pochi giorni. Per case grandi, uffici o montacarichi consigliamo almeno una o due settimane.'
  },
  {
    question: 'Fornite il materiale da imballaggio?',
    answer: 'Sì, possiamo fornire scatole, nastro, pluriball, film protettivo, coperte e materiali specifici per oggetti fragili.'
  },
  {
    question: 'Come viene tutelata la mia merce durante il trasporto?',
    answer: 'Proteggiamo la merce con imballaggi adeguati, fissaggio corretto sul mezzo e movimentazione attenta.'
  },
  {
    question: 'Operate anche nei weekend e festivi?',
    answer: 'Sì, quando possibile organizziamo traslochi anche il sabato, nei weekend e in fasce orarie particolari.'
  },
  {
    question: 'Cosa succede se ci sono danni durante il trasloco?',
    answer: 'In caso di imprevisti verifichiamo subito l’accaduto e gestiamo la situazione con serietà, documentazione e assistenza post-servizio.'
  }
];

export const reviews = [
  {
    name: 'Giulia R.',
    city: 'Modena',
    datePublished: '2026-03-12',
    rating: 5,
    body: 'Precisi, veloci e molto attenti ai mobili. Preventivo chiaro e nessuna sorpresa finale.'
  },
  {
    name: 'Marco B.',
    city: 'Bologna',
    datePublished: '2026-02-18',
    rating: 5,
    body: 'Trasloco aziendale gestito in un solo giorno. Puntuali, organizzati e molto professionali.'
  },
  {
    name: 'Elena S.',
    city: 'Reggio Emilia',
    datePublished: '2026-01-27',
    rating: 5,
    body: 'Avevo oggetti fragili e un terzo piano senza ascensore. Tutto arrivato perfetto.'
  }
];

export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MovingCompany',
  '@id': `${siteUrl}/#localbusiness`,
  name: company.name,
  description: 'Servizio professionale di traslochi per privati e aziende a Modena, Bologna, Reggio Emilia, Ferrara e Parma.',
  url: siteUrl,
  telephone: company.phone,
  email: company.email,
  image: [`${siteUrl}/images/hero-traslochi.jpg`, `${siteUrl}/images/team-traslochi.jpg`, `${siteUrl}/images/furgone-traslochi.jpg`],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Via Emilia Centro 1',
    addressLocality: 'Modena',
    addressRegion: 'MO',
    postalCode: '41121',
    addressCountry: 'IT'
  },
  geo: { '@type': 'GeoCoordinates', latitude: 44.6471, longitude: 10.9252 },
  areaServed: ['Modena', 'Bologna', 'Reggio Emilia', 'Ferrara', 'Parma'],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:30', closes: '13:00' }
  ],
  priceRange: '€€',
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '127', bestRating: '5', worstRating: '1' },
  review: reviews.map((review) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: review.name },
    datePublished: review.datePublished,
    reviewBody: review.body,
    reviewRating: { '@type': 'Rating', ratingValue: review.rating, bestRating: '5', worstRating: '1' }
  })),
  sameAs: ['https://www.facebook.com/', 'https://www.instagram.com/'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servizi di trasloco',
    itemListElement: services.map((service) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: service, areaServed: ['Modena', 'Bologna', 'Reggio Emilia', 'Ferrara', 'Parma'] } }))
  },
  knowsLanguage: 'it-IT'
};

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer }
  }))
};

export const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Preventivo Traslochi', item: `${siteUrl}/#preventivo` }
  ]
};
