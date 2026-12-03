import type { LandingCopy } from './types';

export const ko: LandingCopy = {
  meta: {
    title: 'ATBPlayer — Mac을 위한 조용하고 빠른 로컬 우선 동영상 플레이어 & 오프라인 AI 어학 스튜디오',
    description:
      '영상을 창에 끌어다 놓기만 하면 바로 재생됩니다. 네이티브 macOS 시네마 컨트롤, 5가지 오디오 EQ, Flash (.swf) 지원, 100% 오프라인 Whisper AI 자막과 클릭 사전·이중 자막 번역까지 — 계정·광고·추적 없음.',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: '재생 & 사운드',
      aiStudio: 'AI 자막 스튜디오',
      library: '미디어 라이브러리',
      customize: '설정 & 단축키',
      pricing: '가격',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: '사용자 가이드',
    contactLabel: '문의하기',
    selectLanguageAria: '언어 선택',
    menuAria: '내비게이션 메뉴 열기/닫기',
    themeToggleAria: '다크/라이트 테마 전환',
    switchToDarkLabel: '다크 모드로 전환',
    switchToLightLabel: '라이트 모드로 전환',
  },
  hero: {
    badge: 'macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) 전용 · 로컬 우선 & 프라이버시 보호',
    headline: '차분한 로컬 시네마.',
    subheadline: '오프라인 AI 어학 스튜디오를 품다',
    description:
      '영상을 창에 끌어다 놓으면 바로 재생됩니다. 오프라인 Whisper 모델로 정확한 자막을 생성하고, Apple 온디바이스 번역으로 이중 자막을 띄우며, 단어를 클릭해 즉시 사전을 찾아보세요 — Wi-Fi 없이도 Mac 안에서 모두 실행됩니다.',
    primaryCta: 'Mac App Store에서 다운로드',
    guideCta: '사용자 가이드',
    exploreCta: '핵심 기능 살펴보기 ↓',
    hotspots: [
      'MP4, MOV, WebM, MKV/AVI 및 클래식 Flash (.swf) 재생',
      '100% 오프라인 Whisper AI 자막 & 원클릭 단어 사전',
      '계정 없음 · 광고 없음 · 추적 없음',
    ],
    imageAlt: 'macOS에서 선명한 이중 자막과 플로팅 시네마 컨트롤로 동영상을 재생하는 ATBPlayer',
  },
  whoNeeds: {
    badge: '4가지 핵심 활용 시나리오',
    title: 'ATBPlayer가 가장 필요한 분들',
    description:
      '브라우저에서 짧은 클립만 본다면 기본 플레이어로도 충분합니다. 하지만 로컬 영화 감상, 외국어 영상 학습, Mac에서의 철저한 프라이버시를 중시한다면 ATBPlayer가 완전히 다른 경험을 선사합니다.',
    cards: [
      {
        icon: 'cinema',
        title: '로컬 영화 & 미디어 애호가',
        description:
          'MP4, MOV, WebM, 오디오는 물론 클래식 Flash (.swf)까지 바로 재생합니다. MKV, AVI, FLV, WMV도 파일 열기(⌘O)로 자동 로컬 준비되며 플로팅 컨트롤, 트랙패드 제스처, 5가지 EQ 프리셋을 제공합니다.',
        linkLabel: '재생 & 사운드 살펴보기 →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: '외국어 영화 & 강의 학습자',
        description:
          '모든 영상과 강의를 인터랙티브 어학 교재로 바꿉니다. 오프라인 Whisper 자막, Apple 온디바이스 이중 자막, 단어 클릭 사전·발음, 실시간 검색 스크립트, 한 손 AB 문장 반복을 지원합니다.',
        linkLabel: '오프라인 AI 스튜디오 살펴보기 →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: '프라이버시를 중시하는 Mac 사용자',
        description:
          '영상, 자막, 시청 기록이 100% Mac에만 머뭅니다. 계정·광고·추적이 전혀 없으며 Keychain 보호 사용자 API 옵션과 단일 파일 .atbbackup 백업을 제공합니다.',
        linkLabel: 'AI 모델 & 백업 살펴보기 →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: '강의 & 영상 컬렉션 정리 사용자',
        description:
          '깊은 폴더를 뒤져 시청 위치를 찾을 필요가 없습니다. 자동 시청 진행률, 원클릭 스마트 이어보기, 즐겨찾기 필터, 즉시 검색, 연속 재생목록으로 깔끔하게 정리하세요.',
        linkLabel: '라이브러리 & 재생목록 살펴보기 →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: '매끄러운 로컬 재생. 모든 제스처가 Mac답게 자연스럽습니다.',
      subtitle:
        '감상할 때는 플로팅 컨트롤이 조용히 사라지고 포인터를 움직이면 부드럽게 나타납니다. Apple Silicon 네이티브 최적화로 쾌적하고 조용하게 재생합니다.',
      hotspots: [
        '[트랙패드] 두 손가락 탐색, 핀치 줌 및 볼륨 조절',
        '[P] 시스템 네이티브 화면 속 화면 (PiP)',
        '5가지 실시간 오디오 EQ · 다중 오디오 트랙 · Flash (.swf)',
      ],
      tabs: {
        dropzone: {
          label: '드롭존 & 포맷 지원',
          alt: '드래그 앤 드롭으로 동영상, 오디오, MKV 자동 준비, Flash .swf를 여는 ATBPlayer 시작 화면',
        },
        controls: {
          label: '플로팅 시네마 컨트롤',
          alt: '사이드바 레일, 타임라인, 배속 및 플로팅 시네마 컨트롤 바가 표시된 ATBPlayer 재생 화면',
        },
        'audio-eq': {
          label: '오디오 EQ & 인스펙터',
          alt: '5가지 오디오 EQ 프리셋, 화면 속 화면, 자막 싱크를 보여주는 ATBPlayer 재생 및 효과 인스펙터',
        },
      },
    },
    'ai-studio': {
      title: '클라우드 업로드 없는 100% 오프라인 AI 자막 & 어학 스튜디오.',
      subtitle:
        'Mac에서 직접 Whisper로 음성을 자막으로 변환하고 Apple 온디바이스 번역으로 이중 자막을 표시합니다. 자막의 어떤 단어든 클릭해 뜻과 발음을 확인하고 동기화 스크립트에서 바로 검색하세요.',
      hotspots: [
        '100% 온디바이스 Whisper 음성 인식',
        'Apple 온디바이스 이중 자막 번역',
        '[AB] 한 손 문장 반복 & 실시간 검색 스크립트',
      ],
      tabs: {
        'ai-menu': {
          label: '오프라인 AI 자막 메뉴',
          alt: '원클릭 오프라인 Whisper 자막 생성과 이중 자막 번역 모드를 제공하는 자막 메뉴',
        },
        'word-lookup': {
          label: '단어 클릭 사전 & 스크립트',
          alt: '자막 단어 클릭 사전 팝업과 검색 가능한 동기화 스크립트 패널이 함께 표시된 ATBPlayer',
        },
      },
    },
    library: {
      title: '모든 시청 기록을 자동으로. 스마트 이어보기와 연속 재생목록.',
      subtitle:
        '어디까지 보았는지 일일이 기억할 필요 없습니다. 미디어 라이브러리가 정확한 진행률과 이어보기를 제공하며, 원본 파일을 건드리지 않고 연속 재생목록을 구성합니다.',
      hotspots: [
        '자동 시청 진행률 & 스마트 이어보기 프롬프트',
        '즉시 라이브러리 검색 & ★ 즐겨찾기 필터',
        '원본 파일 보존 비파괴 관리 & 연속 재생',
      ],
      tabs: {
        'media-library': {
          label: '미디어 라이브러리',
          alt: '동영상 썸네일, 정확한 시청률, 즉시 검색 바, 즐겨찾기 필터가 있는 ATBPlayer 미디어 라이브러리',
        },
        playlists: {
          label: '맞춤 재생목록',
          alt: '정리된 동영상 대기열과 연속 재생 버튼을 보여주는 ATBPlayer 재생목록 화면',
        },
      },
    },
    customize: {
      title: '내 취향대로. 오프라인 AI 모델, 휴대용 백업, 완벽한 단축키.',
      subtitle:
        '내장된 Whisper tiny 모델로 즉시 시작하고 필요하면 고정밀 모델을 로컬에 추가하세요. 실시간 자막 미리보기, 단일 파일 .atbbackup 백업, 직관적인 키보드 단축키를 지원합니다.',
      hotspots: [
        '내장 Whisper tiny 모델 별도 설정 없이 즉시 사용',
        '단일 파일 .atbbackup 전체 내보내기 및 복원',
        '다크/라이트 자동 테마 & 전체 단축키 안내',
      ],
      tabs: {
        'ai-models': {
          label: '오프라인 AI 모델 & 설정',
          alt: '로컬 오프라인 Whisper tiny, base, small 모델을 관리하는 ATBPlayer AI 자막 설정 화면',
        },
        shortcuts: {
          label: '키보드 단축키 가이드',
          alt: '재생, 속도, 자막 이동, AB 반복, 창 제어를 정리한 ATBPlayer 내장 단축키 안내 창',
        },
      },
    },
  },
  pricing: {
    title: '투명한 일회성 구매. 구독료는 영원히 없습니다.',
    subtitle:
      '90일 무제한 무료 체험으로 모든 기능을 경험해 보세요. Mac App Store에서 한 번 구매하면 보유한 모든 Mac에서 평생 사용할 수 있습니다.',
    badge: '평생 라이선스',
    tierTitle: 'ATBPlayer Pro',
    priceSub: '일회성 구매 · 평생 소유',
    features: [
      '90일 무료 체험 — 모든 재생, 오프라인 AI 자막, 어학 스튜디오 기능을 부담 없이 무제한 체험',
      'Apple ID 연동 — 별도 회원가입이나 시리얼 키 없이 Mac App Store로 간편하게 라이선스 관리',
      '일회성 구매, 평생 라이선스 — 한 번 결제로 영구 소유, 반복 구독 요금 없음',
      '다중 Mac & 가족 공유 — 동일 Apple ID의 모든 Apple Silicon Mac 및 Apple 가족 공유 지원',
    ],
    cta: 'Mac App Store에서 ATBPlayer Pro 받기',
    guarantee: 'Apple 공식 안전 결제 · 즉시 활성화 · 가족 공유 지원',
    specs: [
      {
        title: 'Apple Silicon 네이티브',
        description:
          'Apple Silicon Mac(M1, M2, M3, M4) 전용 네이티브 최적화로 조용하고 저전력인 재생과 로컬 AI 추론을 제공합니다.',
      },
      {
        title: '시스템 호환성',
        description:
          'macOS 15.0 (Sequoia) 이상을 지원하며 Apple 온디바이스 번역과 네이티브 화면 속 화면을 통합합니다.',
      },
      {
        title: 'Apple 공식 보안',
        description:
          'Mac App Store 샌드박스, Apple 공증, Keychain 보안 저장 및 자동 백그라운드 업데이트를 제공합니다.',
      },
      {
        title: '설계부터 프라이버시 우선',
        description:
          '계정·광고·텔레메트리가 전혀 없습니다. 영상, 자막, 시청 기록은 항상 사용자의 Mac에만 보관됩니다.',
      },
    ],
  },
  conversion: {
    title: 'Mac에서 더 차분하고 스마트하게 감상하고 학습할 준비가 되셨나요?',
    primaryCta: 'Mac App Store에서 다운로드',
    guideCta: '사용자 가이드 읽기',
  },
  footer: {
    copyright: '© 2026 AIToBox.com All rights reserved.',
    privacyPolicy: '개인정보 처리방침',
    communityForum: '커뮤니티 포럼',
    contact: '문의하기',
  },
  lightbox: {
    dialogAria: '고해상도 스크린샷 미리보기',
    closeAria: '스크린샷 미리보기 닫기',
    zoomHint: '클릭하여 크게 보기',
  },
  privacyRedirect: {
    title: 'ATBPlayer 개인정보 처리방침으로 이동 중...',
    message: 'ATBPlayer 개인정보 처리방침으로 이동 중...',
    linkLabel: '개인정보 처리방침으로 이동',
  },
};
