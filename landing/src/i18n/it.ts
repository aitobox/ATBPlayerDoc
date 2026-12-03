import type { LandingCopy } from './types';

export const it: LandingCopy = {
  meta: {
    title: 'ATBPlayer — Lettore video locale veloce ed elegante per Mac con studio linguistico IA offline',
    description:
      'Trascina qualsiasi film nella finestra e inizia subito la riproduzione. Controlli cinema nativi per macOS, 5 preset EQ audio, supporto Flash (.swf) e sottotitoli Whisper IA 100 % offline con dizionario al clic e traduzione bilingue — zero account, pubblicità o tracciamento.',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: 'Riproduzione',
      aiStudio: 'Sottotitoli IA',
      library: 'Libreria',
      customize: 'Impostazioni',
      pricing: 'Prezzo',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: 'Guida utente',
    contactLabel: 'Contatti',
    selectLanguageAria: 'Seleziona lingua',
    menuAria: 'Apri o chiudi menu di navigazione',
    themeToggleAria: 'Alterna aspetto scuro o chiaro',
    switchToDarkLabel: 'Passa alla modalità scura',
    switchToLightLabel: 'Passa alla modalità chiara',
  },
  hero: {
    badge: 'Creato per macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) · Locale e privato',
    headline: 'Cinema locale senza distrazioni.',
    subheadline: 'Con uno studio linguistico IA offline integrato',
    description:
      'Trascina un film nella finestra e guardalo subito. Genera sottotitoli accurati con modelli Whisper offline, traducili in due lingue sul dispositivo e clicca su qualsiasi parola per consultare il dizionario — tutto sul tuo Mac, anche senza Wi-Fi.',
    primaryCta: 'Scarica dal Mac App Store',
    guideCta: 'Guida utente',
    exploreCta: 'Scopri i punti di forza ↓',
    hotspots: [
      'Riproduce MP4, MOV, WebM, MKV/AVI e Flash classico (.swf)',
      'Sottotitoli Whisper IA 100 % offline e dizionario al clic',
      'Zero account · Zero pubblicità · Zero telemetria',
    ],
    imageAlt:
      'ATBPlayer che riproduce un video con sottotitoli bilingue nitidi e barra di controllo cinema flottante su macOS',
  },
  whoNeeds: {
    badge: '4 scenari principali',
    title: 'A chi è dedicato ATBPlayer?',
    description:
      'Se guardi solo brevi clip nel browser, i player di sistema bastano. Ma se guardi film locali, studi lingue straniere con i video o tieni alla privacy sul Mac, ATBPlayer trasforma ogni visione:',
    cards: [
      {
        icon: 'cinema',
        title: 'Appassionati di film e media locali',
        description:
          'Riproduci MP4, MOV, WebM, musica e animazioni Flash (.swf) senza sforzo. Apri MKV, AVI, FLV o WMV con Apri file (⌘O) con preparazione locale automatica, gesti trackpad e 5 preset EQ audio.',
        linkLabel: 'Scopri riproduzione e audio →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: 'Studenti di lingue con film e lezioni',
        description:
          'Trasforma ogni film o lezione in un corso interattivo: sottotitoli Whisper offline, traduzione bilingue Apple sul dispositivo, dizionario e pronuncia al clic, trascrizione ricercabile e loop frase AB.',
        linkLabel: 'Scopri lo studio IA offline →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: 'Utenti Mac attenti alla privacy',
        description:
          'Video, sottotitoli e cronologia restano al 100 % sul tuo Mac. Zero account, pubblicità o tracciamento, con API personale opzionale protetta dal Portachiavi e backup portatile in un unico file .atbbackup.',
        linkLabel: 'Scopri modelli e backup →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: 'Chi organizza corsi e collezioni',
        description:
          'Non perdere mai il punto in cui ti eri fermato. Avanzamento automatico, ripresa intelligente in un clic, preferiti, ricerca istantanea e playlist continue mantengono tutto ordinato.',
        linkLabel: 'Scopri libreria e playlist →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: 'Riproduzione locale fluida. Sensazione macOS nativa in ogni gesto.',
      subtitle:
        'I controlli cinema flottanti svaniscono mentre guardi e riappaiono dolcemente muovendo il puntatore, con la fluidità silenziosa di Apple Silicon.',
      hotspots: [
        '[Trackpad] Scorrimento fluido, zoom e volume',
        '[P] Picture-in-Picture (PiP) nativo di sistema',
        '5 preset EQ audio · Tracce audio multiple · Flash (.swf)',
      ],
      tabs: {
        dropzone: {
          label: 'Dropzone e formati',
          alt: 'Schermata iniziale pulita di ATBPlayer per trascinare video, audio, preparazione MKV e file Flash .swf',
        },
        controls: {
          label: 'Controlli cinema flottanti',
          alt: 'Finestra di riproduzione ATBPlayer con barra laterale, timeline, velocità e controlli cinema flottanti',
        },
        'audio-eq': {
          label: 'Audio EQ e Ispettore',
          alt: 'Ispettore riproduzione ed effetti ATBPlayer con 5 preset EQ audio, Picture-in-Picture e sincronizzazione sottotitoli',
        },
      },
    },
    'ai-studio': {
      title: 'Sottotitoli IA e studio linguistico offline — zero upload nel cloud.',
      subtitle:
        'Trascrivi il parlato localmente con Whisper, mostra sottotitoli bilingue con Apple On-Device Translation, clicca su ogni parola per definizione e pronuncia e cerca subito nella trascrizione sincronizzata.',
      hotspots: [
        'Riconoscimento vocale Whisper 100 % locale',
        'Traduzione bilingue Apple sul dispositivo',
        '[AB] Ripetizione frase a una mano e trascrizione ricercabile',
      ],
      tabs: {
        'ai-menu': {
          label: 'Menu sottotitoli IA',
          alt: 'Menu Sottotitoli e traduzione di ATBPlayer con trascrizione Whisper offline e modalità bilingue',
        },
        'word-lookup': {
          label: 'Dizionario al clic e trascrizione',
          alt: 'ATBPlayer con popup dizionario al clic sulla parola e pannello trascrizione sincronizzata ricercabile',
        },
      },
    },
    library: {
      title: 'Ogni video ricordato. Ripresa intelligente, preferiti e playlist continue.',
      subtitle:
        'Basta cercare tra cartelle annidate. La Libreria multimediale traccia la percentuale esatta vista e mette in coda i corsi senza mai modificare o eliminare i file originali.',
      hotspots: [
        'Avanzamento automatico e avviso di ripresa intelligente',
        'Ricerca istantanea e filtro ★ Solo preferiti',
        'Gestione non distruttiva e riproduzione continua',
      ],
      tabs: {
        'media-library': {
          label: 'Libreria multimediale',
          alt: 'Libreria multimediale ATBPlayer con miniature video, percentuale di visione, ricerca rapida e filtro preferiti',
        },
        playlists: {
          label: 'Playlist curate',
          alt: 'Schermata Playlist di ATBPlayer con code organizzate e pulsante Riproduzione continua',
        },
      },
    },
    customize: {
      title: 'Su misura per te. Modelli IA locali, backup portatili e scorciatoie.',
      subtitle:
        'Inizia subito con il modello Whisper tiny integrato o scarica modelli locali più precisi, regola i sottotitoli con anteprima live ed esporta tutto in un unico file .atbbackup.',
      hotspots: [
        'Modello Whisper tiny integrato subito pronto',
        'Esportazione e importazione .atbbackup in un solo file',
        'Tema scuro/chiaro adattivo e guida completa alle scorciatoie',
      ],
      tabs: {
        'ai-models': {
          label: 'Modelli IA e impostazioni',
          alt: 'Finestra Impostazioni ATBPlayer su Sottotitoli IA con modelli locali Whisper tiny, base e small',
        },
        shortcuts: {
          label: 'Guida scorciatoie tastiera',
          alt: 'Pannello scorciatoie tastiera di ATBPlayer per riproduzione, velocità, sottotitoli, loop AB e finestra',
        },
      },
    },
  },
  pricing: {
    title: 'Prezzo unico trasparente. Mai nessun abbonamento.',
    subtitle:
      'Prova tutte le funzionalità senza limiti per 90 giorni gratis. Un solo acquisto sul Mac App Store offre licenza a vita su tutti i tuoi Mac.',
    badge: 'Licenza a vita',
    tierTitle: 'ATBPlayer Pro',
    priceSub: 'Acquisto unico · Proprietà a vita',
    features: [
      'Prova gratuita di 90 giorni — Accesso completo a riproduzione, sottotitoli IA offline e studio linguistico senza impegno',
      'Legata al tuo Apple ID — Gestione semplice tramite Mac App Store senza account esterni o chiavi di licenza',
      'Acquisto unico, licenza a vita — Paghi una volta sola e lo possiedi per sempre senza abbonamenti',
      'Multi-Mac e In famiglia — Funziona su tutti i tuoi Mac Apple Silicon con lo stesso Apple ID e In famiglia',
    ],
    cta: 'Ottieni ATBPlayer Pro su Mac App Store',
    guarantee: 'Checkout sicuro tramite Apple · Attivazione istantanea · Supporto In famiglia',
    specs: [
      {
        title: 'Nativo per Apple Silicon',
        description:
          'Ottimizzato nativamente per Mac Apple Silicon (M1, M2, M3, M4) per riproduzione silenziosa e IA locale efficiente.',
      },
      {
        title: 'Compatibilità di sistema',
        description:
          'Richiede macOS 15.0 (Sequoia) o successivo, con Apple On-Device Translation e Picture-in-Picture nativo.',
      },
      {
        title: 'Sicurezza ufficiale Apple',
        description:
          'Sandbox del Mac App Store, notarizzazione Apple, protezione Portachiavi e aggiornamenti automatici.',
      },
      {
        title: 'Privato per progettazione',
        description:
          'Zero account, zero pubblicità, zero telemetria. I tuoi video, sottotitoli e cronologia restano sul tuo Mac.',
      },
    ],
  },
  conversion: {
    title: 'Pronto per un modo più sereno e intelligente di guardare e imparare su Mac?',
    primaryCta: 'Scarica dal Mac App Store',
    guideCta: 'Leggi la guida utente',
  },
  footer: {
    copyright: '© 2026 AIToBox.com Tutti i diritti riservati.',
    privacyPolicy: 'Informativa sulla privacy',
    communityForum: 'Forum della community',
    contact: 'Contatti',
  },
  lightbox: {
    dialogAria: 'Anteprima screenshot ad alta risoluzione',
    closeAria: 'Chiudi anteprima',
    zoomHint: 'Clicca sullo screenshot per ingrandire',
  },
  privacyRedirect: {
    title: 'Reindirizzamento all’Informativa sulla privacy di ATBPlayer...',
    message: 'Reindirizzamento all’Informativa sulla privacy di ATBPlayer...',
    linkLabel: 'Continua all’Informativa sulla privacy',
  },
};
