[← Back to Guide Home](README.md)

# Chapter 5: Make It Yours — Settings, AI Models & Backups

*Fine-tune how ATBPlayer looks, sounds, and transcribes — and back up your entire library and subtitle history in one portable file.*

Press <kbd>⌘,</kbd> (or click **Settings** at the bottom of the left sidebar) anytime. Everything is organized into four clean tabs:

---

## 1. General — Theme, Language & Subtitle Look

- **App Theme (macOS)**: Choose **💻 Auto (System)** to follow macOS automatically, or lock in **🌙 Dark** (great for movie nights) or **☀️ Light**.
- **App Language**: Switch the interface between **English (en-US)**, **简体中文 (zh-CN)**, or **System Default**.
- **Subtitles Appearance**:
  - Pick your comfortable **Subtitle Font Size** (`14 pt` and up) and watch the **Subtitle Preview** box update live right below it.
  - Keep **Scale with Player Size** enabled so subtitles automatically grow smoothly when you expand to fullscreen or plug into a large external monitor.

---

## 2. Playback — Your Everyday Defaults

Set how every new video behaves the moment it opens:
- **Default Volume**: Start comfortably at `30%`, `50%`, `80%`, or `100%`.
- **Default Speed**: Prefer watching lectures at `1.25×` or `1.5×` by default? Set it once here.
- **Auto-Resume History**: Keep this on so ATBPlayer remembers where you paused and offers to resume automatically next time.

---

## 3. AI Subtitles — Offline Models & Translation Engines

Open **Settings → AI Subtitles** to pick how speech recognition and translation run:

![Settings screen open to the AI Subtitles tab showing Local Offline Whisper models](images/05-settings-ai-models.png)

### Speech Recognition (Whisper)
- **Local Offline (this Mac)** *(Default — 100% Private)*: Runs completely on your Mac with zero uploads.
  - **Fast & Light · `tiny` (`Bundled`)**: Already included inside ATBPlayer! Fast startup, low memory, ready immediately with zero setup.
  - **Balanced · `base`**: A great everyday upgrade (~141 MB download) for sharper accuracy across most videos.
  - **High Quality · `small`**: Best choice (~465 MB download) for accents, fast dialogue, or technical topics.
  - Click **Download** on any model to install it directly inside ATBPlayer (automatically verified for integrity), or **Delete** anytime to reclaim space.
- **Auto-Generate Subtitles on Open**: Turn this on if you'd like ATBPlayer to start transcribing automatically whenever you open a video that has no subtitles yet.
- **Cloud API** *(Optional)*: Prefer cloud speed? Switch **Recognition Mode** to **Cloud API**, enter an HTTPS API endpoint and API key (stored securely in your **macOS Keychain**). ATBPlayer will always ask for your consent before uploading audio.

### Subtitle Auto-Translation
Scroll slightly down inside **AI Subtitles** to configure **Subtitle Auto-Translation**:
- **Local Offline**: Uses Apple's on-device Translation right on your Mac — subtitles never leave your device.
- **Online API** *(Optional)*: Connect **OpenAI**, **DeepSeek**, or any OpenAI-compatible endpoint (API keys are saved in **macOS Keychain**). This also unlocks the **✨ AI context analysis** button inside the Word Lookup card!
- **Off**: Disables automatic translation if you only want single-language subtitles.

---

## 4. Data — Safe Backups & Cleanups

Switch to the **Data** tab to protect or tidy up your ATBPlayer data:

- **Export Backup…**: Saves your settings, media library history, playlists, linked subtitles, and Flash saves into a single portable `.atbbackup` file. Great before switching Macs or reinstalling macOS!
- **Import Backup…**: Restores a `.atbbackup` file and shows a clear preview of everything it will add or update before making changes.
- **Storage Cleanup**: **Clear Media Library**, **Clear Playlists**, or **Reset All Settings to Default** when you want a clean slate.

> [!TIP]
> **Peace of mind**: Clearing your library or playlists only clears ATBPlayer's saved lists — **it never touches or deletes the actual video and audio files stored on your Mac**.

---

[← Chapter 4: Media Library & Playlists](04-library-and-playlists.md) · [Next: Chapter 6 — Quick Cheat Sheet: Shortcuts & Beginner FAQ →](06-shortcuts-and-faq.md)
