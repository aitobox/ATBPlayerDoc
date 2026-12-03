import type { LandingCopy } from './types';

export const pt: LandingCopy = {
  meta: {
    title: 'ATBPlayer — Reprodutor de vídeo local rápido e tranquilo para Mac com estúdio de idiomas IA offline',
    description:
      'Arraste qualquer filme para a janela e comece a assistir. Controles de cinema nativos do macOS, 5 presets de EQ, suporte a Flash (.swf) e legendas Whisper IA 100 % offline com dicionário ao clique e tradução bilíngue — sem contas, anúncios ou rastreamento.',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: 'Reprodução',
      aiStudio: 'Legendas IA',
      library: 'Biblioteca',
      customize: 'Ajustes e atalhos',
      pricing: 'Preço',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: 'Guia do usuário',
    contactLabel: 'Contato',
    selectLanguageAria: 'Selecionar idioma',
    menuAria: 'Alternar menu de navegação',
    themeToggleAria: 'Alternar aparência escura ou clara',
    switchToDarkLabel: 'Mudar para modo escuro',
    switchToLightLabel: 'Mudar para modo claro',
  },
  hero: {
    badge: 'Feito para macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) · Local e privado',
    headline: 'Cinema local sem distrações.',
    subheadline: 'Com estúdio de idiomas IA offline integrado',
    description:
      'Arraste um filme para a janela e ele simplesmente toca. Gere legendas precisas com modelos Whisper offline, traduza em dois idiomas no dispositivo e clique em qualquer palavra para abrir o dicionário — tudo direto no seu Mac, mesmo sem Wi-Fi.',
    primaryCta: 'Baixar na Mac App Store',
    guideCta: 'Guia do usuário',
    exploreCta: 'Explorar destaques ↓',
    hotspots: [
      'Reproduz MP4, MOV, WebM, MKV/AVI e Flash clássico (.swf)',
      'Legendas Whisper IA 100 % offline e dicionário ao clique',
      'Sem contas · Sem anúncios · Sem telemetria',
    ],
    imageAlt:
      'ATBPlayer reproduzindo um vídeo com legendas bilíngues nítidas e controles flutuantes de cinema no macOS',
  },
  whoNeeds: {
    badge: '4 cenários principais',
    title: 'Para quem o ATBPlayer é perfeito?',
    description:
      'Se você só assiste clipes curtos no navegador, o player padrão resolve. Mas se curte filmes locais, estuda idiomas com vídeos ou valoriza privacidade total no Mac, o ATBPlayer eleva cada sessão:',
    cards: [
      {
        icon: 'cinema',
        title: 'Entusiastas de filmes e mídia local',
        description:
          'Reproduza MP4, MOV, WebM, músicas e animações Flash (.swf) de imediato. Abra MKV, AVI, FLV ou WMV em Abrir arquivo (⌘O) com preparo local automático, gestos de trackpad e 5 presets de EQ.',
        linkLabel: 'Explorar reprodução e som →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: 'Estudantes de idiomas com filmes e aulas',
        description:
          'Transforme qualquer filme ou aula em um estudo interativo: legendas Whisper offline, tradução bilíngue no dispositivo da Apple, dicionário e pronúncia ao clique, transcrição pesquisável e repetição AB.',
        linkLabel: 'Explorar estúdio IA offline →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: 'Usuários de Mac que priorizam privacidade',
        description:
          'Seus vídeos, legendas e histórico ficam 100 % no seu Mac. Zero contas, anúncios ou rastreamento — com API própria opcional protegida nas Chaves do macOS e backup portátil .atbbackup.',
        linkLabel: 'Explorar modelos e backups →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: 'Organizadores de cursos e coleções',
        description:
          'Nunca perca onde parou em cursos ou acervos locais. Progresso automático, retomada inteligente em um clique, favoritos, busca instantânea e playlists contínuas deixam tudo organizado.',
        linkLabel: 'Explorar biblioteca e playlists →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: 'Reprodução local sem esforço. Sensação nativa de macOS em cada gesto.',
      subtitle:
        'Os controles flutuantes somem enquanto você assiste e reaparecem suavemente ao mover o cursor — com desempenho nativo e silencioso do Apple Silicon.',
      hotspots: [
        '[Trackpad] Avanço suave, zoom e ajuste de volume',
        '[P] Picture-in-Picture (PiP) nativo do sistema',
        '5 presets de EQ · Múltiplas faixas de áudio · Flash (.swf)',
      ],
      tabs: {
        dropzone: {
          label: 'Área de soltura e formatos',
          alt: 'Tela inicial limpa do ATBPlayer para arrastar vídeos, áudios, preparo automático de MKV e arquivos Flash .swf',
        },
        controls: {
          label: 'Controles flutuantes de cinema',
          alt: 'Janela de reprodução do ATBPlayer com barra lateral, linha do tempo, velocidade e controles flutuantes',
        },
        'audio-eq': {
          label: 'EQ de áudio e inspetor',
          alt: 'Inspetor de reprodução e efeitos do ATBPlayer mostrando 5 presets de EQ, PiP e sincronização de legendas',
        },
      },
    },
    'ai-studio': {
      title: 'Legendas por IA e estúdio de idiomas offline — zero envios à nuvem.',
      subtitle:
        'Transcreva falas localmente com Whisper, exiba legendas bilíngues com Apple On-Device Translation, clique em qualquer palavra para ver definição e pronúncia e busque na transcrição sincronizada.',
      hotspots: [
        'Reconhecimento de fala Whisper 100 % local',
        'Tradução bilíngue da Apple no dispositivo',
        '[AB] Loop de frase com uma mão e transcrição pesquisável',
      ],
      tabs: {
        'ai-menu': {
          label: 'Menu de legendas IA',
          alt: 'Menu de legendas e tradução do ATBPlayer com transcrição Whisper offline em um clique e modos bilíngues',
        },
        'word-lookup': {
          label: 'Dicionário ao clique e transcrição',
          alt: 'ATBPlayer exibindo o pop-up de dicionário ao clicar em uma palavra junto ao painel de transcrição sincronizada',
        },
      },
    },
    library: {
      title: 'Cada vídeo lembrado. Retomada inteligente, favoritos e playlists contínuas.',
      subtitle:
        'Chega de procurar em pastas aninhadas onde você parou. Sua biblioteca acompanha o progresso exato e reproduz cursos em sequência sem nunca alterar ou apagar seus arquivos originais.',
      hotspots: [
        'Progresso automático e aviso de retomada inteligente',
        'Busca instantânea na biblioteca e filtro ★ Favoritos',
        'Gerenciamento não destrutivo e reprodução contínua',
      ],
      tabs: {
        'media-library': {
          label: 'Biblioteca de mídia',
          alt: 'Biblioteca de mídia do ATBPlayer com miniaturas, porcentagem assistida, busca instantânea e filtro de favoritos',
        },
        playlists: {
          label: 'Playlists organizadas',
          alt: 'Tela de Playlists do ATBPlayer com filas organizadas e botão Reprodução contínua',
        },
      },
    },
    customize: {
      title: 'Do seu jeito. Modelos IA offline, backups portáteis e atalhos completos.',
      subtitle:
        'Comece na hora com o modelo Whisper tiny incluído ou baixe modelos locais mais precisos, ajuste legendas com prévia ao vivo e exporte tudo em um único arquivo .atbbackup.',
      hotspots: [
        'Modelo Whisper tiny integrado pronto para usar',
        'Exportação e importação em arquivo único .atbbackup',
        'Modo escuro/claro adaptável e guia completo de atalhos',
      ],
      tabs: {
        'ai-models': {
          label: 'Modelos IA e ajustes',
          alt: 'Janela de Ajustes do ATBPlayer na aba Legendas IA exibindo os modelos locais Whisper tiny, base e small',
        },
        shortcuts: {
          label: 'Guia de atalhos de teclado',
          alt: 'Painel integrado de atalhos do ATBPlayer para reprodução, velocidade, legendas, loop AB e controles de janela',
        },
      },
    },
  },
  pricing: {
    title: 'Compra única e transparente. Nunca assinaturas.',
    subtitle:
      'Experimente todos os recursos sem restrições por 90 dias grátis. Uma única compra na Mac App Store garante licença vitalícia em todos os seus Macs.',
    badge: 'Licença vitalícia',
    tierTitle: 'ATBPlayer Pro',
    priceSub: 'Compra única · Posse vitalícia',
    features: [
      'Teste grátis de 90 dias — Acesso total a reprodução, legendas IA offline e estúdio de idiomas sem compromisso',
      'Vinculado ao seu Apple ID — Gerenciamento direto pela Mac App Store sem contas externas ou chaves de licença',
      'Compra única, licença vitalícia — Pague uma vez e use para sempre, sem mensalidades',
      'Vários Macs e Compartilhamento Familiar — Use em todos os seus Macs Apple Silicon sob o mesmo Apple ID e Compartilhamento Familiar',
    ],
    cta: 'Obter ATBPlayer Pro na Mac App Store',
    guarantee: 'Checkout seguro pela Apple · Ativação imediata · Compatível com Compartilhamento Familiar',
    specs: [
      {
        title: 'Nativo para Apple Silicon',
        description:
          'Desenvolvido nativamente para Macs Apple Silicon (M1, M2, M3 e M4) com reprodução silenciosa e IA local eficiente.',
      },
      {
        title: 'Compatibilidade do sistema',
        description:
          'Requer macOS 15.0 (Sequoia) ou posterior, integrando Apple On-Device Translation e PiP nativo.',
      },
      {
        title: 'Segurança oficial da Apple',
        description:
          'Sandbox da Mac App Store, notarização da Apple, proteção nas Chaves do macOS e atualizações automáticas.',
      },
      {
        title: 'Privacidade desde a origem',
        description:
          'Sem contas, sem anúncios e sem telemetria. Seus vídeos, legendas e histórico permanecem no seu Mac.',
      },
    ],
  },
  conversion: {
    title: 'Pronto para assistir e aprender idiomas de forma mais tranquila e inteligente no Mac?',
    primaryCta: 'Baixar na Mac App Store',
    guideCta: 'Ler o guia do usuário',
  },
  footer: {
    copyright: '© 2026 AIToBox.com Todos os direitos reservados.',
    privacyPolicy: 'Política de Privacidade',
    communityForum: 'Fórum da comunidade',
    contact: 'Contato',
  },
  lightbox: {
    dialogAria: 'Pré-visualização da captura em alta resolução',
    closeAria: 'Fechar pré-visualização',
    zoomHint: 'Clique na captura para ampliar',
  },
  privacyRedirect: {
    title: 'Redirecionando para a Política de Privacidade do ATBPlayer...',
    message: 'Redirecionando para a Política de Privacidade do ATBPlayer...',
    linkLabel: 'Continuar para a Política de Privacidade',
  },
};
