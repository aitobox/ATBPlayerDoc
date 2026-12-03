import type { LandingCopy } from './types';

export const fr: LandingCopy = {
  meta: {
    title: 'ATBPlayer — Lecteur vidéo local rapide et épuré pour Mac avec studio de langues IA hors ligne',
    description:
      'Glissez un film dans la fenêtre et lancez la lecture instantanément. Contrôles cinéma macOS natifs, 5 égaliseurs audio, support Flash (.swf) et sous-titres Whisper IA 100 % hors ligne avec dictionnaire au clic et traduction bilingue — sans compte, pub ni suivi.',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: 'Lecture & Son',
      aiStudio: 'Sous-titres IA',
      library: 'Médiathèque',
      customize: 'Réglages & Raccourcis',
      pricing: 'Tarif',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: 'Guide utilisateur',
    contactLabel: 'Contact',
    selectLanguageAria: 'Choisir la langue',
    menuAria: 'Afficher ou masquer le menu',
    themeToggleAria: 'Basculer entre le mode sombre et le mode clair',
    switchToDarkLabel: 'Passer en mode sombre',
    switchToLightLabel: 'Passer en mode clair',
  },
  hero: {
    badge: 'Conçu pour macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) · Local & privé',
    headline: 'Le cinéma local, en toute sérénité.',
    subheadline: 'Avec un studio de langues IA hors ligne intégré',
    description:
      'Glissez un film dans la fenêtre : il démarre immédiatement. Générez des sous-titres précis avec Whisper hors ligne, traduisez-les en deux langues sur l’appareil et cliquez sur n’importe quel mot pour consulter le dictionnaire — directement sur votre Mac, même sans Wi-Fi.',
    primaryCta: 'Télécharger sur le Mac App Store',
    guideCta: 'Guide utilisateur',
    exploreCta: 'Découvrir les atouts ↓',
    hotspots: [
      'Lit MP4, MOV, WebM, MKV/AVI et Flash classique (.swf)',
      'Sous-titres Whisper IA 100 % hors ligne & dictionnaire au clic',
      'Zéro compte · Zéro pub · Zéro suivi',
    ],
    imageAlt:
      'ATBPlayer lisant une vidéo avec sous-titres bilingues nets et barre de contrôle cinéma flottante sur macOS',
  },
  whoNeeds: {
    badge: '4 usages essentiels',
    title: 'À qui s’adresse ATBPlayer ?',
    description:
      'Pour quelques courtes vidéos en ligne, le navigateur suffit. Mais si vous regardez des films locaux, apprenez des langues en vidéo ou tenez à votre vie privée sur Mac, ATBPlayer change la donne :',
    cards: [
      {
        icon: 'cinema',
        title: 'Cinéphiles & amateurs de médias locaux',
        description:
          'Lisez MP4, MOV, WebM, fichiers audio et animations Flash (.swf) sans effort. Ouvrez MKV, AVI, FLV ou WMV via Ouvrir un fichier (⌘O) avec préparation locale automatique, gestes Trackpad et 5 préréglages EQ.',
        linkLabel: 'Explorer la lecture & le son →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: 'Apprenants de langues par le cinéma',
        description:
          'Transformez chaque film ou cours en leçon interactive : sous-titres Whisper hors ligne, traduction bilingue Apple sur l’appareil, dictionnaire et prononciation au clic, transcription consultable et boucle AB.',
        linkLabel: 'Explorer le studio IA hors ligne →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: 'Utilisateurs Mac attachés à la vie privée',
        description:
          'Vos médias, sous-titres et historique restent à 100 % sur votre Mac. Aucun compte, aucune publicité, aucune télémétrie — avec API personnelle optionnelle protégée par Trousseau et sauvegarde unique .atbbackup.',
        linkLabel: 'Explorer modèles & sauvegardes →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: 'Organisateurs de cours & collections',
        description:
          'Ne cherchez plus où vous vous étiez arrêté. Progression automatique, reprise intelligente en un clic, favoris, recherche instantanée et listes de lecture continues gardent tout bien rangé.',
        linkLabel: 'Explorer médiathèque & listes →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: 'Lecture locale fluide. Un ressenti macOS natif dans chaque geste.',
      subtitle:
        'La barre de contrôle cinéma s’efface pendant le visionnage et réapparaît au moindre mouvement du curseur, portée par la puissance silencieuse d’Apple Silicon.',
      hotspots: [
        '[Trackpad] Balayage fluide, zoom par pincement et volume',
        '[P] Image dans l’image (PiP) native du système',
        '5 préréglages EQ · Pistes audio multiples · Flash (.swf)',
      ],
      tabs: {
        dropzone: {
          label: 'Zone de dépôt & formats',
          alt: 'Écran d’accueil épuré d’ATBPlayer acceptant le glisser-déposer de vidéos, audio, préparation MKV et Flash .swf',
        },
        controls: {
          label: 'Contrôles cinéma flottants',
          alt: 'Fenêtre de lecture ATBPlayer annotée avec barre latérale, chronologie, vitesse et contrôles flottants',
        },
        'audio-eq': {
          label: 'Égaliseur EQ & Inspecteur',
          alt: 'Inspecteur de lecture et d’effets ATBPlayer affichant 5 préréglages EQ audio, PiP et synchronisation des sous-titres',
        },
      },
    },
    'ai-studio': {
      title: 'Sous-titres IA & studio de langues hors ligne — zéro envoi dans le cloud.',
      subtitle:
        'Transcrivez la parole localement avec Whisper, affichez des sous-titres bilingues via Apple On-Device Translation, cliquez sur un mot pour sa définition et recherchez n’importe quelle réplique dans la transcription synchronisée.',
      hotspots: [
        'Reconnaissance vocale Whisper 100 % locale',
        'Traduction bilingue Apple sur l’appareil',
        '[AB] Boucle de phrase à une main & transcription consultable',
      ],
      tabs: {
        'ai-menu': {
          label: 'Menu sous-titres IA',
          alt: 'Menu Sous-titres et traduction d’ATBPlayer avec transcription Whisper hors ligne et modes bilingues',
        },
        'word-lookup': {
          label: 'Dictionnaire au clic & transcription',
          alt: 'ATBPlayer affichant la fenêtre de dictionnaire sur un mot cliqué et le panneau de transcription synchronisée',
        },
      },
    },
    library: {
      title: 'Chaque vidéo mémorisée. Reprise intelligente, favoris et listes continues.',
      subtitle:
        'Finies les recherches dans des dossiers imbriqués. Votre médiathèque mémorise l’avancement exact et enchaîne vos séries de cours sans jamais modifier ni supprimer vos fichiers d’origine.',
      hotspots: [
        'Suivi automatique et reprise intelligente',
        'Recherche instantanée & filtre ★ Favoris',
        'Gestion non destructive & lecture continue',
      ],
      tabs: {
        'media-library': {
          label: 'Médiathèque',
          alt: 'Médiathèque ATBPlayer affichant vignettes vidéo, pourcentage visionné, recherche instantanée et filtre favoris',
        },
        playlists: {
          label: 'Listes de lecture',
          alt: 'Vue Listes de lecture d’ATBPlayer avec files organisées et bouton de lecture continue',
        },
      },
    },
    customize: {
      title: 'À votre image. Modèles IA locaux, sauvegardes portables et raccourcis.',
      subtitle:
        'Démarrez immédiatement avec le modèle Whisper tiny intégré ou téléchargez des modèles locaux plus précis, réglez l’apparence des sous-titres en direct et exportez tout dans un fichier .atbbackup.',
      hotspots: [
        'Modèle Whisper tiny intégré prêt à l’emploi',
        'Export & import en un seul fichier .atbbackup',
        'Mode sombre/clair adaptatif & guide des raccourcis',
      ],
      tabs: {
        'ai-models': {
          label: 'Modèles IA & réglages',
          alt: 'Fenêtre Réglages d’ATBPlayer ouverte sur Sous-titres IA présentant les modèles locaux Whisper tiny, base et small',
        },
        shortcuts: {
          label: 'Guide des raccourcis clavier',
          alt: 'Fenêtre intégrée des raccourcis clavier d’ATBPlayer pour lecture, vitesse, sous-titres, boucle AB et fenêtre',
        },
      },
    },
  },
  pricing: {
    title: 'Achat unique et transparent. Jamais d’abonnement.',
    subtitle:
      'Essayez toutes les fonctionnalités gratuitement pendant 90 jours sans restriction. Un seul achat sur le Mac App Store vous offre une licence à vie sur tous vos Mac.',
    badge: 'Licence à vie',
    tierTitle: 'ATBPlayer Pro',
    priceSub: 'Achat unique · Licence perpétuelle',
    features: [
      'Essai gratuit de 90 jours — Accès complet à la lecture, aux sous-titres IA hors ligne et au studio de langues sans engagement',
      'Lié à votre identifiant Apple — Gestion transparente via le Mac App Store, sans compte tiers ni clé de licence',
      'Achat unique, licence à vie — Payez une fois, profitez-en pour toujours sans abonnement récurrent',
      'Multi-Mac & Partage familial — Utilisable sur tous vos Mac Apple Silicon avec le même identifiant Apple et le Partage familial',
    ],
    cta: 'Obtenir ATBPlayer Pro sur le Mac App Store',
    guarantee: 'Paiement sécurisé via Apple · Activation instantanée · Partage familial pris en charge',
    specs: [
      {
        title: 'Natif Apple Silicon',
        description:
          'Conçu nativement pour les Mac Apple Silicon (M1, M2, M3, M4) pour une lecture silencieuse et une IA locale rapide.',
      },
      {
        title: 'Compatibilité système',
        description:
          'Nécessite macOS 15.0 (Sequoia) ou ultérieur, avec traduction Apple sur l’appareil et PiP natif.',
      },
      {
        title: 'Sécurité officielle Apple',
        description:
          'Bac à sable Mac App Store, notarisation Apple, protection par Trousseau et mises à jour automatiques.',
      },
      {
        title: 'Confidentialité par conception',
        description:
          'Zéro compte, zéro publicité, zéro télémétrie. Vos vidéos, sous-titres et historique restent sur votre Mac.',
      },
    ],
  },
  conversion: {
    title: 'Prêt pour une façon plus sereine et intelligente de regarder et d’apprendre sur Mac ?',
    primaryCta: 'Télécharger sur le Mac App Store',
    guideCta: 'Lire le guide utilisateur',
  },
  footer: {
    copyright: '© 2026 AIToBox.com Tous droits réservés.',
    privacyPolicy: 'Politique de confidentialité',
    communityForum: 'Forum communautaire',
    contact: 'Contact',
  },
  lightbox: {
    dialogAria: 'Aperçu de la capture en haute résolution',
    closeAria: 'Fermer l’aperçu',
    zoomHint: 'Cliquez sur la capture pour agrandir',
  },
  privacyRedirect: {
    title: 'Redirection vers la politique de confidentialité d’ATBPlayer...',
    message: 'Redirection vers la politique de confidentialité d’ATBPlayer...',
    linkLabel: 'Accéder à la politique de confidentialité',
  },
};
