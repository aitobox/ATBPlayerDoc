import type { LandingCopy } from './types';

export const de: LandingCopy = {
  meta: {
    title: 'ATBPlayer — Ruhiger, schneller lokaler Videoplayer & Offline-KI-Sprachstudio für Mac',
    description:
      'Ziehen Sie einen Film ins Fenster und er läuft sofort. Native macOS-Kinosteuerung, 5 Audio-EQ-Presets, Flash (.swf)-Unterstützung sowie 100 % Offline-Whisper-KI-Untertitel mit Klick-Wörterbuch und zweisprachiger Übersetzung — ohne Konto, Werbung oder Tracking.',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: 'Wiedergabe & Ton',
      aiStudio: 'KI-Untertitel',
      library: 'Mediathek',
      customize: 'Einstellungen',
      pricing: 'Preise',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: 'Benutzerhandbuch',
    contactLabel: 'Kontakt',
    selectLanguageAria: 'Sprache auswählen',
    menuAria: 'Navigationsmenü umschalten',
    themeToggleAria: 'Dunkles oder helles Erscheinungsbild umschalten',
    switchToDarkLabel: 'Zum Dunkelmodus wechseln',
    switchToLightLabel: 'Zum Hellmodus wechseln',
  },
  hero: {
    badge: 'Entwickelt für macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) · Lokal & privat',
    headline: 'Ruhiges Heimkino.',
    subheadline: 'Mit integriertem Offline-KI-Sprachstudio',
    description:
      'Ziehen Sie einen Film ins Fenster und genießen Sie sofortige Wiedergabe. Erstellen Sie präzise Untertitel mit lokalen Whisper-Modellen, übersetzen Sie sie direkt auf dem Gerät zweisprachig und klicken Sie jedes Wort für eine sofortige Wörterbuch-Definition — ganz ohne WLAN.',
    primaryCta: 'Im Mac App Store laden',
    guideCta: 'Benutzerhandbuch',
    exploreCta: 'Highlights entdecken ↓',
    hotspots: [
      'Spielt MP4, MOV, WebM, MKV/AVI & klassisches Flash (.swf)',
      '100 % Offline-Whisper-KI-Untertitel & Klick-Wörterbuch',
      'Keine Konten · Keine Werbung · Kein Tracking',
    ],
    imageAlt:
      'ATBPlayer bei der Wiedergabe eines Videos mit klaren zweisprachigen Untertiteln und schwebender Kinosteuerung auf macOS',
  },
  whoNeeds: {
    badge: '4 typische Einsatzbereiche',
    title: 'Für wen ist ATBPlayer gemacht?',
    description:
      'Für kurze Clips im Browser reichen Standardplayer. Wenn Sie jedoch lokale Filme genießen, Fremdsprachen mit Videos lernen oder auf dem Mac Wert auf kompromisslose Privatsphäre legen, macht ATBPlayer den Unterschied:',
    cards: [
      {
        icon: 'cinema',
        title: 'Lokale Film- & Medienfans',
        description:
          'Spielen Sie MP4, MOV, WebM, Musikdateien und klassische Flash-Animationen (.swf) direkt ab. Öffnen Sie MKV, AVI, FLV oder WMV per Datei öffnen (⌘O) mit automatischer lokaler Aufbereitung, Trackpad-Gesten und 5 Audio-EQ-Presets.',
        linkLabel: 'Wiedergabe & Ton entdecken →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: 'Fremdsprachen- & Kurslernende',
        description:
          'Verwandeln Sie jeden Film oder Vortrag in eine interaktive Lektion: Offline-Whisper-Untertitel, Apple On-Device-Übersetzung, Klick-Wörterbuch mit Aussprache, durchsuchbares Transkript und einhändige AB-Satzschleife.',
        linkLabel: 'Offline-KI-Studio entdecken →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: 'Datenschutzbewusste Mac-Nutzer',
        description:
          'Ihre Medien, Untertitel und Ihr Wiedergabeverlauf bleiben zu 100 % auf Ihrem Mac. Keine Konten, keine Werbung, keine Telemetrie — plus optionaler Keychain-geschützter eigener API-Anbindung und portabler .atbbackup-Sicherung.',
        linkLabel: 'Modelle & Backups entdecken →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: 'Sammler & Kursorganisatoren',
        description:
          'Verlieren Sie nie wieder den Anschluss in mehrteiligen Kursen oder Filmarchiven. Automatischer Fortschritt, Smart-Resume, Favoritenfilter, Sofortsuche und durchlaufende Playlists halten alles übersichtlich.',
        linkLabel: 'Mediathek & Playlists entdecken →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: 'Mühelose lokale Wiedergabe. Natives macOS-Gefühl in jeder Geste.',
      subtitle:
        'Die schwebende Steuerleiste blendet beim Anschauen sanft aus und kehrt bei Mausbewegung zurück — angetrieben von nativer Apple-Silicon-Leistung.',
      hotspots: [
        '[Trackpad] Flüssiges Wischen, Zoomen & Lautstärke',
        '[P] Systemnatives Bild-in-Bild (PiP)',
        '5 Echtzeit-Audio-EQs · Mehrkanal-Tonspuren · Flash (.swf)',
      ],
      tabs: {
        dropzone: {
          label: 'Dropzone & Formate',
          alt: 'Aufgeräumter ATBPlayer-Startbildschirm für Drag-and-Drop von Videos, Audio, MKV-Vorbereitung und Flash .swf',
        },
        controls: {
          label: 'Schwebende Kinosteuerung',
          alt: 'ATBPlayer-Wiedergabefenster mit Seitenleiste, Zeitachse, Geschwindigkeitsregler und schwebender Kinoleiste',
        },
        'audio-eq': {
          label: 'Audio-EQ & Inspektor',
          alt: 'ATBPlayer Wiedergabe- und Effekt-Inspektor mit 5 Audio-EQ-Presets, Bild-in-Bild und Untertitel-Synchronisation',
        },
      },
    },
    'ai-studio': {
      title: 'Offline-KI-Untertitel & Sprachstudio — ganz ohne Cloud-Upload.',
      subtitle:
        'Transkribieren Sie Sprache lokal mit Whisper, zeigen Sie zweisprachige Untertitel per Apple On-Device-Übersetzung an, klicken Sie Wörter für Definition und Aussprache und durchsuchen Sie jede Zeile im synchronen Transkript.',
      hotspots: [
        '100 % lokale Whisper-Spracherkennung',
        'Apple On-Device Zweisprachige Übersetzung',
        '[AB] Einhändige Satzschleife & Live-Transkriptsuche',
      ],
      tabs: {
        'ai-menu': {
          label: 'Offline-KI-Untertitelmenü',
          alt: 'ATBPlayer Untertitel- und Übersetzungsmenü mit Ein-Klick-Offline-Whisper und zweisprachigen Modi',
        },
        'word-lookup': {
          label: 'Klick-Wörterbuch & Transkript',
          alt: 'ATBPlayer mit Wörterbuch-Popup beim Klick auf Untertitelwörter und durchsuchbarem Live-Transkript',
        },
      },
    },
    library: {
      title: 'Jedes Video gemerkt. Smart-Resume, Favoriten und Playlists.',
      subtitle:
        'Kein Suchen mehr in verschachtelten Ordnern. Ihre Mediathek merkt sich den exakten Fortschritt und reiht Kurse nahtlos aneinander — ohne jemals Originaldateien zu verändern oder zu löschen.',
      hotspots: [
        'Automatischer Fortschritt & Smart-Resume-Hinweis',
        'Sofortige Mediathek-Suche & ★ Favoritenfilter',
        'Zerstörungsfreie Verwaltung & durchlaufende Playlists',
      ],
      tabs: {
        'media-library': {
          label: 'Mediathek',
          alt: 'ATBPlayer Mediathek mit Vorschaubildern, exaktem Wiedergabefortschritt, Suchleiste und Favoritenfilter',
        },
        playlists: {
          label: 'Kuratierte Playlists',
          alt: 'ATBPlayer Playlist-Ansicht mit organisierten Warteschlangen und Schaltfläche für fortlaufende Wiedergabe',
        },
      },
    },
    customize: {
      title: 'Ganz nach Ihrem Stil. Lokale KI-Modelle, Backups & Kurzbefehle.',
      subtitle:
        'Starten Sie sofort mit dem integrierten Whisper-tiny-Modell oder laden Sie präzisere Modelle lokal herunter, passen Sie Untertitel mit Live-Vorschau an und sichern Sie alles in einer .atbbackup-Datei.',
      hotspots: [
        'Integriertes Whisper-tiny-Modell sofort einsatzbereit',
        'Portabler .atbbackup Export & Import in einer Datei',
        'Adaptiver Dunkel-/Hellmodus & vollständige Kurzbefehle',
      ],
      tabs: {
        'ai-models': {
          label: 'Offline-KI-Modelle & Einstellungen',
          alt: 'ATBPlayer Einstellungen im Tab KI-Untertitel mit lokalen Whisper-Modellen tiny, base und small',
        },
        shortcuts: {
          label: 'Tastaturkurzbefehle',
          alt: 'Eingebaute ATBPlayer Kurzbefehl-Übersicht für Wiedergabe, Tempo, Untertitel, AB-Schleife und Fenstersteuerung',
        },
      },
    },
  },
  pricing: {
    title: 'Transparenter Einmalkauf. Niemals ein Abo.',
    subtitle:
      'Testen Sie alle Funktionen 90 Tage lang kostenlos ohne Einschränkungen. Ein einziger Kauf im Mac App Store gilt lebenslang auf all Ihren Macs.',
    badge: 'Lebenslange Lizenz',
    tierTitle: 'ATBPlayer Pro',
    priceSub: 'Einmalkauf · Lebenslanger Besitz',
    features: [
      '90 Tage kostenlos testen — Uneingeschränkter Zugriff auf Wiedergabe, Offline-KI-Untertitel und Sprachstudio ohne Risiko',
      'Verknüpft mit Ihrer Apple-ID — Nahtlose Lizenzverwaltung über den Mac App Store ohne zusätzliche Konten oder Lizenzschlüssel',
      'Einmalkauf, lebenslange Lizenz — Einmal zahlen, dauerhaft nutzen ohne monatliche oder jährliche Gebühren',
      'Mehrere Macs & Familienfreigabe — Läuft auf all Ihren Apple-Silicon-Macs unter derselben Apple-ID inklusive Familienfreigabe',
    ],
    cta: 'ATBPlayer Pro im Mac App Store holen',
    guarantee: 'Sicherer Kauf über Apple · Sofortige Aktivierung · Familienfreigabe unterstützt',
    specs: [
      {
        title: 'Nativ für Apple Silicon',
        description:
          'Ausschließlich für Apple Silicon (M1, M2, M3, M4) optimiert — für leise, energieeffiziente Wiedergabe und lokale KI.',
      },
      {
        title: 'Systemkompatibilität',
        description:
          'Erfordert macOS 15.0 (Sequoia) oder neuer mit nativer Apple On-Device-Übersetzung und Bild-in-Bild.',
      },
      {
        title: 'Offizielle Apple-Sicherheit',
        description:
          'Mac App Store Sandboxing, Apple-Notarisierung, Keychain-Schutz und automatische Updates.',
      },
      {
        title: 'Privat by Design',
        description:
          'Keine Konten, keine Werbung, keine Telemetrie. Ihre Videos, Untertitel und Ihr Verlauf verlassen niemals Ihren Mac.',
      },
    ],
  },
  conversion: {
    title: 'Bereit für entspannteres Schauen und klügeres Lernen auf dem Mac?',
    primaryCta: 'Im Mac App Store laden',
    guideCta: 'Benutzerhandbuch lesen',
  },
  footer: {
    copyright: '© 2026 AIToBox.com Alle Rechte vorbehalten.',
    privacyPolicy: 'Datenschutzerklärung',
    communityForum: 'Community-Forum',
    contact: 'Kontakt',
  },
  lightbox: {
    dialogAria: 'Vollbild-Screenshot-Vorschau',
    closeAria: 'Screenshot-Vorschau schließen',
    zoomHint: 'Zum Vergrößern auf Screenshot klicken',
  },
  privacyRedirect: {
    title: 'Weiterleitung zur ATBPlayer-Datenschutzerklärung...',
    message: 'Weiterleitung zur ATBPlayer-Datenschutzerklärung...',
    linkLabel: 'Weiter zur Datenschutzerklärung',
  },
};
