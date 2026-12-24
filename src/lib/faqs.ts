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
        "a": "Vous testez tout le logiciel avant de payer. Après l'achat, un défaut constaté dans le logiciel est corrigé gratuitement."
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
        "a": "Elle contient tout le logiciel. Au premier lancement, cliquez sur « Essayer en mode Démo » : une société d'exemple est créée avec clients, fournisseurs, articles, factures et écritures. Un bandeau rappelle que vous êtes en démo. La version actuelle ne limite pas la durée de l'essai. <strong>À partir de la prochaine version, il durera 30 jours</strong> : ensuite, vous ne pourrez plus valider de facture ni d'écriture sans licence, mais vos données resteront consultables et imprimables. Quand vous activez votre licence, rien n'est perdu."
      },
      {
        "q": "Quelle configuration faut-il ?",
        "a": "Un PC sous <strong>Windows 11</strong>, 64 bits, avec 4 Go de mémoire recommandés et un écran de 1366 × 768 ou plus. Sous Windows 10, Alfa ERP s'installe et fonctionne, mais Microsoft ne le suit plus depuis octobre 2025 : nous ne le garantissons pas. Pour plusieurs postes (édition Entreprise), un PC ou un serveur de votre réseau accueille la base de données PostgreSQL ; nous l'installons sur place."
      },
      {
        "q": "Windows affiche un avertissement pendant l'installation. Est-ce normal ?",
        "a": "Oui. <strong>Le programme d'installation n'est pas encore signé</strong> : un certificat de signature coûte cher, et c'est pourquoi nous publions son empreinte SHA-256 sur la page de téléchargement. Windows SmartScreen prévient donc pour un logiciel qu'il ne connaît pas encore. Cliquez sur « Informations complémentaires », puis « Exécuter quand même ». Téléchargez Alfa ERP uniquement depuis ce site, et comparez l'empreinte. <a href=\"/telecharger#installer\">Voir le guide d'installation</a>."
      },
      {
        "q": "Windows 11 refuse l'installation : « Contrôle intelligent des applications ». Que faire ?",
        "a": "Le <strong>Contrôle intelligent des applications</strong> de Windows 11 refuse, sans proposer « Exécuter quand même », les programmes qu'il ne connaît pas et qui ne sont pas signés — c'est le cas du nôtre. Il se désactive dans Sécurité Windows, « Contrôle des applications et du navigateur ». Selon la version de Windows, cette désactivation peut être définitive sur le poste ; il n'est de toute façon actif que sur un Windows 11 installé neuf. Si vous préférez, nous le faisons avec vous, à distance."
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
        "a": "Il est conçu pour : TVA à 19, 13 et 7 %, TVA sur les encaissements, le <strong>matricule fiscal de votre société</strong> sur les factures, plan comptable tunisien et dinar à trois décimales. Ces paramètres restent modifiables. Le matricule fiscal du client, lui, n'est pas encore repris sur la facture : il le sera dans la prochaine version. Comme pour tout logiciel, faites valider vos réglages par votre expert-comptable."
      },
      {
        "q": "Et le timbre fiscal et la retenue à la source ?",
        "a": "Le timbre fiscal (1 DT) et la retenue à la source (1,5 %, à partir de 1 000 DT) sont <strong>paramétrés</strong> dans Alfa ERP, avec leur taux et leur seuil. Ils ne sont <strong>pas encore appliqués automatiquement</strong> sur la facture : la ligne de retenue n'est pas encore écrite, et le net à payer se calcule à la main. <strong>La prochaine version les appliquera à la validation de la facture</strong>, avec le net à payer et l'écriture comptable. Les mises à jour sont gratuites."
      },
      {
        "q": "Puis-je gérer plusieurs sociétés ?",
        "a": "Oui. Chaque société a son propre dossier, avec sa comptabilité, son stock et ses numéros de facture. Vous passez de l'une à l'autre depuis le même poste."
      },
      {
        "q": "Y a-t-il un assistant IA ?",
        "a": "Oui, depuis la version 0.3.6, et il est <strong>éteint</strong> à l'installation. Vous l'allumez dans Administration, « Assistant IA », puis vous y branchez l'IA de votre choix — Claude Code, Claude Desktop, LM Studio pour un modèle local — avec la configuration que l'écran vous donne, prête à copier. L'assistant <strong>lit</strong> votre dossier et peut <strong>proposer</strong> une écriture ou une facture : rien n'entre dans les comptes sans votre approbation. Nous ne fournissons aucune clé : c'est votre compte chez ce fournisseur. Avec un modèle local, rien ne quitte le poste. <a href='/logiciel-comptabilite-ia-tunisie'>Tout sur l'assistant IA</a>."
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
        "a": "Chez vous : sur votre PC avec l'édition Solo, sur un serveur dans vos locaux avec l'édition Entreprise. Elles ne partent sur aucun serveur externe, et nous n'y avons pas accès — <strong>sauf si vous branchez vous-même un assistant IA en ligne</strong> : ce que l'assistant lit du dossier part alors chez ce fournisseur, sous votre contrat avec lui. Avec un modèle local (LM Studio), rien ne quitte le poste."
      },
      {
        "q": "Et si mon PC tombe en panne ?",
        "a": "Alfa ERP fait une sauvegarde <strong>en un clic</strong>, la signe, puis la vérifie en relisant la copie. Un rappel vous prévient après 7 jours, et une copie est prise automatiquement avant chaque mise à jour, chaque restauration et chaque remise à zéro. Gardez-en une sur une clé USB ou un disque externe. Pour restaurer sur un autre PC, contactez-nous : la signature est liée au poste par défaut et se configure pour plusieurs postes."
      },
      {
        "q": "Et si je change de PC ?",
        "a": "Changement de PC sans racheter : on vous aide à transférer vos données."
      }
    ]
  }
];

export const faqs: Faq[] = faqGroups.flatMap((g) => g.items);
