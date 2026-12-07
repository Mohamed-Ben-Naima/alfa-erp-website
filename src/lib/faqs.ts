// Shared by the FAQ section and its FAQPage structured data.
// Grouped by where the visitor is: buying, trying, checking taxes and features, protecting data.
// Answers may contain simple inline HTML (links, <strong>).
export interface Faq { q: string; a: string }
export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    "title": "Acheter et démarrer",
    "items": [
      {
        "q": "Comment acheter Alfa ERP ?",
        "a": "Essayez-le d'abord, gratuitement. Choisissez ensuite Solo ou Entreprise et payez une seule fois, en espèces ou par virement : votre facture vous est remise. Votre clé de licence vous est envoyée dès le paiement reçu. Elle s'active dans « À propos », sans internet, et votre essai est conservé. <a href=\"/#acheter\">Voir les 5 étapes</a>."
      },
      {
        "q": "Qu'est-ce qui est inclus après l'achat ?",
        "a": "Solo s'installe à distance sous 48 h ; Entreprise s'installe sur site, avec une formation. Nous saisissons avec vous vos articles, clients, fournisseurs et votre stock de départ. Ensuite, le support est gratuit pendant 12 mois, par WhatsApp et par téléphone, avec une réponse le jour ouvré même. Toutes les mises à jour sont incluses. Autres prestations sur devis."
      },
      {
        "q": "Quelle garantie avez-vous ?",
        "a": "Vous testez tout le logiciel avant de payer, sans limite de durée. Après l'achat, un défaut constaté dans le logiciel est corrigé gratuitement."
      },
      {
        "q": "Je travaille sur Excel ou un autre logiciel. Comment démarrer avec mes données ?",
        "a": "À l'installation, nous saisissons avec vous vos articles, vos clients et vos fournisseurs, ainsi que votre inventaire de départ. Vous démarrez avec un dossier propre et vérifié."
      }
    ]
  },
  {
    "title": "L'essai et l'installation",
    "items": [
      {
        "q": "Que contient la version d'essai ? Est-elle limitée ?",
        "a": "Elle contient tout le logiciel. Au premier lancement, cliquez sur « Essayer en mode Démo » : une société d'exemple est créée avec clients, fournisseurs, articles, factures et écritures. Un bandeau rappelle que vous êtes en démo. Quand vous activez votre licence, rien n'est perdu."
      },
      {
        "q": "Quelle configuration faut-il ?",
        "a": "Un PC sous Windows 10 ou Windows 11, 64 bits. Pour plusieurs postes (édition Entreprise), un PC ou un serveur de votre réseau accueille la base de données PostgreSQL ; nous l'installons sur place."
      },
      {
        "q": "Windows affiche un avertissement pendant l'installation. Est-ce normal ?",
        "a": "Oui. Windows SmartScreen prévient pour tout logiciel récent qu'il ne connaît pas encore. Cliquez sur « Informations complémentaires », puis « Exécuter quand même ». Téléchargez Alfa ERP uniquement depuis ce site. <a href=\"/telecharger#installer\">Voir le guide d'installation</a>."
      },
      {
        "q": "Comment passer de la démo à ma propre société ?",
        "a": "Activez votre licence depuis « À propos ». Ensuite, deux choix : créez votre société avec Fichier, puis « Nouvelle entreprise… » (elle démarre vide), ou effacez tout l'essai avec Administration, Maintenance, « Repartir de zéro ». Une sauvegarde vérifiée est faite d'abord, et les données de démonstration sont mises de côté : rien n'est supprimé. En mode démo, la remise à zéro est possible deux fois par poste."
      }
    ]
  },
  {
    "title": "Fiscalité et fonctions",
    "items": [
      {
        "q": "Alfa ERP respecte-t-il la fiscalité tunisienne ?",
        "a": "Il est conçu pour : TVA à 19, 13 et 7 %, TVA sur les encaissements, matricule fiscal sur les factures, plan comptable tunisien et dinar à trois décimales. Ces paramètres restent modifiables. Comme pour tout logiciel, faites valider vos réglages par votre expert-comptable."
      },
      {
        "q": "Et le timbre fiscal et la retenue à la source ?",
        "a": "Le timbre fiscal (1 DT) et la retenue à la source (1,5 %) sont déjà paramétrés dans Alfa ERP. Leur calcul automatique sur la facture arrive dans une prochaine mise à jour, gratuite pour tous les clients."
      },
      {
        "q": "Puis-je gérer plusieurs sociétés ?",
        "a": "Oui. Chaque société a son propre dossier, avec sa comptabilité, son stock et ses numéros de facture. Vous passez de l'une à l'autre depuis le même poste."
      }
    ]
  },
  {
    "title": "Vos données",
    "items": [
      {
        "q": "Faut-il une connexion internet ?",
        "a": "Non. Alfa ERP s'installe et fonctionne sur votre PC, sans internet. L'activation de la licence se fait aussi hors ligne, avec votre numéro de série."
      },
      {
        "q": "Où sont stockées mes données ?",
        "a": "Chez vous : sur votre PC avec l'édition Solo, sur un serveur dans vos locaux avec l'édition Entreprise. Elles ne partent sur aucun serveur externe, et nous n'y avons pas accès."
      },
      {
        "q": "Et si mon PC tombe en panne ?",
        "a": "Alfa ERP crée des sauvegardes signées, puis les vérifie en relisant la copie. Gardez-en une copie sur une clé USB ou un disque externe. Pour restaurer sur un autre PC, contactez-nous : la signature est liée au poste par défaut et se configure pour plusieurs postes."
      },
      {
        "q": "Et si je change de PC ?",
        "a": "Changement de PC sans racheter : on vous aide à transférer vos données."
      }
    ]
  }
];

export const faqs: Faq[] = faqGroups.flatMap((g) => g.items);
