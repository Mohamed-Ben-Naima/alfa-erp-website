// ─────────────────────────────────────────────────────────────────────────────
// Everything the team will want to change lives here: version, download link,
// contacts, prices, team. Values marked TODO are placeholders — replace them
// before announcing the site.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  url: 'https://alfa-erp-website-0wgx.onrender.com', // TODO: replace with the final domain once it is set on Render
  name: 'Alfa ERP',
  publisher: 'Alfa Computers & Consulting',
  city: 'Mahdia, Tunisie',
  locality: 'Mahdia',
  region: 'Gouvernorat de Mahdia',
  country: 'TN',
  // Google Search Console, "Balise HTML" method: paste only the content="..." value. Empty = no tag.
  // No script, no cookie: the legal page stays accurate.
  googleVerification: '3HUIRaVNcGl_Ixhz166m8dyjsZDvLQlQ4A8IWDLIKC4',
};

export const release = {
  version: '0.3.6',
  date: '2026-12',
  sizeLabel: '91,8 Mo',
  // SHA-256 of the published AlfaErp-Setup.exe, shown on /telecharger so users can check the file.
  // 0.3.6 : the exact file built on 11/12/2026 (installer/Output/AlfaErp-Setup-0.3.6.exe). Publish that
  // file, not a rebuild — the whole point of the fingerprint is that it names one artefact.
  sha256: '9922AFAFF3519F3D44A632A86811B744D166288F79911A5B1C490416394FD7B5',
  // Installer is hosted on GitHub Releases, never committed to the repo.
  downloadUrl:
    'https://github.com/Mohamed-Ben-Naima/alfa-erp-website/releases/latest/download/AlfaErp-Setup.exe',
  requirements: 'Windows 11 recommandé (Windows 10 accepté, non garanti), 64 bits',
};

export const contact = {
  // International format without + or spaces, used to build wa.me links.
  whatsapp: '21625577542',
  phoneDisplay: '+216 25 577 542',
  phoneHref: '+21625577542',
  // Second line: Ferid HELALI, CEO. The Entreprise purchase button opens WhatsApp with him.
  ceo: { name: 'Ferid HELALI', role: 'CEO', whatsapp: '21622457916', phoneDisplay: '+216 22 457 916', phoneHref: '+21622457916' },
  email: '', // TODO: public contact e-mail (hidden on the site while empty)
  hours: 'Du lundi au vendredi, 9 h – 17 h',
};

export function whatsappLink(message: string, number: string = contact.whatsapp): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const messages = {
  general: "Bonjour, je souhaite en savoir plus sur Alfa ERP pour mon entreprise.",
  demo: "Bonjour, j'aimerais une démonstration d'Alfa ERP.",
  solo: "Bonjour, je souhaite acheter Alfa ERP Solo. Comment se passe le paiement ?",
  enterprise: "Bonjour M. Helali, je souhaite acheter Alfa ERP Entreprise (jusqu'à 5 postes). Pouvez-vous me rappeler ?",
  buy: "Bonjour, je souhaite acheter Alfa ERP. Quelle formule me conseillez-vous ?",
  install: "Bonjour, j'ai besoin d'aide pour installer Alfa ERP.",
  sendLink: "Bonjour, pouvez-vous m'envoyer le lien de téléchargement d'Alfa ERP pour l'installer sur mon PC ?",
  einvoice: "Bonjour, prévenez-moi quand la facture électronique El Fatoora sera disponible dans Alfa ERP.",
};

// Prices in DT HT. Set `price` to null to show "Sur devis" instead of a figure.
export const video = {
  src: '/media/alfa-erp-demo.mp4',
  poster: '/media/alfa-erp-demo-poster.jpg',
  captions: '/media/alfa-erp-demo.vtt',
  durationIso: 'PT2M5S',
  uploadDate: '2026-11-23',
  // Chapter starts in seconds, matching the scene cuts of the rendered video.
  chapters: [
    { t: 9, label: '0:09', title: 'Le tableau de bord' },
    { t: 21, label: '0:21', title: 'Créer un devis' },
    { t: 42, label: '0:42', title: 'Bon de commande, bon de livraison' },
    { t: 64, label: '1:04', title: 'La facture validée et comptabilisée' },
    { t: 89, label: '1:29', title: "L'écriture au journal des ventes" },
    { t: 104, label: '1:44', title: 'Stock et balance âgée' },
  ],
};

export const plans = [
  {
    id: 'solo',
    name: 'Solo',
    tagline: 'Pour un commerce ou un cabinet, sur un seul poste.',
    price: 1200 as number | null,
    priceNote: 'HT, licence à vie',
    software: [
      'Un poste Windows, base de données intégrée',
      'Ventes, achats, stock, encaissements',
      'Comptabilité et déclaration de TVA',
      'Plusieurs sociétés sur le même PC',
      'Sauvegardes signées et vérifiées',
    ],
    service: [
      'Installation à distance sous 48 h',
      'Articles, clients, fournisseurs et stock saisis avec vous',
      'Support gratuit 12 mois, réponse le jour ouvré même',
      'Toutes les mises à jour',
    ],
    message: 'solo' as const,
    contact: 'team' as 'team' | 'ceo',
    ctaNote: 'Clé envoyée dès le paiement reçu.',
  },
  {
    id: 'entreprise',
    name: 'Entreprise',
    tagline: "Pour une équipe : jusqu'à 5 postes, un serveur, des droits par métier.",
    price: 2400 as number | null,
    priceNote: 'HT, licence à vie',
    software: [
      "Tout Solo, en réseau jusqu'à 5 postes",
      'Serveur PostgreSQL dans vos locaux',
      'Rôles : caissier, magasinier, comptable…',
      'Droits par module et séparation des tâches',
    ],
    service: [
      'Installation sur site et formation',
      'Articles, clients, fournisseurs et stock saisis avec vous',
      'Support gratuit 12 mois, réponse le jour ouvré même',
      'Toutes les mises à jour',
    ],
    message: 'enterprise' as const,
    contact: 'ceo' as 'team' | 'ceo',
    ctaNote: 'Avec Ferid HELALI, notre CEO.',
    featured: true,
  },
];

export const team = [
  {
    name: 'Ferid HELALI',
    role: "CEO d'Alfa Computers & Consulting",
    line: '', // TODO: one sentence in Ferid's own words (hidden while empty)
    photo: '/team/ferid.webp', // TODO: add the photo (square, ≥ 400 px); a monogram shows until then
    linkedin: '', // optional
  },
  {
    name: 'Mohamed Ben Naima',
    role: "Auteur d'Alfa ERP", // TODO: Mohamed's title, in his words
    line: '', // TODO: one sentence in Mohamed's own words (hidden while empty)
    photo: '/team/mohamed.webp', // TODO: add the photo (square, ≥ 400 px)
    linkedin: '', // optional
  },
];
