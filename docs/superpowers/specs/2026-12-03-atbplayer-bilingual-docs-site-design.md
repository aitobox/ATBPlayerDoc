# ATBPlayer Bilingual Documentation Site Design

**Date:** 2026-12-03  
**Repository:** `aitobox/ATBPlayerDoc`  
**Production Domain:** `https://player.aitobox.com` (configured via root `CNAME`)  
**Scope Size:** Project (multilingual Zensical theme scaffold, English docs migration & hazard fixes, full Simplified Chinese rebuild, and GitHub Pages CI deployment)

---

## 1. Intent & Why

Build the official bilingual (**English** and **Simplified Chinese**) static documentation site for **ATBPlayer** on GitHub Pages (`https://player.aitobox.com`), powered by the **ATB Zensical Theme Starter** (`Glacier & Ocean Tech` design system, Apple glassmorphic UI, 23 Markdown extensions, and CJK ASCII diagram normalization).

The English guide in `docs/guide/en/` reflects the current **Mac App Store** release of ATBPlayer (macOS 15.0+ Sequoia, Apple Silicon M1–M4, local-first playback, offline Whisper AI subtitles, Apple On-Device Translation, click-to-lookup dictionary, Flash `.swf` support, and `.atbbackup` backups). Meanwhile, `docs/guide/zh-cn/` is severely outdated (describing an older React Native / Intel / yt-dlp / YouTube login build). This project establishes `docs/en/` as the canonical English documentation site first, fixes discovered content and template hazards, and then rebuilds `docs/zh/` 1:1 from the finalized English documentation.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **English-first staged delivery**: Migrate, polish, build, and verify the complete English Zensical site (`docs/en/` → `site/en/`) before translating and building the Simplified Chinese site (`docs/zh/` → `site/zh/`).
- **Single source of truth (Approach A)**: Retire the legacy `docs/guide/` directory after migration so `docs/en/` and `docs/zh/` are the sole documentation trees.
- **1:1 mirrored page slugs across EN & ZH**: Every page uses identical filenames/URLs across `/en/` and `/zh/` so switching languages from any chapter preserves the exact page path.
- **Fix all identified hazards**:
  1. Remove ATBCmder leftovers (`FTP, SFTP, WebDAV, or Samba` and `cmder@aitobox.com`) from `privacy_policy.md`, replacing them with accurate ATBPlayer network/privacy disclosures and `aitobox@outlook.com`.
  2. Rebrand and narrow `root_index.html` and `language-detector.js` from ATBCmder's 11 languages to ATBPlayer's active languages (`en`, `zh`) and `https://player.aitobox.com`, eliminating 404 redirects for non-EN/ZH visitors.
  3. Ensure Markdown list blank-line spacing (MD032) passes `scripts/format_markdown_lists.py --check` so Python-Markdown does not collapse lists into inline text.
- **Automated GitHub Pages deployment**: Add a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds both `en` and `zh` sites, copies `root_index.html` and `CNAME` into `site/`, and deploys to GitHub Pages on pushes to `main`.
- **Extensible multilingual foundation**: Keep the standard `zensical.<lang>.toml` + `docs/<lang>/` layout so additional languages (`ja`, `de`, `fr`, etc.) can be added later without restructuring.

### Non-Goals
- Translating into languages beyond English (`en`) and Simplified Chinese (`zh`) in this phase.
- Capturing new Chinese-localized app screenshots (the Chinese site will reuse the 10 existing screenshots with Chinese alt text/captions for now).
- Redesigning the `Glacier & Ocean Tech` CSS theme or adding custom marketing landing-page layouts outside Zensical's Material structure.
- Adding a Product Hunt embed badge or extra legal pages (e.g., Terms of Service) beyond Privacy Policy.

### Anti-Goals
- Leaving broken internal links (e.g., leftover `README.md` or `user-guide.md` links) or 404 language redirects on `player.aitobox.com`.
- Carrying over outdated features from `docs/guide/zh-cn/` (yt-dlp downloading, YouTube cookie login, Intel x86_64, network proxy) into the rebuilt Chinese docs.
- Duplicating English content across both `docs/guide/en/` and `docs/en/`.

---

## 3. Approaches Considered

### Approach A (Selected): Clean Migration to Standard `docs/en/` + `docs/zh/`
- Scaffold the repository with `atb-zensical-theme-starter` in multilingual mode (`zensical.en.toml`, `zensical.zh.toml`, `overrides/`, `scripts/`, `test.sh`, `root_index.html`).
- Migrate `docs/guide/en/` content and its 10 images into `docs/en/`, fix `privacy_policy.md`, adapt links for Zensical, and verify the EN build first.
- Translate every finalized page in `docs/en/` 1:1 into `docs/zh/` (reusing the 10 images in `docs/zh/images/`), verify the bilingual build, and delete the legacy `docs/guide/` tree.
- **Trade-offs**: Cleanest single-source-of-truth structure, zero content drift, trivial future expansion to more languages. Only trade-off is changing legacy GitHub blob paths (`docs/guide/en/...` → `docs/en/...`).

### Approach B (Rejected): Keep `docs/guide/en/` Untouched + Mirror into `docs/en/` & `docs/zh/`
- Preserve `docs/guide/en/` as a raw upstream folder and duplicate files into `docs/en/` and `docs/zh/`.
- **Trade-offs**: Avoids changing `docs/guide/en/` paths if an external sync script relied on them, but doubles storage of Markdown and PNG assets and creates ongoing sync drift. Rejected in favor of Approach A.

---

## 4. Architecture & Decided Configuration

### 4.1 Directory Structure

```text
ATBPlayerDoc/
├── .github/workflows/deploy.yml       # GitHub Pages CI build & deploy
├── CNAME                              # player.aitobox.com (preserved & copied to site/CNAME)
├── requirements.txt                   # Zensical + Markdown extension dependencies
├── root_index.html                    # Root `/` language auto-redirect (en/zh only)
├── test.sh                            # Local build, lint, preview script (copies root_index.html & CNAME)
├── zensical.en.toml                   # English site config (docs/en -> site/en)
├── zensical.zh.toml                   # Simplified Chinese site config (docs/zh -> site/zh)
├── overrides/                         # Apple glassmorphic Jinja2 overrides from starter
│   ├── main.html
│   └── partials/
│       ├── copyright.html
│       ├── header.html
│       └── source.html
├── scripts/
│   └── format_markdown_lists.py       # MD032 blank-line checker/fixer
└── docs/
    ├── en/
    │   ├── index.md                   # Migrated from docs/guide/en/README.md
    │   ├── 01-getting-started.md
    │   ├── 02-playback-and-controls.md
    │   ├── 03-ai-subtitles-and-learning.md
    │   ├── 04-library-and-playlists.md
    │   ├── 05-settings-and-backup.md
    │   ├── 06-shortcuts-and-faq.md
    │   ├── privacy_policy.md          # Fixed for ATBPlayer
    │   ├── images/                    # 10 screenshots migrated from docs/guide/en/images/
    │   ├── javascripts/               # ascii-diagram.js, katex.js, language-detector.js
    │   ├── stylesheets/               # extra.css
    │   └── vendor/katex/              # Bundled offline KaTeX assets
    └── zh/
        ├── index.md                   # Rebuilt 1:1 from docs/en/index.md
        ├── 01-getting-started.md
        ├── 02-playback-and-controls.md
        ├── 03-ai-subtitles-and-learning.md
        ├── 04-library-and-playlists.md
        ├── 05-settings-and-backup.md
        ├── 06-shortcuts-and-faq.md
        ├── privacy_policy.md          # Translated from fixed docs/en/privacy_policy.md
        ├── images/                    # Reused 10 screenshots from docs/en/images/
        ├── javascripts/               # ascii-diagram.js, katex.js, language-detector.js
        ├── stylesheets/               # extra.css
        └── vendor/katex/              # Bundled offline KaTeX assets
```

### 4.2 Site Metadata, Header & Footer Configuration

- **`site_name`**: `"ATBPlayer"` (EN) / `"ATBPlayer"` (ZH)
- **`site_description`**:
  - EN: `"Your calm, fast, local-first video player for Mac — with an offline AI language studio built right in."`
  - ZH: `"专为 Mac 打造的安静、极速、本地优先视频播放器——内置离线 AI 语言学习工作站。"`
- **`site_url`**: `"https://player.aitobox.com/en/"` (EN), `"https://player.aitobox.com/zh/"` (ZH)
- **`repo_url`**: `"https://github.com/aitobox/ATBPlayerDoc"`
- **`repo_name`**: `"aitobox/ATBPlayerDoc"`
- **`copyright`**: `"Copyright © 2026 ATBPlayer"` (builder call: standard year copyright matching existing `privacy_policy.md` 2026 date)
- **Header actions (`[project.extra]`)**:
  - `app_store_url = "https://apps.apple.com/app/id6840287334"`
  - `contact_email = "aitobox@outlook.com"`
  - `forum_url = "https://github.com/aitobox/ATBPlayerDoc/discussions"`
  - `product_hunt_embed`: omitted
  - `alternate`:
    - `{ name = "English", link = "/en/", lang = "en" }`
    - `{ name = "简体中文", link = "/zh/", lang = "zh" }`
- **Footer links (`[project.extra].footer_links`)**:
  - EN: `[{ text = "Privacy Policy", url = "/en/privacy_policy/" }]`
  - ZH: `[{ text = "隐私政策", url = "/zh/privacy_policy/" }]`
  - Note: Because `overrides/partials/copyright.html` renders footer links with `target="_blank"`, internal `/en/privacy_policy/` links may either open in the same tab (by omitting `target="_blank"` for relative `/` URLs) or follow the default template. **Builder call**: Adjust `copyright.html` so relative internal URLs (starting with `/`) navigate in the same tab while external `http(s)://` URLs keep `target="_blank" rel="noopener"`.

### 4.3 Navigation Structure (Mirrored 1:1)

**English (`zensical.en.toml`)**:
```toml
nav = [
  { "Home" = "index.md" },
  { "1. Getting Started" = "01-getting-started.md" },
  { "2. Playback, Gestures & Sound" = "02-playback-and-controls.md" },
  { "3. AI Subtitles & Language Studio" = "03-ai-subtitles-and-learning.md" },
  { "4. Media Library & Playlists" = "04-library-and-playlists.md" },
  { "5. Settings, AI Models & Backups" = "05-settings-and-backup.md" },
  { "6. Shortcuts & FAQ" = "06-shortcuts-and-faq.md" },
  { "Privacy Policy" = "privacy_policy.md" }
]
```

**Simplified Chinese (`zensical.zh.toml`)**:
```toml
nav = [
  { "首页" = "index.md" },
  { "1. 快速上手" = "01-getting-started.md" },
  { "2. 播放、手势与音效" = "02-playback-and-controls.md" },
  { "3. 离线 AI 字幕与语言学习" = "03-ai-subtitles-and-learning.md" },
  { "4. 媒体库与播放列表" = "04-library-and-playlists.md" },
  { "5. 设置、AI 模型与备份" = "05-settings-and-backup.md" },
  { "6. 快捷键与常见问题" = "06-shortcuts-and-faq.md" },
  { "隐私政策" = "privacy_policy.md" }
]
```

*Theme features (builder call)*: Enable `"navigation.footer"` in addition to the starter's `"navigation.top"`, `"search.highlight"`, `"content.code.copy"` so Zensical automatically renders clean Previous/Next chapter buttons at the bottom of each page, replacing the manual `[← Back to Guide Home](README.md)` and bottom prev/next lines from the standalone GitHub Markdown files.

### 4.4 Content Migration & Hazard Remediation Details

1. **English Content Cleanup (`docs/en/`)**:
   - Migrate `docs/guide/en/README.md` → `docs/en/index.md` and `01-*.md` through `06-*.md` + `privacy_policy.md` into `docs/en/`.
   - Drop `docs/guide/en/user-guide.md` (redundant link stub whose sole purpose was pointing to `README.md` and chapters 1–6).
   - Remove redundant GitHub-style top `[← Back to Guide Home](README.md)` lines and bottom prev/next link lines from chapters `01`–`06` (replaced by Zensical sidebar + `navigation.footer`), and ensure no links point to `README.md` (use `index.md` if referenced).
   - Fix all MD032 missing blank lines before lists across all migrated pages.
2. **Privacy Policy Remediation (`docs/en/privacy_policy.md`)**:
   - Keep the zero-data-collection commitment and structure.
   - Replace the ATBCmder `Network Access` paragraph (`FTP, SFTP, WebDAV, or Samba connections`) with accurate ATBPlayer disclosures:
     - Core playback, built-in dictionary lookups, bundled Whisper `tiny` transcription, and Apple On-Device Translation operate completely offline on your Mac.
     - Optional network access occurs only when the user explicitly downloads additional offline Whisper models (`base` / `small`) or configures their own third-party HTTPS AI/translation API (with keys stored locally in macOS Keychain and explicit consent requested before uploading audio). ATBPlayer never proxies, intercepts, or monitors these connections.
   - Replace `cmder@aitobox.com` with `aitobox@outlook.com`.
3. **Language Redirect & Switcher Fix (`root_index.html` & `language-detector.js`)**:
   - Update titles, copy, and canonical URL to `ATBPlayer Documentation` and `https://player.aitobox.com/en/`.
   - Restrict supported languages to `['en', 'zh']`.
   - Map all Chinese browser locales (`zh`, `zh-cn`, `zh-sg`, `zh-hans`, `zh-tw`, `zh-hk`, `zh-mo`, `zh-hant`) to `'zh'`, and all other locales to `'en'`.
   - Update `window.__atbcmder_lang_detector_initialized` guard to `window.__atbplayer_lang_detector_initialized`.
   - Ensure `root_index.html` `<noscript>` / fallback list only links to `/en/` and `/zh/`.
   - Ensure `docs/en/javascripts/language-detector.js` and `docs/zh/javascripts/language-detector.js` are identical and consistent with `root_index.html`.
4. **Simplified Chinese Rebuild (`docs/zh/`)**:
   - Translate all 8 finalized English pages (`index.md`, `01`–`06`, `privacy_policy.md`) faithfully into idiomatic, natural Simplified Chinese.
   - **UI label convention (builder call, confirmed)**: Because the 10 screenshots are currently in English, present key in-app UI labels using natural Simplified Chinese paired with the exact English UI label in parentheses on first/key reference (e.g., **媒体库（Media Library）**、**打开文件（Open File）**、**字幕与翻译（Subtitles & Translation）**), while keeping macOS keyboard symbols (`<kbd>⌘O</kbd>`, `<kbd>⌘S</kbd>`, `<kbd>⌘T</kbd>`, `<kbd>⌘,</kbd>`) and `.atbbackup` intact so readers can match the screenshots unambiguously.
   - Copy the 10 screenshots into `docs/zh/images/` and write localized Chinese image alt descriptions.
   - Do **not** carry over deprecated features from `docs/guide/zh-cn/`.
5. **Local Build Script & GitHub Pages Deployment**:
   - Update `test.sh` so after building `zensical*.toml` and copying `root_index.html` → `site/index.html`, it also copies `CNAME` → `site/CNAME` (if `CNAME` exists) and creates `site/.nojekyll`.
   - Add `.github/workflows/deploy.yml` using official GitHub Pages actions (`actions/checkout`, `actions/setup-python`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`) triggered on `push` to `main` and `workflow_dispatch`.
   - Use `requirements.txt` compatible with both local `conda activate ATBCmderDoc` and GitHub Actions Ubuntu runners (`zensical>=0.0.46`, `pymdown-extensions>=10.0`, `Pygments>=2.16.0`, `markdown-gfm-admonition>=0.3.0`).
   - **Canonical URLs & Legacy Paths (builder call, confirmed)**: No legacy external redirect stubs are required; the site publishes cleanly at `/` (auto-redirect), `/en/...`, and `/zh/...` (with canonical Privacy Policy URLs at `https://player.aitobox.com/en/privacy_policy/` and `https://player.aitobox.com/zh/privacy_policy/`).

---

## 5. Constraints & Environment

- Local development & verification must run inside the `ATBCmderDoc` conda environment (`conda activate ATBCmderDoc`).
- **Execution & Release Order (builder call)**:
  1. Scaffold theme + fix template/privacy hazards + migrate and verify the **English** site locally (`zensical build -f zensical.en.toml`).
  2. Rebuild the **Chinese** site from the finalized English docs and verify the complete bilingual build locally (`./test.sh -b` + `./test.sh -l`), language switcher links, and GitHub Pages artifact layout (`site/index.html`, `site/CNAME`, `site/.nojekyll`, `site/en/`, `site/zh/`).
  3. Remove legacy `docs/guide/` once migration is complete and verified.
  4. Do **not** push/deploy Stage 1 alone to `main`; both EN and ZH land together so `player.aitobox.com` launches with zero broken `/zh/` redirects.
- Note on `overrides/main.html` vs `extra_javascript`: `overrides/main.html` injects `language-detector.js` into `<head>` for early redirect before paint, while `zensical.multilingual.toml` also lists it in `extra_javascript`. Keep the idempotency guard in `language-detector.js` (or remove the duplicate entry from `extra_javascript` while keeping `<head>` injection) — **builder call**: verify during build that `language-detector.js` executes cleanly and hydrates `#atb-lang-current-label` on `DOMContentLoaded` without duplicate listeners.

---

## 6. Left to the Builder

- Exact phrasing and typographic polish of the Simplified Chinese translation (while staying 100% faithful to `docs/en/` facts, shortcuts, model names, and system requirements).
- Exact `zensical.zh.toml` `language` code (`zh`) verification against installed `zensical==0.0.46` (confirming Material theme localization strings load properly for `zh`).
- Verification checks: broken internal links, image asset existence in `site/en/images/` and `site/zh/images/`, MD032 lint pass, and clean `zensical build` with zero warnings/errors.
