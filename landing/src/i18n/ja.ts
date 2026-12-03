import type { LandingCopy } from './types';

export const ja: LandingCopy = {
  meta: {
    title: 'ATBPlayer — Mac 向け高速・ローカルファースト動画プレーヤー＆オフライン AI 語学スタジオ',
    description:
      '動画をドロップするだけですぐ再生。ネイティブ macOS シネマ操作、5 種類のオーディオ EQ、Flash (.swf) 対応、100% オフライン Whisper AI 字幕・単語クリック辞書・二言語翻訳を搭載。アカウント・広告・追跡ゼロ。',
  },
  header: {
    platformPill: 'Apple Silicon',
    nav: {
      playback: '再生とサウンド',
      aiStudio: 'AI 字幕スタジオ',
      library: 'ライブラリ',
      customize: '設定とショートカット',
      pricing: '価格',
    },
    appStoreCta: 'Mac App Store',
    userGuideCta: 'ユーザーガイド',
    contactLabel: 'お問い合わせ',
    selectLanguageAria: '言語を選択',
    menuAria: 'ナビゲーションメニューを開閉',
    themeToggleAria: 'ダークモードとライトモードを切り替え',
    switchToDarkLabel: 'ダークモードに切り替え',
    switchToLightLabel: 'ライトモードに切り替え',
  },
  hero: {
    badge: 'macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) 専用設計 · ローカルファースト＆プライバシー重視',
    headline: '静かで快適な Mac 映画館。',
    subheadline: 'オフライン AI 語学スタジオを標準搭載',
    description:
      '動画をウィンドウにドロップするだけですぐ再生。オフライン Whisper モデルで高精度な字幕を生成し、Apple オンデバイス翻訳で二言語表示、気になる単語をクリックするだけで即座に辞書を引けます——Wi-Fi がない環境でもすべて Mac 内で完結します。',
    primaryCta: 'Mac App Store でダウンロード',
    guideCta: 'ユーザーガイド',
    exploreCta: '主な特徴を見る ↓',
    hotspots: [
      'MP4 / MOV / WebM / MKV・AVI / Flash (.swf) を軽快に再生',
      '100% オフライン Whisper AI 字幕＆ワンクリック辞書',
      'アカウント不要 · 広告ゼロ · トラッキングゼロ',
    ],
    imageAlt: 'macOS 上で鮮明な二言語字幕とフローティング操作バーを表示して再生中の ATBPlayer',
  },
  whoNeeds: {
    badge: '4 つの活用シーン',
    title: 'ATBPlayer はこんな方に最適です',
    description:
      'ブラウザの短い動画を見るだけなら標準プレーヤーで十分です。ローカル映画鑑賞や語学学習、そしてプライバシーを大切にする Mac ユーザーにとって、ATBPlayer は毎日の視聴体験を一新します。',
    cards: [
      {
        icon: 'cinema',
        title: 'ローカル動画・映画ファン',
        description:
          'MP4、MOV、WebM、音楽ファイル、クラシックな Flash (.swf) までそのまま再生。MKV・AVI・FLV・WMV も「ファイルを開く」(⌘O) で自動ローカル準備し、フローティング UI・トラックパッド操作・5 種の EQ で楽しめます。',
        linkLabel: '再生とサウンドを見る →',
        targetAnchor: '#playback',
      },
      {
        icon: 'language',
        title: '海外映画・講義で語学を学ぶ方',
        description:
          'あらゆる動画をインタラクティブな語学教材に。オフライン Whisper 字幕、Apple オンデバイス二言語翻訳、単語クリック辞書と発音、検索可能な同期トランスクリプト、片手で操れる AB リピートを搭載。',
        linkLabel: 'AI 字幕スタジオを見る →',
        targetAnchor: '#ai-studio',
      },
      {
        icon: 'privacy',
        title: 'プライバシー重視の Mac ユーザー',
        description:
          '動画、字幕、視聴履歴はすべてあなたの Mac に保存されます。アカウント・広告・トラッキングは一切なし。Keychain 保護の独自 API 連携や単一ファイル .atbbackup にも対応します。',
        linkLabel: 'AI モデルとバックアップを見る →',
        targetAnchor: '#customize',
      },
      {
        icon: 'library',
        title: '講座・動画コレクションを整理したい方',
        description:
          '深いフォルダから前回の続きを探す必要はありません。自動視聴進捗、ワンクリック再開、お気に入り絞り込み、高速検索、連続再生プレイリストでコレクションをすっきり管理できます。',
        linkLabel: 'ライブラリとプレイリストを見る →',
        targetAnchor: '#library',
      },
    ],
  },
  sections: {
    playback: {
      title: '軽快なローカル再生。Mac らしい自然なジェスチャーとサウンド。',
      subtitle:
        '視聴中は操作バーが静かにフェードアウトし、ポインタを動かすと滑らかに再表示。Apple Silicon 向けに最適化された静かで軽快な再生体験を提供します。',
      hotspots: [
        '[トラックパッド] 2 本指シーク・ピンチ拡大・音量調整',
        '[P] システムネイティブのピクチャ・イン・ピクチャ',
        '5 種類のリアルタイム EQ · 多音声トラック · Flash (.swf)',
      ],
      tabs: {
        dropzone: {
          label: 'ドロップ画面と対応形式',
          alt: 'ドラッグ＆ドロップで動画・音声・MKV 自動変換・Flash .swf を開ける ATBPlayer のウェルカム画面',
        },
        controls: {
          label: 'フローティング操作バー',
          alt: 'サイドバー、タイムライン、再生速度、フローティングシネマコントロールを示した ATBPlayer 再生画面',
        },
        'audio-eq': {
          label: 'オーディオ EQ とインスペクタ',
          alt: '5 種類のオーディオ EQ プリセット、ピクチャ・イン・ピクチャ、字幕同期を表示した再生インスペクタ',
        },
      },
    },
    'ai-studio': {
      title: 'クラウド送信ゼロのオフライン AI 字幕＆語学学習スタジオ。',
      subtitle:
        'Mac 内で Whisper が音声を文字起こしし、Apple オンデバイス翻訳で二言語字幕を並列表示。単語をクリックするだけで辞書と発音を確認でき、同期トランスクリプトから任意のセリフへ瞬時にジャンプできます。',
      hotspots: [
        '100% オンデバイス Whisper 音声認識',
        'Apple オンデバイス二言語翻訳',
        '[AB] 片手セリフループ＆全文検索トランスクリプト',
      ],
      tabs: {
        'ai-menu': {
          label: 'オフライン AI 字幕メニュー',
          alt: 'ワンクリックのオフライン Whisper 字幕生成と二言語翻訳モードを表示した字幕メニュー',
        },
        'word-lookup': {
          label: '単語クリック辞書とトランスクリプト',
          alt: '字幕の単語クリック辞書ポップアップと検索可能な同期トランスクリプトパネル',
        },
      },
    },
    library: {
      title: '視聴位置を自動記憶。スマート再開と連続プレイリスト。',
      subtitle:
        'どこまで観たかを自動で記録し、次回はワンクリックで再開。お気に入りや検索、連続再生プレイリストを使いながら、元の動画ファイルには一切手を加えません。',
      hotspots: [
        '自動視聴進捗とスマート再開プロンプト',
        '瞬時のライブラリ検索＆★ お気に入りフィルタ',
        '元ファイルを変更しない非破壊ライブラリ＆連続再生',
      ],
      tabs: {
        'media-library': {
          label: 'メディアライブラリ',
          alt: 'サムネイル、視聴進捗率、検索バー、お気に入りフィルタを表示したメディアライブラリ',
        },
        playlists: {
          label: 'プレイリスト',
          alt: '動画キューと連続再生ボタンを備えた ATBPlayer のプレイリスト画面',
        },
      },
    },
    customize: {
      title: '自分好みに最適化。ローカル AI モデル、バックアップ、充実のショートカット。',
      subtitle:
        '同梱の Whisper tiny モデルですぐ始められ、必要に応じて高精度モデルをローカル追加可能。リアルタイムプレビュー付き字幕設定、単一ファイル .atbbackup、豊富なキーボード操作を備えています。',
      hotspots: [
        '同梱 Whisper tiny モデルで設定不要の即起動',
        '単一ファイル .atbbackup でまるごと移行・復元',
        'ダーク/ライト自動切替＆ショートカット一覧モーダル',
      ],
      tabs: {
        'ai-models': {
          label: 'オフライン AI モデルと設定',
          alt: 'ローカルオフラインの Whisper tiny・base・small モデルを管理する ATBPlayer 設定画面',
        },
        shortcuts: {
          label: 'キーボードショートカット一覧',
          alt: '再生、速度、字幕移動、AB ループ、ウィンドウ操作をまとめたショートカットモーダル',
        },
      },
    },
  },
  pricing: {
    title: '明快な買い切り価格。サブスクリプションは一切ありません。',
    subtitle:
      '90 日間のフル機能無料トライアルですべてを体験できます。Mac App Store で一度購入すれば、すべての Mac で永久に利用可能です。',
    badge: '買い切りライセンス',
    tierTitle: 'ATBPlayer Pro',
    priceSub: '一度の購入 · 永久所有',
    features: [
      '90 日間無料トライアル — すべての再生・オフライン AI 字幕・語学学習機能を制限なくお試し可能',
      'Apple ID に紐付け — 独自アカウント登録やシリアル管理なしで Mac App Store からシームレスに利用',
      '買い切り・永久ライセンス — 月額・年額課金なしで一度購入すればずっと使えます',
      '複数 Mac ＆ファミリー共有 — 同じ Apple ID の全 Apple Silicon Mac とファミリー共有に対応',
    ],
    cta: 'Mac App Store で ATBPlayer Pro を入手',
    guarantee: 'Apple 公式の安全な決済 · 即時有効化 · ファミリー共有対応',
    specs: [
      {
        title: 'Apple Silicon ネイティブ',
        description:
          'Apple Silicon (M1 / M2 / M3 / M4) 専用に最適化。静かで省電力な動画再生と高速なローカル AI 推論を実現します。',
      },
      {
        title: 'システム要件',
        description:
          'macOS 15.0 (Sequoia) 以降に対応。Apple オンデバイス翻訳とネイティブのピクチャ・イン・ピクチャを統合しています。',
      },
      {
        title: 'Apple 公式セキュリティ',
        description:
          'Mac App Store サンドボックス、Apple 公証、Keychain による秘密情報保護、自動アップデートに対応。',
      },
      {
        title: '設計からのプライバシー保護',
        description:
          'アカウント不要・広告なし・トラッキングなし。動画も字幕も視聴履歴も Mac の外に出ません。',
      },
    ],
  },
  conversion: {
    title: 'Mac での映画鑑賞と語学学習を、もっと静かでスマートに。',
    primaryCta: 'Mac App Store でダウンロード',
    guideCta: 'ユーザーガイドを読む',
  },
  footer: {
    copyright: '© 2026 AIToBox.com All rights reserved.',
    privacyPolicy: 'プライバシーポリシー',
    communityForum: 'コミュニティフォーラム',
    contact: 'お問い合わせ',
  },
  lightbox: {
    dialogAria: '高解像度スクリーンショットプレビュー',
    closeAria: 'スクリーンショットプレビューを閉じる',
    zoomHint: 'クリックして拡大表示',
  },
  privacyRedirect: {
    title: 'ATBPlayer プライバシーポリシーへ移動しています...',
    message: 'ATBPlayer プライバシーポリシーへ移動しています...',
    linkLabel: 'プライバシーポリシーへ進む',
  },
};
