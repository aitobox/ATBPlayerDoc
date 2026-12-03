import type { LandingCopy } from './types';

export const en: LandingCopy = {
  meta: {
    title: 'ATBPlayer — Calm, Fast Local-First Video Player & Offline AI Language Studio for Mac',
    description:
      'Drop any movie onto ATBPlayer and it just plays. Enjoy native macOS cinema controls, 5 audio EQ presets, Flash (.swf) support, and 100% offline Whisper AI subtitles with click-to-lookup dictionary and bilingual translation — zero accounts, zero ads, zero tracking.',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: 'Playback & Sound',
      aiStudio: 'AI Subtitles',
      library: 'Media Library',
      customize: 'Settings & Keys',
      pricing: 'Pricing',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: 'User Guide',
    contactLabel: 'Contact',
    selectLanguageAria: 'Select Language',
    menuAria: 'Toggle navigation menu',
    themeToggleAria: 'Toggle dark or light appearance',
    switchToDarkLabel: 'Switch to dark mode',
    switchToLightLabel: 'Switch to light mode',
  },
  hero: {
    badge: 'Built for macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) · Local-First & Private',
    headline: 'Calm cinema playback.',
    subheadline: 'With an Offline AI Language Studio Built Right In',
    description:
      'Drop a movie onto the window and it just plays. Generate accurate subtitles with offline Whisper models, translate them into two languages on-device, and click any word for an instant dictionary lookup — all right on your Mac, even without Wi-Fi.',
    primaryCta: 'Download on Mac App Store',
    guideCta: 'User Guide',
    exploreCta: 'Explore Highlights ↓',
    hotspots: [
      'Plays MP4, MOV, WebM, MKV/AVI & Classic Flash (.swf)',
      '100% Offline Whisper AI Subtitles & Click-to-Lookup Dictionary',
      'Zero Accounts · Zero Ads · Zero Telemetry',
    ],
    imageAlt:
      'ATBPlayer playing a video with crisp dual-language subtitles and floating cinema controls on macOS',
  },
  whoNeeds: {
    badge: '4 Core Scenarios',
    title: 'Who Needs ATBPlayer Most?',
    description:
      'If you only stream short clips in a browser, default players are enough. But if you watch local movies, study foreign languages, or care deeply about privacy on Mac, ATBPlayer turns every video into a calm, supercharged experience:',
    cards: [
      {
        icon: 'cinema',
        title: 'Local Movie & Media Enthusiasts',
        description:
          'Play MP4, MOV, WebM, music files, and classic Flash (.swf) animations effortlessly. Open MKV, AVI, FLV, or WMV via Open File (⌘O) with automatic local preparation, floating controls, trackpad gestures, and 5 audio EQ presets.',
        linkLabel: 'Explore Playback & Sound →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: 'Foreign Film & Language Learners',
        description:
          'Turn any lecture or foreign film into an interactive lesson. Generate subtitles offline with Whisper, pair with Apple On-Device Translation, click any word for instant definitions, search the live transcript, and loop sentences with AB repeat.',
        linkLabel: 'Explore Offline AI Studio →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: 'Privacy-First Mac Users',
        description:
          'Your media, subtitles, and watch history stay 100% on your Mac. Zero accounts, zero ads, and zero tracking — with optional Keychain-protected BYO endpoints and portable single-file .atbbackup exports.',
        linkLabel: 'Explore Models & Backups →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: 'Course & Collection Organizers',
        description:
          'Never lose your place across multi-part courses or local film archives. Automatic watch progress, one-click smart resume, favorites filtering, instant search, and continuous playlists keep everything tidy.',
        linkLabel: 'Explore Library & Playlists →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: 'Effortless local playback. Native macOS feel in every gesture.',
      subtitle:
        'Distraction-free cinema controls fade out automatically while you watch and glide back when you move your pointer — backed by hardware-accelerated Apple Silicon performance.',
      hotspots: [
        '[Trackpad] Smooth Swipe Scrubbing, Zoom & Volume',
        '[P] Resizable System Picture-in-Picture',
        '5 Audio EQ Presets · Multi-Audio Tracks · Flash (.swf)',
      ],
      tabs: {
        dropzone: {
          label: 'Dropzone & Formats',
          alt: 'ATBPlayer clean welcome dropzone supporting drag-and-drop video, audio, MKV auto-prepare, and Flash .swf files',
        },
        controls: {
          label: 'Floating Cinema Controls',
          alt: 'ATBPlayer playback window with annotated sidebar rail, timeline scrubber, speed controls, and floating cinema bar',
        },
        'audio-eq': {
          label: 'Audio EQ & Inspector',
          alt: 'ATBPlayer Playback and Effects Inspector showing 5 real-time audio EQ presets, Picture-in-Picture, and subtitle sync',
        },
      },
    },
    'ai-studio': {
      title: 'Offline AI subtitles & language studio — zero cloud uploads.',
      subtitle:
        'Transcribe spoken audio locally with Whisper, display crisp bilingual subtitles via Apple On-Device Translation, click any word for instant definitions and pronunciation, and search every line in the synced transcript.',
      hotspots: [
        '100% On-Device Whisper Speech Recognition',
        'Apple On-Device Bilingual Translation',
        '[AB] One-Hand Sentence Loop & Live Transcript Search',
      ],
      tabs: {
        'ai-menu': {
          label: 'Offline AI Subtitle Menu',
          alt: 'ATBPlayer Subtitles and Translation menu with one-click offline Whisper transcription and bilingual translation modes',
        },
        'word-lookup': {
          label: 'Click-to-Lookup & Transcript',
          alt: 'ATBPlayer showing interactive click-any-word dictionary lookup popup alongside the searchable synced Transcript panel',
        },
      },
    },
    library: {
      title: 'Every video remembered. Smart resume, favorites, and continuous queues.',
      subtitle:
        'Stop digging through nested folders to recall where you left off. Your Media Library tracks exact watch progress and queues multi-part courses without ever modifying or deleting your original files.',
      hotspots: [
        'Automatic Watch Progress & Smart Resume Prompt',
        'Instant Library Search & ★ Favorites Filter',
        'Non-Destructive Library & Continuous Playlists',
      ],
      tabs: {
        'media-library': {
          label: 'Media Library',
          alt: 'ATBPlayer Media Library showing video thumbnails, exact watched percentages, instant search bar, and favorites filter',
        },
        playlists: {
          label: 'Curated Playlists',
          alt: 'ATBPlayer Playlists view with organized video queues and the Continuous Play button',
        },
      },
    },
    customize: {
      title: 'Make it yours. Offline AI models, portable backups, and full shortcuts.',
      subtitle:
        'Start immediately with the bundled Whisper tiny model or download higher-accuracy models locally, tune subtitle typography with live preview, export single-file .atbbackup archives, and fly through playback from the keyboard.',
      hotspots: [
        'Bundled Whisper tiny Ready Out of the Box',
        'Single-File .atbbackup Export & Import',
        'Adaptive Dark / Light Mode & Complete Shortcuts Guide',
      ],
      tabs: {
        'ai-models': {
          label: 'Offline AI Models & Settings',
          alt: 'ATBPlayer Settings window open to AI Subtitles showing local offline Whisper tiny, base, and small models',
        },
        shortcuts: {
          label: 'Keyboard Shortcuts Guide',
          alt: 'ATBPlayer built-in Keyboard Shortcuts modal covering playback, speed, subtitle navigation, AB loop, and window controls',
        },
      },
    },
  },
  pricing: {
    title: 'Transparent, One-Time Pricing. No Subscriptions, Ever.',
    subtitle:
      'Try every feature unrestricted with a 90-day free trial. One simple Mac App Store purchase grants lifetime ownership across all your Macs.',
    badge: 'Lifetime License',
    tierTitle: 'ATBPlayer Pro',
    priceSub: 'One-time purchase · Lifetime ownership',
    features: [
      '90-Day Free Trial — Full unrestricted access to playback, offline AI subtitles, and language studio with zero upfront commitment',
      'Tied to Your Apple ID — Seamless license management through the Mac App Store without accounts or third-party keys',
      'One-Time Purchase, Lifetime License — Pay once and own forever with zero recurring subscription fees',
      'Multi-Mac & Family Sharing — Run on all your Apple Silicon Macs under the same Apple ID and Family Sharing',
    ],
    cta: 'Get ATBPlayer Pro on Mac App Store',
    guarantee: 'Secure checkout through Apple · Instant activation · Family Sharing supported',
    specs: [
      {
        title: 'Apple Silicon Native',
        description:
          'Built natively for Apple Silicon Macs (M1, M2, M3, and M4) for silent, power-efficient playback and local AI inference.',
      },
      {
        title: 'System Compatibility',
        description:
          'Requires macOS 15.0 (Sequoia) or later, integrating Apple On-Device Translation and native Picture-in-Picture.',
      },
      {
        title: 'Official Apple Security',
        description:
          'Mac App Store sandboxing, Apple notarization, Keychain secret protection, and automatic background updates.',
      },
      {
        title: 'Private by Design',
        description:
          'Zero accounts, zero ads, and zero telemetry. Your media files, subtitles, and watch history never leave your Mac.',
      },
    ],
  },
  conversion: {
    title: 'Ready for a calmer, smarter way to watch and learn on Mac?',
    primaryCta: 'Download on Mac App Store',
    guideCta: 'Read the User Guide',
  },
  footer: {
    copyright: '© 2026 AIToBox.com All rights reserved.',
    privacyPolicy: 'Privacy Policy',
    communityForum: 'Community Forum',
    contact: 'Contact',
  },
  lightbox: {
    dialogAria: 'Full-resolution screenshot preview',
    closeAria: 'Close screenshot preview',
    zoomHint: 'Click screenshot to enlarge',
  },
  privacyRedirect: {
    title: 'Redirecting to ATBPlayer Privacy Policy...',
    message: 'Redirecting to the ATBPlayer Privacy Policy...',
    linkLabel: 'Continue to Privacy Policy',
  },
};
