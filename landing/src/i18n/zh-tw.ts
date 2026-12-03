import type { LandingCopy } from './types';

export const zhTw: LandingCopy = {
  meta: {
    title: 'ATBPlayer — 專為 Mac 打造的安靜、極速、本機優先影片播放器與離線 AI 語言學習工作站',
    description:
      '將影片拖放進視窗即可播放。原生 macOS 劇院控制、5 種音效 EQ 預設、經典 Flash (.swf) 支援，以及 100% 離線 Whisper AI 字幕、點擊查字與雙語翻譯——零帳號、零廣告、零追蹤。',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: '播放與聲畫',
      aiStudio: 'AI 字幕學習',
      library: '媒體庫',
      customize: '設定與快捷鍵',
      pricing: '定價',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: '使用指南',
    contactLabel: '聯絡我們',
    selectLanguageAria: '選擇語言',
    menuAria: '切換導覽選單',
    themeToggleAria: '切換深色或淺色外觀',
    switchToDarkLabel: '切換至深色模式',
    switchToLightLabel: '切換至淺色模式',
  },
  hero: {
    badge: '專為 macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) 打造 · 本機優先與隱私保護',
    headline: '靜享本機劇院，',
    subheadline: '內建離線 AI 語言學習工作站',
    description:
      '將影片拖放進視窗，立刻開始播放。透過離線 Whisper 模型精準產生字幕，結合 Apple 裝置端翻譯顯示雙語對照，點擊任意單字即可查閱辭典與發音——全程留在你的 Mac 本機，沒有 Wi-Fi 也能流暢使用。',
    primaryCta: '前往 Mac App Store 下載',
    guideCta: '閱讀使用指南',
    exploreCta: '探索核心亮點 ↓',
    hotspots: [
      '支援 MP4、MOV、WebM、MKV/AVI 與經典 Flash (.swf)',
      '100% 離線 Whisper AI 字幕與點擊即時查字',
      '零帳號 · 零廣告 · 零遙測追蹤',
    ],
    imageAlt: 'ATBPlayer 正在 macOS 上播放帶有清晰雙語字幕與浮動劇院控制列的影片',
  },
  whoNeeds: {
    badge: '4 大核心情境',
    title: '誰最需要 ATBPlayer？',
    description:
      '如果只是偶爾在瀏覽器看短片，系統預設播放器已經夠用。但只要你常看本機電影、透過外語影劇與課程練聽力，或在意 Mac 上的純淨隱私體驗，ATBPlayer 都會大幅提升你的日常體驗：',
    cards: [
      {
        icon: 'cinema',
        title: '本機影音與收藏愛好者',
        description:
          '開箱即播 MP4、MOV、WebM、各類音訊甚至經典 Flash (.swf) 動畫。透過開啟檔案 (⌘O) 自動在本機準備 MKV、AVI、FLV、WMV，搭配自動淡出控制列、觸控式軌跡板手勢與 5 種音效預設。',
        linkLabel: '探索播放與聲畫體驗 →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: '外語電影與課程學習者',
        description:
          '把每部外語影片或講座變成互動式語言課堂。離線 Whisper 產生字幕、Apple 裝置端雙語翻譯、點擊單字即時查辭典與發音、可搜尋同步字幕稿，以及單手 AB 單句循環跟讀。',
        linkLabel: '探索離線 AI 學習室 →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: '重視隱私的 Mac 使用者',
        description:
          '你的影片、字幕與觀看紀錄 100% 保留在本機 Mac。零帳號、零廣告、零追蹤，支援鑰匙圈加密保存自訂端點，並可匯出單檔 .atbbackup 完整備份。',
        linkLabel: '探索離線模型與備份 →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: '課程與片單整理達人',
        description:
          '再也不必在層層資料夾裡尋找上次看到哪裡。媒體庫自動記錄精準觀看進度與智慧續播提示，搭配星號收藏、即時搜尋與連續播放清單，一切井然有序。',
        linkLabel: '探索媒體庫與播放清單 →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: '拖放即播，每個手勢與細節都原生融入 Mac。',
      subtitle:
        '專心觀影時浮動控制列自動隱去，移動游標即刻滑順現身；專為 Apple Silicon 原生最佳化，流暢安靜又省電。',
      hotspots: [
        '[軌跡板手勢] 雙指滑動快轉、捏合縮放與音量調整',
        '[P] 系統原生子母畫面 (PiP) 輕鬆多工',
        '5 種即時音效 EQ · 多音軌切換 · Flash (.swf) 支援',
      ],
      tabs: {
        dropzone: {
          label: '拖放歡迎頁與格式支援',
          alt: 'ATBPlayer 簡潔的拖放歡迎畫面，支援影片、音訊、MKV 自動準備與 Flash .swf 播放',
        },
        controls: {
          label: '浮動劇院控制列',
          alt: 'ATBPlayer 播放視窗標註圖，呈現左側導覽列、時間軸、倍速循環與浮動劇院控制列',
        },
        'audio-eq': {
          label: '音效 EQ 與播放檢閱器',
          alt: 'ATBPlayer 播放與效果檢閱器，展示 5 種即時音效 EQ 預設、子母畫面與字幕同步微調',
        },
      },
    },
    'ai-studio': {
      title: '離線 AI 字幕與語言學習工作站，音訊絕不上傳雲端。',
      subtitle:
        '在 Mac 本機透過 Whisper 一鍵將語音轉為字幕，搭配 Apple 裝置端翻譯呈現雙語字幕；點擊任意單字即時查詢釋義與發音，並在同步字幕稿側邊欄全文檢索。',
      hotspots: [
        '100% 裝置端離線 Whisper 語音辨識',
        'Apple 裝置端原生雙語翻譯',
        '[AB] 單手單句循環與同步字幕稿檢索',
      ],
      tabs: {
        'ai-menu': {
          label: '離線 AI 字幕與翻譯選單',
          alt: 'ATBPlayer 字幕與翻譯選單，展示一鍵離線 Whisper 轉錄與雙語翻譯模式',
        },
        'word-lookup': {
          label: '點擊查字與同步字幕稿',
          alt: 'ATBPlayer 畫面中點擊字幕單字顯示辭典查詢彈窗，並同步呈現可搜尋的字幕稿面板',
        },
      },
    },
    library: {
      title: '看到哪裡自動記住，媒體庫與連續播放清單一目了然。',
      subtitle:
        '不必再翻找資料夾回憶進度。媒體庫清楚呈現縮圖與觀看百分比，提供一鍵續播與多集連續播放佇列——完全無損，絕不修改或刪除你的原始檔案。',
      hotspots: [
        '自動記錄觀看進度與智慧續播提示',
        '即時庫內搜尋與 ★ 收藏篩選',
        '無損原檔管理與連續播放清單',
      ],
      tabs: {
        'media-library': {
          label: '媒體庫與觀看進度',
          alt: 'ATBPlayer 媒體庫畫面，顯示影片縮圖、觀看百分比、即時搜尋列與收藏篩選',
        },
        playlists: {
          label: '精選播放清單',
          alt: 'ATBPlayer 播放清單畫面，顯示整理好的播放佇列與連續播放按鈕',
        },
      },
    },
    customize: {
      title: '隨心客製：離線 AI 模型、可攜備份與完整快捷鍵。',
      subtitle:
        '內建即開即用的 Whisper tiny 模型，亦可按需在本機下載更高精度的 base/small 模型；即時預覽字幕大小、單檔匯出 .atbbackup 備份，並用全套快捷鍵流暢操作。',
      hotspots: [
        '內建 Whisper tiny 模型免設定即刻啟用',
        '單檔 .atbbackup 完整匯出與匯入',
        '自適應深淺色外觀與完整快捷鍵指南',
      ],
      tabs: {
        'ai-models': {
          label: '離線 AI 模型與偏好設定',
          alt: 'ATBPlayer 設定視窗中的 AI 字幕分頁，展示本機離線 Whisper tiny、base 與 small 模型',
        },
        shortcuts: {
          label: '鍵盤快捷鍵一覽',
          alt: 'ATBPlayer 內建鍵盤快捷鍵視窗，涵蓋播放、倍速、字幕導覽、AB 循環與視窗快捷鍵',
        },
      },
    },
  },
  pricing: {
    title: '透明一次性買斷，絕無訂閱費用。',
    subtitle: '享有 90 天無限制全功能免費試用。在 Mac App Store 一次購買，即可在你的所有 Mac 上終身擁有。',
    badge: '終身買斷授權',
    tierTitle: 'ATBPlayer Pro',
    priceSub: '一次性買斷 · 終身所有權',
    features: [
      '90 天全功能免費試用 — 零負擔完整體驗所有播放、離線 AI 字幕與語言學習功能',
      '綁定你的 Apple ID — 透過 Mac App Store 無縫管理授權，免註冊帳號或保存序號',
      '一次性買斷，終身授權 — 買斷一次永久擁有，無任何月費或年費訂閱',
      '多台 Mac 與家人共享 — 同一 Apple ID 下的所有 Apple Silicon Mac 皆可使用，並支援家人共享',
    ],
    cta: '前往 Mac App Store 取得 ATBPlayer Pro',
    guarantee: '透過 Apple 安全結帳 · 購買立即啟用 · 支援家人共享',
    specs: [
      {
        title: 'Apple Silicon 原生打造',
        description: '專為 Apple Silicon（M1 / M2 / M3 / M4）原生最佳化，觀影安靜流暢、本機 AI 推論高效省電。',
      },
      {
        title: '現代 macOS 系統整合',
        description: '支援 macOS 15.0 (Sequoia) 以上版本，深度整合 Apple 裝置端翻譯與原生子母畫面。',
      },
      {
        title: 'Apple 官方安全保障',
        description: 'Mac App Store 沙盒機制、Apple 官方公證、鑰匙圈金鑰保護與背景靜默更新。',
      },
      {
        title: '天生本機優先與隱私設計',
        description: '零帳號、零廣告、零追蹤。你的影片、字幕與觀看紀錄始終留在你的 Mac 上。',
      },
    ],
  },
  conversion: {
    title: '準備好在 Mac 上體驗更安靜、更聰明的觀影與語言學習了嗎？',
    primaryCta: '前往 Mac App Store 下載',
    guideCta: '閱讀使用指南',
  },
  footer: {
    copyright: '© 2026 AIToBox.com 保留所有權利。',
    privacyPolicy: '隱私權政策',
    communityForum: '社群論壇',
    contact: '聯絡我們',
  },
  lightbox: {
    dialogAria: '高解析度截圖預覽',
    closeAria: '關閉截圖預覽',
    zoomHint: '點擊截圖檢視大圖',
  },
  privacyRedirect: {
    title: '正在前往 ATBPlayer 隱私權政策...',
    message: '正在前往 ATBPlayer 隱私權政策...',
    linkLabel: '繼續檢視隱私權政策',
  },
};
