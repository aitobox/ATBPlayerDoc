import type { LandingCopy } from './types';

export const zh: LandingCopy = {
  meta: {
    title: 'ATBPlayer — 专为 Mac 打造的安静、极速、本地优先视频播放器与离线 AI 语言学习工作站',
    description:
      '将影片拖入窗口即刻播放。原生 macOS 影院控制、5 种音效 EQ 预设、经典 Flash (.swf) 支持，以及 100% 离线 Whisper AI 字幕、点击查词与双语翻译——零账号、零广告、零追踪。',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: '播放与声画',
      aiStudio: 'AI 字幕学习',
      library: '媒体库',
      customize: '设置与快捷键',
      pricing: '定价',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: '用户指南',
    contactLabel: '联系我们',
    selectLanguageAria: '选择语言',
    menuAria: '切换导航菜单',
    themeToggleAria: '切换深色或浅色外观',
    switchToDarkLabel: '切换到深色模式',
    switchToLightLabel: '切换到浅色模式',
  },
  hero: {
    badge: '专为 macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) 打造 · 本地优先与隐私保护',
    headline: '静享本地影院，',
    subheadline: '内置离线 AI 语言学习工作站',
    description:
      '将影片拖入窗口，即刻开始播放。利用离线 Whisper 模型精准生成字幕，借助 Apple 设备端翻译呈现双语对照，点击任意单词即可查词与听读发音——全程留在你的 Mac 本地，断网也能流畅使用。',
    primaryCta: '前往 Mac App Store 下载',
    guideCta: '阅读用户指南',
    exploreCta: '探索核心亮点 ↓',
    hotspots: [
      '支持 MP4、MOV、WebM、MKV/AVI 与经典 Flash (.swf)',
      '100% 离线 Whisper AI 字幕与点击即时查词',
      '零账号 · 零广告 · 零数据追踪',
    ],
    imageAlt: 'ATBPlayer 正在 macOS 上播放带有清晰双语字幕与悬浮影院控制条的视频',
  },
  whoNeeds: {
    badge: '4 大核心场景',
    title: '谁最需要 ATBPlayer？',
    description:
      '如果你只是偶尔在浏览器里看几分钟短视频，系统自带工具已经足够。但只要你常看本地影片、用外语影视或课程练听力，或是看重 Mac 上的纯净隐私体验，ATBPlayer 都会让你眼前一亮：',
    cards: [
      {
        icon: 'cinema',
        title: '本地影音与收藏爱好者',
        description:
          '开箱即播 MP4、MOV、WebM、各类音频乃至经典 Flash (.swf) 动画。通过打开文件 (⌘O) 自动在本地准备 MKV、AVI、FLV、WMV，配合自动淡出控制栏、触控板手势与 5 种音效预设，沉浸感拉满。',
        linkLabel: '探索播放与声画体验 →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: '外语影视与公开课学习者',
        description:
          '把任意外语电影或课程变成交互式语言课堂。本地 Whisper 离线生成字幕，结合 Apple 设备端双语翻译、点击字幕单词即时查词与发音、全文可检索字幕脚本以及单手 AB 单句循环跟读。',
        linkLabel: '探索离线 AI 学习室 →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: '注重隐私的 Mac 用户',
        description:
          '你的影片、字幕与观看记录 100% 保存在本地 Mac 上。零账号、零广告、零追踪；支持钥匙串安全存储自备接口，并可随时导出单文件 .atbbackup 备份。',
        linkLabel: '探索离线模型与备份 →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: '系列课程与片单整理者',
        description:
          '告别在层层文件夹里翻找进度。媒体库自动记录精确观看百分比与智能断点续播，支持星标收藏、瞬时搜索以及连续播放列表，让大片单井井有条。',
        linkLabel: '探索媒体库与播放列表 →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: '拖放即播，每一处手势与声效都原生契合 Mac。',
      subtitle:
        '静心观影时悬浮控制栏自动淡出，移动指针即刻优雅浮现；针对 Apple Silicon 原生优化，画面流畅且安静省电。',
      hotspots: [
        '[触控板手势] 双指滑动快进、捏合缩放与音量调节',
        '[P] 系统原生画中画浮窗随时多任务',
        '5 种实时音效 EQ · 多音轨切换 · Flash (.swf) 支持',
      ],
      tabs: {
        dropzone: {
          label: '拖放欢迎页与格式支持',
          alt: 'ATBPlayer 简洁的拖放欢迎界面，支持视频、音频、MKV 自动转码准备及 Flash .swf 播放',
        },
        controls: {
          label: '悬浮影院控制栏',
          alt: 'ATBPlayer 播放界面标注图，展示左侧导航栏、进度条、倍速循环与悬浮影院控制条',
        },
        'audio-eq': {
          label: '音效 EQ 与播放检视器',
          alt: 'ATBPlayer 播放与效果检视器，展示 5 种实时音效 EQ 预设、画中画与字幕同步微调',
        },
      },
    },
    'ai-studio': {
      title: '离线 AI 字幕与语言学习工作站，音频绝不上传云端。',
      subtitle:
        '在 Mac 本地用 Whisper 一键识别语音生成字幕，配合 Apple 设备端翻译实现双语对照；点击字幕中的任意单词即可弹窗释义与朗读，侧边栏字幕脚本全文可搜、随点随跳。',
      hotspots: [
        '100% 本地离线 Whisper 语音转字幕',
        'Apple 设备端原生双语翻译',
        '[AB] 单手单句循环与实时同步字幕脚本',
      ],
      tabs: {
        'ai-menu': {
          label: '离线 AI 字幕与翻译菜单',
          alt: 'ATBPlayer 字幕与翻译菜单，展示一键本地 Whisper 生成字幕与双语显示模式',
        },
        'word-lookup': {
          label: '点击查词与同步字幕脚本',
          alt: 'ATBPlayer 播放画面中点击字幕单词弹出词典释义，右侧同步显示可检索的字幕脚本面板',
        },
      },
    },
    library: {
      title: '看过哪里自动记住，媒体库与连续播放列表一目了然。',
      subtitle:
        '无需反复在访达中寻找上次看到的文件。媒体库以清晰缩略图展示观看进度与智能续播提示，并支持自由编排连续播放队列——全程无损，绝不改动或删除磁盘原文件。',
      hotspots: [
        '自动记录观看进度与一键断点续播',
        '即时库内检索与 ★ 仅看收藏筛选',
        '无损原文件管理与连续播放队列',
      ],
      tabs: {
        'media-library': {
          label: '媒体库与续播进度',
          alt: 'ATBPlayer 媒体库界面，展示影片缩略图、观看百分比进度、搜索栏与收藏筛选',
        },
        playlists: {
          label: '自定义播放列表',
          alt: 'ATBPlayer 播放列表界面，展示分组队列与连续播放按钮',
        },
      },
    },
    customize: {
      title: '一切由你掌控：离线 AI 模型、便携备份与全键盘快捷键。',
      subtitle:
        '内置开箱即用的 Whisper tiny 轻量模型，也可按需在本地下载更高精度的 base/small 模型；实时预览字幕字号，一键导出单文件 .atbbackup 备份，并用全套快捷键高效操控。',
      hotspots: [
        '内置 Whisper tiny 模型零配置即刻可用',
        '单文件 .atbbackup 全量导出与恢复',
        '自适应深浅色外观与完整快捷键速查表',
      ],
      tabs: {
        'ai-models': {
          label: '离线 AI 模型与偏好设置',
          alt: 'ATBPlayer 设置窗口中的 AI 字幕分页，展示本地离线 Whisper tiny、base 与 small 模型管理',
        },
        shortcuts: {
          label: '键盘快捷键一览',
          alt: 'ATBPlayer 内置键盘快捷键面板，涵盖播放控制、倍速、字幕导航、AB 循环与窗口快捷键',
        },
      },
    },
  },
  pricing: {
    title: '透明一次性买断，绝无订阅套路。',
    subtitle: '提供 90 天无限制全功能免费试用。在 Mac App Store 一次购买，即可在你的所有 Mac 上终身享用。',
    badge: '终身买断授权',
    tierTitle: 'ATBPlayer Pro',
    priceSub: '一次性买断 · 终身所有权',
    features: [
      '90 天全功能免费试用 — 零门槛体验全部影院播放、离线 AI 字幕与语言学习功能',
      '绑定你的 Apple ID — 通过 Mac App Store 无缝管理授权，无需注册账号或保存激活码',
      '一次性买断，终身授权 — 一次付费永久拥有，告别按月/按年续费焦虑',
      '多设备与家人共享 — 同一 Apple ID 下的所有 Apple Silicon Mac 通用，并支持苹果家人共享',
    ],
    cta: '前往 Mac App Store 获取 ATBPlayer Pro',
    guarantee: '由 Apple 官方安全结算 · 购买即刻生效 · 支持家人共享',
    specs: [
      {
        title: 'Apple Silicon 原生架构',
        description: '专为 Apple Silicon（M1 / M2 / M3 / M4）原生编译优化，播放冷静流畅、本地 AI 推理高效省电。',
      },
      {
        title: '现代 macOS 深度集成',
        description: '支持 macOS 15.0 (Sequoia) 及更高版本，原生调用 Apple 设备端翻译与系统级画中画。',
      },
      {
        title: 'Apple 官方安全体系',
        description: 'Mac App Store 沙盒运行、Apple 官方公证、钥匙串密钥加密存储与静默自动更新。',
      },
      {
        title: '天生本地优先与隐私保护',
        description: '零账号、零广告、零遥测追踪，你的影音收藏、字幕与观看记录完全掌握在自己手中。',
      },
    ],
  },
  conversion: {
    title: '准备好在 Mac 上享受更安静、更聪明的观影与语言学习体验了吗？',
    primaryCta: '前往 Mac App Store 下载',
    guideCta: '阅读用户指南',
  },
  footer: {
    copyright: '© 2026 AIToBox.com 保留所有权利。',
    privacyPolicy: '隐私政策',
    communityForum: '社区论坛',
    contact: '联系我们',
  },
  lightbox: {
    dialogAria: '高清截图预览',
    closeAria: '关闭截图预览',
    zoomHint: '点击截图查看大图',
  },
  privacyRedirect: {
    title: '正在跳转至 ATBPlayer 隐私政策...',
    message: '正在跳转至 ATBPlayer 隐私政策...',
    linkLabel: '继续查看隐私政策',
  },
};
