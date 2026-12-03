import type { LandingCopy } from './types';

export const es: LandingCopy = {
  meta: {
    title: 'ATBPlayer — Reproductor local rápido y sereno para Mac con estudio de idiomas IA sin conexión',
    description:
      'Arrastra cualquier película y reprodúcela al instante. Controles nativos de cine en macOS, 5 ecualizadores, soporte Flash (.swf) y subtítulos Whisper IA 100 % sin conexión con diccionario al clic y traducción bilingüe — sin cuentas, anuncios ni rastreo.',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: 'Reproducción',
      aiStudio: 'Subtítulos IA',
      library: 'Biblioteca',
      customize: 'Ajustes y atajos',
      pricing: 'Precio',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: 'Guía de usuario',
    contactLabel: 'Contacto',
    selectLanguageAria: 'Seleccionar idioma',
    menuAria: 'Abrir o cerrar el menú de navegación',
    themeToggleAria: 'Alternar apariencia oscura o clara',
    switchToDarkLabel: 'Cambiar a modo oscuro',
    switchToLightLabel: 'Cambiar a modo claro',
  },
  hero: {
    badge: 'Diseñado para macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) · Local y privado',
    headline: 'Cine local sin distracciones.',
    subheadline: 'Con estudio de idiomas IA sin conexión integrado',
    description:
      'Arrastra una película a la ventana y empieza a verla al instante. Genera subtítulos precisos con modelos Whisper sin conexión, tradúcelos a dos idiomas en el dispositivo y haz clic en cualquier palabra para abrir el diccionario — todo en tu Mac, incluso sin Wi-Fi.',
    primaryCta: 'Descargar en Mac App Store',
    guideCta: 'Guía de usuario',
    exploreCta: 'Explorar funciones ↓',
    hotspots: [
      'Reproduce MP4, MOV, WebM, MKV/AVI y Flash clásico (.swf)',
      'Subtítulos Whisper IA 100 % sin conexión y diccionario al clic',
      'Sin cuentas · Sin anuncios · Sin telemetría',
    ],
    imageAlt:
      'ATBPlayer reproduciendo un vídeo con subtítulos bilingües nítidos y controles flotantes de cine en macOS',
  },
  whoNeeds: {
    badge: '4 escenarios clave',
    title: '¿Para quién es ideal ATBPlayer?',
    description:
      'Si solo ves clips cortos en el navegador, el reproductor básico basta. Pero si disfrutas películas locales, estudias idiomas con vídeo o valoras tu privacidad en Mac, ATBPlayer transforma cada reproducción:',
    cards: [
      {
        icon: 'cinema',
        title: 'Amantes del cine y medios locales',
        description:
          'Reproduce MP4, MOV, WebM, audio y animaciones Flash (.swf) sin complicaciones. Abre MKV, AVI, FLV o WMV con Abrir archivo (⌘O) con preparación local automática, gestos de trackpad y 5 preajustes de ecualización.',
        linkLabel: 'Explorar reproducción y sonido →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: 'Estudiantes de idiomas con cine y cursos',
        description:
          'Convierte cualquier película o clase en una lección interactiva: subtítulos Whisper sin conexión, traducción bilingüe de Apple en el dispositivo, diccionario y pronunciación al clic, transcripción buscable y bucle AB.',
        linkLabel: 'Explorar estudio IA sin conexión →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: 'Usuarios de Mac centrados en privacidad',
        description:
          'Tus vídeos, subtítulos e historial permanecen 100 % en tu Mac. Sin cuentas, anuncios ni seguimiento; con API propia opcional protegida por Llavero y copias portátiles en un solo archivo .atbbackup.',
        linkLabel: 'Explorar modelos y copias →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: 'Organizadores de cursos y colecciones',
        description:
          'No vuelvas a buscar dónde te quedaste entre carpetas. Progreso automático, reanudación inteligente, filtro de favoritos, búsqueda instantánea y listas continuas lo mantienen todo en orden.',
        linkLabel: 'Explorar biblioteca y listas →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: 'Reproducción local fluida. Sensación nativa de macOS en cada gesto.',
      subtitle:
        'Los controles flotantes se desvanecen mientras miras y regresan suavemente al mover el puntero, con el rendimiento silencioso y nativo de Apple Silicon.',
      hotspots: [
        '[Trackpad] Desplazamiento suave, zoom y volumen',
        '[P] Imagen dentro de imagen (PiP) nativa del sistema',
        '5 preajustes EQ · Varias pistas de audio · Flash (.swf)',
      ],
      tabs: {
        dropzone: {
          label: 'Zona de arrastre y formatos',
          alt: 'Pantalla de bienvenida limpia de ATBPlayer para arrastrar vídeos, audio, preparación automática MKV y Flash .swf',
        },
        controls: {
          label: 'Controles flotantes de cine',
          alt: 'Ventana de reproducción de ATBPlayer con barra lateral, línea de tiempo, velocidad y controles flotantes',
        },
        'audio-eq': {
          label: 'Ecualizador e inspector',
          alt: 'Inspector de reproducción y efectos de ATBPlayer con 5 preajustes de ecualizador, PiP y sincronización de subtítulos',
        },
      },
    },
    'ai-studio': {
      title: 'Subtítulos IA y estudio de idiomas sin conexión — sin subir nada a la nube.',
      subtitle:
        'Transcribe el audio localmente con Whisper, muestra subtítulos bilingües mediante Apple On-Device Translation, haz clic en cualquier palabra para ver su significado y busca al instante en la transcripción sincronizada.',
      hotspots: [
        'Reconocimiento de voz Whisper 100 % local',
        'Traducción bilingüe en el dispositivo de Apple',
        '[AB] Bucle de frase con una mano y transcripción buscable',
      ],
      tabs: {
        'ai-menu': {
          label: 'Menú de subtítulos IA',
          alt: 'Menú de subtítulos y traducción de ATBPlayer con transcripción Whisper sin conexión y modos bilingües',
        },
        'word-lookup': {
          label: 'Diccionario al clic y transcripción',
          alt: 'ATBPlayer mostrando la ventana emergente de diccionario al hacer clic en una palabra junto al panel de transcripción',
        },
      },
    },
    library: {
      title: 'Cada vídeo recordado. Reanudación inteligente, favoritos y listas continuas.',
      subtitle:
        'Olvida buscar en carpetas anidadas. Tu biblioteca guarda el porcentaje exacto visto y reproduce cursos en secuencia sin modificar ni borrar nunca tus archivos originales.',
      hotspots: [
        'Progreso automático y aviso de reanudación inteligente',
        'Búsqueda instantánea y filtro ★ Solo favoritos',
        'Gestión no destructiva y reproducción continua',
      ],
      tabs: {
        'media-library': {
          label: 'Biblioteca multimedia',
          alt: 'Biblioteca multimedia de ATBPlayer con miniaturas, progreso de reproducción, barra de búsqueda y filtro de favoritos',
        },
        playlists: {
          label: 'Listas de reproducción',
          alt: 'Vista de listas de reproducción de ATBPlayer con colas organizadas y botón de reproducción continua',
        },
      },
    },
    customize: {
      title: 'A tu medida. Modelos IA sin conexión, copias portátiles y atajos completos.',
      subtitle:
        'Empieza al instante con el modelo Whisper tiny incluido o descarga modelos locales más precisos, ajusta el tamaño de subtítulos con vista previa en vivo y exporta copias .atbbackup en un solo archivo.',
      hotspots: [
        'Modelo Whisper tiny incluido y listo al instante',
        'Exportación e importación en un archivo .atbbackup',
        'Modo oscuro/claro adaptable y guía de atajos',
      ],
      tabs: {
        'ai-models': {
          label: 'Modelos IA y ajustes',
          alt: 'Ventana de ajustes de ATBPlayer en la pestaña Subtítulos IA con modelos locales Whisper tiny, base y small',
        },
        shortcuts: {
          label: 'Guía de atajos de teclado',
          alt: 'Panel integrado de atajos de teclado de ATBPlayer para reproducción, velocidad, subtítulos, bucle AB y ventana',
        },
      },
    },
  },
  pricing: {
    title: 'Precio único y transparente. Nunca suscripciones.',
    subtitle:
      'Prueba todas las funciones sin límites durante 90 días gratis. Una sola compra en Mac App Store te da licencia de por vida en todos tus Mac.',
    badge: 'Licencia de por vida',
    tierTitle: 'ATBPlayer Pro',
    priceSub: 'Pago único · Propiedad vitalicia',
    features: [
      'Prueba gratuita de 90 días — Acceso completo a reproducción, subtítulos IA sin conexión y estudio de idiomas sin compromiso',
      'Vinculada a tu Apple ID — Gestión fluida desde Mac App Store sin cuentas ni claves externas',
      'Pago único, licencia vitalicia — Paga una vez y úsalo para siempre sin cuotas recurrentes',
      'Varios Mac y En familia — Funciona en todos tus Mac con Apple Silicon bajo tu Apple ID y En familia',
    ],
    cta: 'Obtener ATBPlayer Pro en Mac App Store',
    guarantee: 'Pago seguro con Apple · Activación inmediata · Compatible con En familia',
    specs: [
      {
        title: 'Nativo para Apple Silicon',
        description:
          'Optimizado en exclusiva para Mac con Apple Silicon (M1, M2, M3 y M4) para reproducción silenciosa e inferencia IA local.',
      },
      {
        title: 'Compatibilidad del sistema',
        description:
          'Requiere macOS 15.0 (Sequoia) o posterior, integrando traducción en el dispositivo de Apple y PiP nativo.',
      },
      {
        title: 'Seguridad oficial de Apple',
        description:
          'Entorno aislado de Mac App Store, notarización de Apple, protección con Llavero y actualizaciones automáticas.',
      },
      {
        title: 'Privacidad desde el diseño',
        description:
          'Sin cuentas, sin anuncios y sin telemetría. Tus vídeos, subtítulos e historial nunca salen de tu Mac.',
      },
    ],
  },
  conversion: {
    title: '¿Listo para ver películas y aprender idiomas de forma más serena e inteligente en Mac?',
    primaryCta: 'Descargar en Mac App Store',
    guideCta: 'Leer la guía de usuario',
  },
  footer: {
    copyright: '© 2026 AIToBox.com Todos los derechos reservados.',
    privacyPolicy: 'Política de privacidad',
    communityForum: 'Foro comunitario',
    contact: 'Contacto',
  },
  lightbox: {
    dialogAria: 'Vista previa de captura en alta resolución',
    closeAria: 'Cerrar vista previa',
    zoomHint: 'Haz clic en la captura para ampliar',
  },
  privacyRedirect: {
    title: 'Redirigiendo a la Política de privacidad de ATBPlayer...',
    message: 'Redirigiendo a la Política de privacidad de ATBPlayer...',
    linkLabel: 'Continuar a la Política de privacidad',
  },
};
