# ATBPlayer Website & Documentation

Official product landing page and documentation repository for **ATBPlayer** — a calm, fast, local-first video player for Mac with an offline AI language studio built right in.

🌐 **Live Site:** [https://player.aitobox.com](https://player.aitobox.com)  
🗣️ **Landing Page (11 Languages):** [English](https://player.aitobox.com/en/) · [简体中文](https://player.aitobox.com/zh/) · [繁體中文](https://player.aitobox.com/zh-tw/) · [日本語](https://player.aitobox.com/ja/) · [한국어](https://player.aitobox.com/ko/) · [Deutsch](https://player.aitobox.com/de/) · [Español](https://player.aitobox.com/es/) · [Français](https://player.aitobox.com/fr/) · [Italiano](https://player.aitobox.com/it/) · [Português](https://player.aitobox.com/pt/) · [Русский](https://player.aitobox.com/ru/)  
📖 **User Guide (11 Languages):** [English](https://player.aitobox.com/guide/en/) · [简体中文](https://player.aitobox.com/guide/zh/) · [繁體中文](https://player.aitobox.com/guide/zh-tw/) · [日本語](https://player.aitobox.com/guide/ja/) · [한국어](https://player.aitobox.com/guide/ko/) · [Deutsch](https://player.aitobox.com/guide/de/) · [Español](https://player.aitobox.com/guide/es/) · [Français](https://player.aitobox.com/guide/fr/) · [Italiano](https://player.aitobox.com/guide/it/) · [Português](https://player.aitobox.com/guide/pt/) · [Русский](https://player.aitobox.com/guide/ru/)  
 **Download on the Mac App Store:** [ATBPlayer for macOS](https://apps.apple.com/app/id6840287334)

![ATBPlayer playing a video with dual-language subtitles and floating cinema controls](docs/en/images/hero-cinema-player.png)

---

## About ATBPlayer

Built natively for **macOS 15.0 (Sequoia) or later** on **Apple Silicon (M1 / M2 / M3 / M4)** Macs:

- **Effortless Local Playback** — Instant playback for `MP4`, `M4V`, `MOV`, `WebM`, audio files (`MP3`, `M4A`, `AAC`, `WAV`, `FLAC`), and classic Flash (`.swf`) animations with save support; automatic local preparation for `MKV`, `AVI`, `FLV`, and `WMV` via **Open File** (`⌘O`).
- **Native macOS Experience** — Floating auto-hiding cinema controls, natural trackpad gestures, Picture-in-Picture, multi-audio track switching, and 5 real-time audio EQ presets.
- **Offline AI Subtitles & Language Studio** — Generate subtitles 100% offline with bundled/downloadable Whisper models, pair them with Apple On-Device Translation, click any word for instant dictionary lookup and pronunciation, search the live synced transcript, and loop sentences with one-hand shortcuts.
- **Organized & Portable** — Automatic watch progress, smart resume, favorites, continuous playlists, and single-file `.atbbackup` export/import.
- **Private by Design** — Zero accounts, zero ads, and zero telemetry. Your media, watch history, and subtitles stay on your Mac.
- **Transparent One-Time Pricing** — 90-day unrestricted free trial, `$6.99` one-time purchase via the Mac App Store with lifetime ownership and Family Sharing.

---

## Site Architecture

The site combines an **Astro 4 + Tailwind CSS** multilingual product landing page (`/<lang>/`) with the **Zensical** User Guide (`/guide/<lang>/`), deployed automatically to GitHub Pages via `.github/workflows/deploy.yml`.

| Directory / File | Description |
| :--- | :--- |
| [`landing/`](landing/) | Astro 4 + Tailwind CSS + TypeScript 11-language product landing page (`/<lang>/`) and legacy `/<lang>/privacy_policy/` redirects |
| [`docs/en/`](docs/en/index.md) | Canonical English user guide (Overview, Chapters 1–6, Privacy Policy, and 10 screenshots) |
| `docs/<lang>/` | 1:1 localized user guides (`zh`, `zh-tw`, `ja`, `ko`, `de`, `es`, `fr`, `it`, `pt`, `ru`) mirrored from `docs/en/` |
| `zensical.<lang>.toml` | Multilingual Zensical site configurations outputting to `site/guide/<lang>/` |
| [`overrides/`](overrides/) | Custom Apple glassmorphic header, language switcher, and footer overrides |
| [`root_index.html`](root_index.html) | Automatic browser locale redirector (`/` → `/<lang>/`, defaulting to `/en/`) |
| [`test.sh`](test.sh) | Unified local lint, Astro + Zensical static build, and preview server helper |
| [`tests/`](tests/) | Automated `pytest` verification for routing, built landing/guide HTML, links, images, and parity |

---

## Local Build & Preview

```bash
# 1. Install dependencies (Python + Node.js 22+)
conda activate ATBCmderDoc
pip install -r requirements.txt
npm --prefix landing ci

# 2. Check Markdown list formatting (MD032) & landing data parity
./test.sh -l
npm --prefix landing run test:data

# 3. Build landing page + all 11-language docs into site/ and start local preview server
./test.sh

# Build static files only (no server)
./test.sh -b

# Run automated verification suite
pytest -v
```

---

## Support & Community

- **Email:** [aitobox@outlook.com](mailto:aitobox@outlook.com)
- **Community Forum:** [r/AIToBox on Reddit](https://www.reddit.com/r/AIToBox/)
- **Privacy Policy:** [English](https://player.aitobox.com/guide/en/privacy_policy/) · [简体中文](https://player.aitobox.com/guide/zh/privacy_policy/)
