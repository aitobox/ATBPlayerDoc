# ATBPlayer Multilingual Product Landing Page Design

**Date:** 2026-12-03  
**Repository:** `aitobox/ATBPlayerDoc`  
**Production Domain:** `https://player.aitobox.com` (configured via root `CNAME`)  
**Scope Size:** Project (isolated Astro 4 + Tailwind CSS + TypeScript landing page across 11 languages, Zensical documentation migration to `/guide/<lang>/`, legacy privacy policy redirect preservation, unified local/CI build pipeline, and automated validation tests)

---

## 1. Intent & Why

Today, visiting `https://player.aitobox.com/` immediately redirects visitors into the Zensical user manual (`/en/`, `/zh/`, etc.). While the manual is thorough for existing users, first-time visitors cannot quickly grasp ATBPlayer's standout capabilities or see its real macOS interface at a glance.

This project introduces a dedicated, high-craft **product landing page** for **ATBPlayer** modeled on the proven single-product showcase pattern of `https://cmder.aitobox.com`, built using the **`atb-write-landing-page`** architecture (**Astro 4 + Tailwind CSS + TypeScript**, zero client-side UI framework runtime). Visitors landing on `player.aitobox.com` are automatically routed to their preferred language's landing page (`/<lang>/`), where they can immediately explore ATBPlayer's core value propositions, browse interactive macOS-framed UI screenshots with Lightbox zoom, inspect transparent one-time pricing (`$6.99`, 90-day free trial), download from the Mac App Store, or jump straight into the 11-language User Guide at `/guide/<lang>/`.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Immediate visual clarity of highlights & UI**: Showcase all 10 existing macOS screenshots of ATBPlayer inside clean macOS window frames (with traffic lights, pill-tab switchers, image preloading, and full-resolution Lightbox zoom).
- **11-language parity across landing page and docs**: Support the exact same 11 locales already shipped in Zensical (`en`, `zh`, `zh-tw`, `ja`, `ko`, `de`, `es`, `fr`, `it`, `pt`, `ru`) with strict TypeScript schema and automated key-parity validation (`npm run test:data`).
- **Unified routing matching `cmder.aitobox.com`**:
  - `/` (`root_index.html`) → browser locale detection & saved preference redirect to `/<lang>/`.
  - `/<lang>/` → localized ATBPlayer landing page.
  - `/guide/<lang>/` → localized Zensical User Guide, with logo linking back to `/<lang>/`.
  - `/<lang>/privacy_policy/` → static compatibility redirect to `/guide/<lang>/privacy_policy/` so any existing App Store Connect or external privacy policy URLs never break.
- **Zero client framework bloat & zero-FOUC theming**: Pure `.astro` components + Tailwind CSS + minimal vanilla inline `<script>` for anti-FOUC dark/light theme engine (OS preference default + manual toggle with sandbox-safe `try/catch` `localStorage`), ScrollSpy, pill tabs, Lightbox, mobile nav drawer, and 11-language dropdown synced via `localStorage['preferred_language']`.
- **Single source of truth for screenshots**: Sync the 10 PNG screenshots from `docs/en/images/` into `landing/public/images/screenshots/` during build rather than committing 11 duplicate copies.
- **Unified local preview and GitHub Pages CI**: `./test.sh -b` and `.github/workflows/deploy.yml` assemble both the Astro landing page and the 11 Zensical doc sites into one coherent `site/` directory, verified by `npm run test:data`, `npm run check`, `./test.sh -l`, and `pytest -v`.

### Non-Goals
- No SSR, backend API, analytics/telemetry scripts, user accounts, or payment processing (all purchases happen on the Mac App Store).
- No new screenshot capture or macOS app UI redesign; reuse the existing 10 high-resolution screenshots in `docs/en/images/`.
- No multi-product/organization portal sections (e.g., `PublicationCard`, `MediaCard`, or other AIToBox products) from the default `atb-write-landing-page` org template; this site is dedicated solely to **ATBPlayer**.
- No rewrite of existing Zensical documentation body text (only route/config/link migration to `/guide/<lang>/`).

### Anti-Goals (Failure Modes to Avoid)
- **No `ATBCmder` or legacy leftovers**: Zero occurrences of `ATBCmder`, `cmder.aitobox.com`, `cmder@aitobox.com`, `yt-dlp`, `cookies.txt`, `x86_64`, `Intel`, `SOCKS5`, `React Native`, `Samba`, `FTP`, or `WebDAV` anywhere in source or built HTML (enforced by tests).
- **No GitHub repository links**: Preserve the existing site policy (commit `9300e9a`) — expose Mac App Store (`https://apps.apple.com/app/id6840287334`), User Guide (`/guide/<lang>/`), Contact Email (`mailto:aitobox@outlook.com`), Community Forum (`https://www.reddit.com/r/AIToBox/`), and Privacy Policy (`/guide/<lang>/privacy_policy/`), with zero GitHub repo links.
- **No broken App Store privacy links**: Existing `/<lang>/privacy_policy/` URLs MUST continue resolving with HTTP 200 (client + meta-refresh redirect to `/guide/<lang>/privacy_policy/`).
- **No client JS frameworks or FOUC**: Do not add `@astrojs/react` or `@astrojs/vue`, and do not defer initial theme class application past `<head>`.
- **No inaccurate hardware claims**: ATBPlayer requires **Apple Silicon (M1–M4)** and **macOS 15.0 (Sequoia) or later** — never claim Intel `x86_64` or macOS 12–14 support.

---

## 3. Constraints

1. **Production URL & Custom Domain**: Deployed to GitHub Pages at `https://player.aitobox.com` via `actions/upload-pages-artifact` + `actions/deploy-pages` (`CNAME` = `player.aitobox.com`, `.nojekyll` present).
2. **Existing Toolchains**:
   - Python 3.12 + Zensical + pytest + BeautifulSoup + PyYAML (`conda activate ATBCmderDoc` locally; `pip install -r requirements.txt` in CI).
   - Node.js (Node 22 in CI; local Node/npm available) for Astro 4 + Tailwind CSS 3 + TypeScript 5 + `tsx`.
3. **Engineering Output Policy (`atb-write-landing-page`)**: All scaffolding scripts, code comments, commit messages, test logs, and engineering documentation MUST be in English. User-facing landing page dictionaries cover all 11 locales.
4. **Locale Code Consistency**: Preserve the repository's exact 11 locale codes (`en`, `zh`, `zh-tw`, `ja`, `ko`, `de`, `es`, `fr`, `it`, `pt`, `ru`) — notably `zh-tw` (NOT `zh-hant` as on `cmder.aitobox.com`), while continuing to normalize `zh-hant` query params / `localStorage` values to `zh-tw`.
5. **macOS App Store & Product Facts**:
   - App Store URL: `https://apps.apple.com/app/id6840287334`
   - Pricing: `$6.99` USD one-time purchase, **90-day unrestricted full-feature free trial**, lifetime license tied to Apple ID, Family Sharing & multi-Mac authorization included.
   - Requirements: macOS 15.0 (Sequoia) or later, Apple Silicon (M1 / M2 / M3 / M4).
   - Contact & Community: `aitobox@outlook.com`, `https://www.reddit.com/r/AIToBox/`.

---

## 4. Approaches Considered

### Approach A (Selected): Isolated `landing/` Astro 4 + Tailwind Subproject Merged into `site/`
- **Architecture**: Create a self-contained `landing/` directory following `atb-write-landing-page` (`package.json`, `astro.config.mjs`, `tailwind.config.mjs`, `tsconfig.json`, `src/`, `public/`, `tests/validate-data.mjs`). Use dynamic Astro static routes `src/pages/[lang]/index.astro` and `src/pages/[lang]/privacy_policy/index.astro` to generate all 11 languages from typed data modules. `landing/` builds into `landing/dist/`.
- **Integration**: `test.sh -b` cleans `site/`, syncs the 10 screenshots from `docs/en/images/` into `landing/public/images/screenshots/`, builds `landing/` and copies `landing/dist/` into `site/`, runs all 11 `zensical.<lang>.toml` builds into `site/guide/<lang>/`, and writes `site/index.html` (`root_index.html`), `site/CNAME`, and `site/.nojekyll`.
- **Trade-offs**: Clean separation between Node/Astro (`landing/`) and Python/Zensical (repo root); `npm run dev` / `npm run build` / `npm run test:data` work cleanly inside `landing/` without colliding with root `tests/` (pytest) or wiping `site/guide/`. Slightly deeper path (`cd landing`) for Astro commands.

### Approach B (Rejected): Root-Level Astro Project Coexisting with Zensical
- **Architecture**: Place `package.json`, `astro.config.mjs`, `tailwind.config.mjs`, `src/`, and `public/` directly at the repository root alongside `zensical.*.toml`, `docs/`, `requirements.txt`, and `tests/`.
- **Trade-offs**: Avoids one subdirectory level, but pollutes the root with two build ecosystems, collides on `tests/` (pytest vs `tsx`), and risks `astro build` wiping `site/guide/` if output directories overlap.

### Approach C (Rejected): Custom Python/Jinja Static HTML Generator
- **Architecture**: Render landing HTML pages with a Python script using Jinja templates.
- **Trade-offs**: Avoids adding Node.js to CI, but bypasses the user-requested `/atb-write-landing-page` skill, forfeiting Astro component modularity, Tailwind CSS utility/dark-mode ergonomics, strict TypeScript 11-locale schema checking (`astro check`), and automated sitemap generation.

**Why Approach A Won**: It satisfies `/atb-write-landing-page` faithfully while keeping Python/Zensical and Node/Astro cleanly isolated and deterministic in both local dev and GitHub Actions.

---

## 5. User Decisions Captured

- **Primary Goal**: Help visitors immediately and clearly understand ATBPlayer's standout features and real macOS interface on arrival.
- **Visual & Structural Reference**: Match `https://cmder.aitobox.com` (sticky glassmorphic header, Hero with macOS window frame & hotspot badges, 2x2 persona grid, thematic pill-tabbed screenshot showcase sections with Lightbox, Pricing card + 4-card Specs Matrix, dark Conversion Banner, Footer, responsive mobile drawer, adaptive dark/light mode).
- **Routing & Language Scope (Option 1)**: All 11 languages on `/<lang>/`, Zensical documentation moved to `/guide/<lang>/`, legacy `/<lang>/privacy_policy/` preserved via redirect, no GitHub links.
- **Pricing Model**: `$6.99` one-time purchase, 90-day unrestricted free trial, Apple ID lifetime license & Family Sharing via Mac App Store (same model as `cmder.aitobox.com`).
- **Content & Section Plan**: Approved as presented (Hero + 4 Persona Cards + 4 Thematic Showcase Sections covering all 10 screenshots + Pricing & Specs + Conversion Banner + Footer).
- **Implementation Approach**: Approach A (isolated `landing/` Astro subproject unified into `site/`).

---

## 6. Detailed Specification

### 6.1 Final Deployed `site/` Layout

```text
site/
├── index.html                          # root_index.html (auto-detect locale -> /<lang>/)
├── CNAME                               # player.aitobox.com
├── .nojekyll                           # disable GitHub Pages Jekyll processing
├── robots.txt                          # Allow: / + Sitemap: https://player.aitobox.com/sitemap-index.xml
├── favicon.svg                         # ATBPlayer brand icon SVG
├── sitemap-index.xml / sitemap-0.xml   # generated by @astrojs/sitemap
├── images/
│   └── screenshots/                    # 10 PNGs synced from docs/en/images/
│       ├── hero-cinema-player.png
│       ├── 01-welcome-dropzone.png
│       ├── 02-player-controls-annotated.png
│       ├── 02-audio-eq-inspector.png
│       ├── 03-subtitle-ai-menu.png
│       ├── 03-word-lookup-and-transcript.png
│       ├── 04-media-library.png
│       ├── 04-playlists.png
│       ├── 05-settings-ai-models.png
│       └── 06-shortcuts-modal.png
├── <lang>/                             # 11 locales: en, zh, zh-tw, ja, ko, de, es, fr, it, pt, ru
│   ├── index.html                      # Astro-built ATBPlayer landing page
│   └── privacy_policy/
│       └── index.html                  # Instant redirect -> /guide/<lang>/privacy_policy/
└── guide/
    └── <lang>/                         # 11 Zensical-built User Guides
        ├── index.html
        ├── 01-getting-started/index.html
        ├── ...
        └── privacy_policy/index.html
```

### 6.2 `landing/` Directory & Component Architecture

```text
landing/
├── package.json                        # Astro 4, @astrojs/tailwind, @astrojs/sitemap, @astrojs/check, tailwindcss 3, typescript 5, tsx
├── astro.config.mjs                    # site: 'https://player.aitobox.com', trailingSlash: 'always', tailwind + sitemap integrations
├── tailwind.config.mjs                 # darkMode: 'class', content: ['./src/**/*.{astro,ts}']
├── tsconfig.json                       # extends astro/tsconfigs/strict
├── public/
│   ├── favicon.svg                     # ATBPlayer cinema/play brand SVG
│   ├── robots.txt                      # Sitemap pointer to https://player.aitobox.com/sitemap-index.xml
│   └── images/
│       └── screenshots/                # gitignored or synced via scripts/sync-screenshots.mjs before dev/build (builder call; see §6.5)
├── scripts/
│   └── sync-screenshots.mjs            # Copies the 10 canonical PNGs from ../docs/en/images/ into public/images/screenshots/
├── src/
│   ├── env.d.ts
│   ├── styles/
│   │   └── global.css                  # Tailwind directives, smooth scroll with prefers-reduced-motion, glass & macOS window helpers
│   ├── data/
│   │   └── site.ts                     # Canonical URLs, App Store ID, pricing ($6.99 / 90-day trial), locale metadata, screenshot registry & theme section tab definitions
│   ├── i18n/
│   │   ├── types.ts                    # Strict LandingCopy TypeScript interface for all text fields
│   │   ├── index.ts                    # LOCALES array, locale lookup map, hreflang code mapping, getCopy(lang)
│   │   ├── en.ts                       # Canonical English dictionary
│   │   ├── zh.ts                       # Simplified Chinese dictionary
│   │   ├── zh-tw.ts                    # Traditional Chinese dictionary
│   │   ├── ja.ts                       # Japanese dictionary
│   │   ├── ko.ts                       # Korean dictionary
│   │   ├── de.ts                       # German dictionary
│   │   ├── es.ts                       # Spanish dictionary
│   │   ├── fr.ts                       # French dictionary
│   │   ├── it.ts                       # Italian dictionary
│   │   ├── pt.ts                       # Portuguese dictionary
│   │   └── ru.ts                       # Russian dictionary
│   ├── layouts/
│   │   └── Layout.astro                # HTML shell, <html lang={htmlLang}>, synchronous anti-FOUC theme script in <head>, canonical, hreflang for all 11 locales + x-default, OpenGraph/Twitter meta
│   ├── components/
│   │   ├── Header.astro                # Sticky glassmorphic navbar, brand + "Apple Silicon" pill, 5 section anchor links (ScrollSpy), Mac App Store CTA, User Guide link (/guide/<lang>/), 11-lang dropdown, ThemeToggle, Contact link, mobile hamburger & drawer
│   │   ├── ThemeToggle.astro           # Light/Dark toggle button updating html.dark + try/catch localStorage['theme']
│   │   ├── LanguageSwitcher.astro      # Native <details> 11-lang dropdown writing localStorage['preferred_language'] on click, outside-click & Escape close
│   │   ├── MacWindow.astro             # Reusable macOS window chrome (red/yellow/green traffic lights + zoomable screenshot)
│   │   ├── Hero.astro                  # Platform badge, H1/H2, subtitle, primary/secondary CTAs, 3 hotspot pills, hero-cinema-player.png in MacWindow
│   │   ├── WhoNeeds.astro              # 2x2 persona grid with icons, descriptions, and anchor jump links
│   │   ├── ShowcaseSection.astro       # Reusable thematic section: H2, subtitle, hotspot pills, pill-tab switcher, MacWindow with target img ID
│   │   ├── PricingAndSpecs.astro       # ATBPlayer Pro ($6.99 one-time / 90-day trial / Apple ID / Family Sharing) card + 4-card Specs Matrix
│   │   ├── ConversionBanner.astro      # High-contrast bottom CTA banner (Mac App Store + User Guide)
│   │   ├── Footer.astro                # Compact footer: copyright, Privacy Policy (/guide/<lang>/privacy_policy/), r/AIToBox community, Contact email
│   │   ├── Lightbox.astro              # Full-resolution image viewer modal (click image to open, backdrop/X/Escape to close)
│   │   └── LandingPage.astro           # DRY container composing all sections + client interaction script (tabs + preload, lightbox, ScrollSpy, mobile menu, lang dropdown)
│   └── pages/
│       ├── [lang]/
│       │   ├── index.astro             # getStaticPaths() over all 11 LOCALES -> renders <LandingPage lang={lang} />
│       │   └── privacy_policy/
│       │       └── index.astro         # Static HTML redirect (<meta refresh> + JS window.location.replace + canonical + fallback link) to /guide/<lang>/privacy_policy/
└── tests/
    └── validate-data.mjs               # tsx validation: all 11 locales exist, deep key parity vs en.ts, non-empty strings, all referenced screenshots exist on disk, zero forbidden legacy/ATBCmder/GitHub strings
```

### 6.3 Landing Page Content & Screenshot Mapping

1. **Header (`Header.astro`)**:
   - Brand: `ATBPlayer` + pill badge `Apple Silicon` (or localized `macOS Native` equivalent — builder call, never mention Intel).
   - Desktop Nav Anchors (5 items, wired to ScrollSpy):
     1. `#playback` — Playback & Sound
     2. `#ai-studio` — AI Subtitles
     3. `#library` — Media Library
     4. `#customize` — Settings & Shortcuts
     5. `#pricing` — Pricing
   - Actions: `Mac App Store` primary button (`https://apps.apple.com/app/id6840287334`), `User Guide` outline button (`/guide/<lang>/`), `LanguageSwitcher` (11 locales), `ThemeToggle`, `Contact` (`mailto:aitobox@outlook.com`).
   - Mobile (< 1060px): Hamburger menu toggling glassmorphic slide-down drawer containing all nav links, CTAs, language dropdown, theme toggle, and contact link.

2. **Hero (`Hero.astro`)**:
   - Badge: Built for macOS 15.0+ (Sequoia) · Apple Silicon (M1–M4) · Local-First & Private
   - Headline & Subheadline: Calm, fast local-first video player for Mac — with an offline AI language studio built right in.
   - CTAs: `Download on Mac App Store` (primary), `User Guide` (`/guide/<lang>/`), `Explore Core Highlights ↓` (`#playback`).
   - 3 Hotspot Pills:
     - Plays MP4, MOV, WebM, MKV/AVI & Classic Flash (`.swf`)
     - 100% Offline Whisper Subtitles & Click-to-Lookup Dictionary
     - Zero Accounts · Zero Ads · Zero Telemetry
   - Main Screenshot: `hero-cinema-player.png` inside `MacWindow`.

3. **Who Needs ATBPlayer (`WhoNeeds.astro`, `#who-needs`, 2x2 grid)**:
   - Card 1: **Local Movie & Media Enthusiasts** → jumps to `#playback` (MP4/MOV/WebM/audio/Flash `.swf`, auto-prepare MKV/AVI/FLV/WMV, floating controls, trackpad gestures, 5 audio EQ presets, PiP).
   - Card 2: **Foreign Film & Language Learners** → jumps to `#ai-studio` (offline Whisper subtitles, Apple On-Device bilingual translation, click any word for dictionary/pronunciation, synced transcript, AB sentence loop).
   - Card 3: **Privacy-First Mac Users** → jumps to `#customize` (100% on-device processing, zero accounts/ads/telemetry, optional Keychain-protected BYO API, portable `.atbbackup`).
   - Card 4: **Course & Collection Organizers** → jumps to `#library` (auto watch progress, smart resume, favorites, instant search, continuous playlists).

4. **Four Thematic Showcase Sections (`ShowcaseSection.astro`, covering remaining 9 screenshots)**:
   - **Section 1 (`#playback`) — Effortless Local Playback & Cinema Controls** (3 tabs):
     - Tab 1 (default): `01-welcome-dropzone.png` — Instant Dropzone & Format Support (incl. MKV auto-convert & Flash `.swf`)
     - Tab 2: `02-player-controls-annotated.png` — Floating Cinema Controls & Trackpad Gestures
     - Tab 3: `02-audio-eq-inspector.png` — 5 Audio EQ Presets, Multi-Track & Picture-in-Picture
     - Hotspots: `[Space / Trackpad]` Smooth Gestures · `[P]` System Picture-in-Picture · `5 EQ Presets & .swf Support`
   - **Section 2 (`#ai-studio`) — Offline AI Subtitles & Language Studio** (2 tabs):
     - Tab 1 (default): `03-subtitle-ai-menu.png` — Offline Whisper Transcription & Bilingual Translation
     - Tab 2: `03-word-lookup-and-transcript.png` — Click-to-Lookup Dictionary & Searchable Live Transcript
     - Hotspots: `100% On-Device Whisper` · `Apple On-Device Translation` · `[AB]` One-Hand Sentence Loop
   - **Section 3 (`#library`) — Smart Media Library & Continuous Playlists** (2 tabs):
     - Tab 1 (default): `04-media-library.png` — Media Library with Watch Progress & Smart Resume
     - Tab 2: `04-playlists.png` — Curated Playlists & Continuous Play
     - Hotspots: `Automatic Smart Resume` · `Instant Library Search & Favorites` · `Non-Destructive File Management`
   - **Section 4 (`#customize`) — Native Customization, Offline Models & Shortcuts** (2 tabs):
     - Tab 1 (default): `05-settings-ai-models.png` — Offline AI Models (`tiny`/`base`/`small`), Theme & `.atbbackup`
     - Tab 2: `06-shortcuts-modal.png` — Complete Keyboard Shortcuts Guide
     - Hotspots: `Bundled Whisper tiny Ready Instantly` · `Single-File .atbbackup Export` · `Adaptive Dark & Light Mode`

5. **Pricing & Specs Matrix (`PricingAndSpecs.astro`, `#pricing`)**:
   - **Pricing Card (`ATBPlayer Pro`)**:
     - Badge: `Lifetime License`
     - Price: `$6.99` (`One-time purchase · Lifetime ownership`)
     - 4 bullet items:
       1. `90-Day Free Trial` — Full access to every feature with zero upfront commitment.
       2. `Tied to Your Apple ID` — Managed seamlessly through the Mac App Store; no accounts or third-party license keys.
       3. `One-Time Purchase, Lifetime License` — Buy once, own forever; no subscriptions.
       4. `Multi-Mac & Family Sharing` — Use across all your Apple Silicon Macs under the same Apple ID and Family Sharing.
     - CTA: `Get ATBPlayer Pro on Mac App Store` (`https://apps.apple.com/app/id6840287334`).
     - Guarantee line: `Secure checkout through Apple · Instant activation · Family Sharing supported`.
   - **4-Card Specs Matrix**:
     1. **Apple Silicon Native**: Built exclusively for Apple Silicon Macs (M1, M2, M3, and M4) for cool, silent, hardware-accelerated playback and local AI.
     2. **System Compatibility**: Requires macOS 15.0 (Sequoia) or later, integrating Apple On-Device Translation and native Picture-in-Picture.
     3. **Official Apple Security**: Distributed via Mac App Store sandboxing with Apple notarization and silent automatic updates.
     4. **Private by Design**: Zero accounts, zero ads, and zero telemetry; media, watch history, and subtitles stay on your Mac.

6. **Conversion Banner & Footer (`ConversionBanner.astro`, `Footer.astro`)**:
   - High-contrast dark banner with final headline + `Download on Mac App Store` & `User Guide` (`/guide/<lang>/`) buttons.
   - Footer with `© 2026 ATBPlayer`, `Privacy Policy` (`/guide/<lang>/privacy_policy/`), `Community Forum (r/AIToBox)` (`https://www.reddit.com/r/AIToBox/`), and `Contact` (`mailto:aitobox@outlook.com`).

### 6.4 Zensical Documentation Migration (`/guide/<lang>/`)

Update all 11 `zensical.<lang>.toml` files:
- `site_url = "https://player.aitobox.com/guide/<lang>/"`
- `site_dir = "site/guide/<lang>"`
- Under `[project.extra]`:
  - Add `homepage = "/<lang>/"` (so clicking the navbar brand logo in `overrides/partials/header.html` navigates back to the localized landing page).
  - Update all 11 `alternate` entries to `link = "/guide/<alt>/"`.
  - Update `footer_links` privacy policy URL to `/guide/<lang>/privacy_policy/`.
- Verify `docs/<lang>/javascripts/language-detector.js`:
  - Its `getCurrentPageLang` (`/(?:^|\/)(zh-tw|en|zh|ja|ko|de|es|fr|it|pt|ru)(?:$|\/)/i`) and `replaceLangInPath` ALREADY preserve the `/guide/` prefix when switching between `/guide/<lang>/...` pages. Add unit test cases explicitly exercising `/guide/<lang>/...` paths in `tests/test_language_routing.py`.
- Update `root_index.html`:
  - Update `<title>` and `<p>` from `Redirecting to ATBPlayer Documentation...` to `Redirecting to ATBPlayer...` (keeping the exact 11-locale detection, `?lang=` override, `preferred_language` persistence, and `/<lang>/` redirect target).

### 6.5 Unified Build, CI/CD & Test Pipeline

1. **Screenshot Sync (`landing/scripts/sync-screenshots.mjs`)**:
   - Copies all 10 PNGs from `../docs/en/images/` into `landing/public/images/screenshots/`.
   - Invoked automatically by `predev`, `prebuild`, and `pretest:data` npm hooks in `landing/package.json`.
   - Add `landing/public/images/screenshots/` and `landing/dist/` and `landing/node_modules/` to `.gitignore` so screenshots have a single canonical committed copy in `docs/`.
2. **Local Build Script (`test.sh`)**:
   - Check that `node`, `npm`, and `zensical` are available (for full build).
   - Clean `site/` before assembling to prevent stale files from old `/<lang>/` docs layout.
   - Install `landing/node_modules` only if missing (or instruct `npm ci` in CI), run `npm --prefix landing run test:data`, `npm --prefix landing run check`, and `npm --prefix landing run build`.
   - Copy `landing/dist/.` into `site/`.
   - Compile all 11 `zensical.*.toml` configs into `site/guide/<lang>/`.
   - Copy `root_index.html` → `site/index.html`, `CNAME` → `site/CNAME`, `touch site/.nojekyll`.
   - Preserve existing `-b`, `-l`, `--fix-lists`, `-p`, `--no-open`, `-s` flags.
3. **GitHub Actions (`.github/workflows/deploy.yml`)**:
   - Add `actions/setup-node@v4` with `node-version: "22"`, `cache: "npm"`, `cache-dependency-path: "landing/package-lock.json"`.
   - Run `npm --prefix landing ci`.
   - Keep Python 3.12 setup + `pip install -r requirements.txt`.
   - Run `./test.sh -l` (MD032 check), `./test.sh -b` (which runs landing `test:data`, `check`, `build` + 11 Zensical builds), and `pytest -v`.
   - Upload `site` artifact and deploy via `actions/deploy-pages@v4`.
4. **Automated Verification Suites**:
   - `landing/tests/validate-data.mjs` (run via `npm --prefix landing run test:data`):
     - Verifies all 11 locale dictionaries have identical deep key structure to `en.ts` and zero empty strings.
     - Verifies all 10 screenshots referenced in `showcase` data exist in `public/images/screenshots/`.
     - Verifies zero forbidden terms (`ATBCmder`, `cmder.aitobox.com`, `x86_64`, `Intel`, `github.com/aitobox/ATBPlayerDoc`, `yt-dlp`, `Samba`, `FTP`, `WebDAV`).
   - `tests/test_language_routing.py` & `tests/test_site_build.py`:
     - Update Zensical config assertions for `/guide/<lang>/`, `site/guide/<lang>`, `homepage = "/<lang>/"`.
     - Add assertions for `language-detector.js` on `/guide/<lang>/...` paths.
     - Add built-HTML verification for all 11 landing pages (`site/<lang>/index.html`): `<html lang>`, `hreflang` alternates for all 11 locales + `x-default`, canonical URL, anti-FOUC script in `<head>`, all 10 screenshot `<img src>` / `data-img` targets exist on disk, `/guide/<lang>/` and App Store links valid, zero forbidden strings, zero broken internal links.
     - Verify all 11 privacy redirects (`site/<lang>/privacy_policy/index.html`) point to `/guide/<lang>/privacy_policy/`.
     - Update `.github/workflows/deploy.yml` test to assert Node 22 + `landing` build + `pytest`.
5. **README.md**:
   - Update `README.md` site structure and local build instructions to reflect the new landing page at `/<lang>/` and User Guide at `/guide/<lang>/`.

---

## 7. What's Left to the Builder

The builder has full discretion over:
- Exact Tailwind color tokens, glassmorphism blur/border opacity, typography scale, hover transitions, and dark-mode contrast refinements (while preserving the clean Apple / `cmder.aitobox.com` aesthetic and WCAG AA readability in both light and dark modes).
- Inline SVG icon artwork (brand favicon, persona card icons, Apple logo, theme sun/moon icons, checkmark/lock icons).
- Natural, idiomatic localization phrasing across all 11 languages (`en`, `zh`, `zh-tw`, `ja`, `ko`, `de`, `es`, `fr`, `it`, `pt`, `ru`), ensuring product terminology aligns with each locale's existing `docs/<lang>/index.md`.
- Exact HTML/CSS structure of the responsive mobile nav drawer and Lightbox transitions.
- Exact implementation details of `sync-screenshots.mjs` and `validate-data.mjs` (as long as all checks in §6.5 are enforced).
