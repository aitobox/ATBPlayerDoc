[← Back to Guide Home](README.md)

# Chapter 6: Quick Cheat Sheet — Shortcuts & Beginner FAQ

*Everything you need at a glance — plus friendly answers to the most common first-day questions.*

---

## Keyboard Shortcuts Cheat Sheet

You can pop this reference up right inside ATBPlayer anytime by clicking **Shortcuts Guide** in the left sidebar:

![In-app Keyboard Shortcuts cheat sheet modal showing playback and subtitle shortcuts](images/06-shortcuts-modal.png)

### Playback Controls
| Key | Action |
| :--- | :--- |
| <kbd>Space</kbd> or <kbd>K</kbd> | Play / Pause |
| <kbd>←</kbd> / <kbd>→</kbd> | Jump back / forward **5 seconds** |
| <kbd>J</kbd> / <kbd>L</kbd> | Jump back / forward **10 seconds** |
| <kbd>0</kbd> – <kbd>9</kbd> | Jump straight to **0% – 90%** of the video |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Volume **+10% / −10%** |
| <kbd>M</kbd> | Mute / Unmute |
| <kbd>F</kbd> | Toggle Fullscreen |
| <kbd>P</kbd> | Toggle Picture-in-Picture (PiP) |
| <kbd>R</kbd> | Reset playback speed to `1.0×` |

### Subtitles & Language Study
| Key | Action |
| :--- | :--- |
| <kbd>S</kbd> | Cycle subtitle display mode (**Dual → Original → Translated → Off**) |
| <kbd>Z</kbd> or <kbd>[</kbd> | Previous subtitle sentence |
| <kbd>X</kbd> or <kbd>\</kbd> | Replay current subtitle sentence |
| <kbd>C</kbd> or <kbd>]</kbd> | Next subtitle sentence |
| <kbd>V</kbd> | Toggle single-sentence loop (`AB`) |

### Window & Navigation
| Key | Action |
| :--- | :--- |
| <kbd>⌘O</kbd> | Open a local media file |
| <kbd>⌘S</kbd> | Toggle the left sidebar |
| <kbd>⌘T</kbd> | Toggle the right **Transcript** sidebar |
| <kbd>⌘,</kbd> | Open **Settings** |
| <kbd>⌘W</kbd> | Stop playback and return to the welcome screen |
| <kbd>Esc</kbd> | Close a dialog, exit fullscreen, or stop |

---

## Beginner FAQ

### 1. I dragged an `.mkv` (or `.avi` / `.flv` / `.wmv`) file onto the window and it asked me to use Open File. Why?
macOS requires explicit file permission when ATBPlayer converts those formats locally into smooth MP4 playback. Simply press <kbd>⌘O</kbd> (or click **Open File**) and select the file — ATBPlayer will prepare it automatically and even load its first embedded text subtitle track for you.

### 2. My subtitles appear slightly ahead of or behind the speaker's voice. How do I fix it?
Click **`•••`** on the bottom control bar, go to **Subtitles & Language**, and tap **`-0.5s`**, **`-0.1s`**, **`+0.1s`**, or **`+0.5s`** under **Timing sync adjustment** until the captions match the dialogue perfectly. Click **Reset** anytime to go back to `0.0s`.

### 3. Offline subtitle translation asked me to download a language pack. Is that normal?
Yes! ATBPlayer uses Apple's built-in on-device translation so your subtitles never leave your Mac. The first time you translate a new language pair (such as English → Simplified Chinese), macOS prompts once to download its free offline language pack. Once it finishes, translation works completely offline from then on.

### 4. Do I need an internet connection or an OpenAI account to generate AI subtitles?
No! ATBPlayer ships with the **Fast & Light (`tiny`)** offline Whisper model built right in, so you can click **`CC` → ✨ Generate AI Subtitles** with zero setup and zero internet. Connecting a cloud API in **Settings → AI Subtitles** is completely optional (only needed if you prefer cloud transcription or want **✨ AI context analysis** inside the Word Lookup card).

### 5. A video in my Media Library says "File needs to be reopened." What happened?
If you moved, renamed, or deleted a file in Finder — or if macOS refreshed folder permissions — click **Open File** in the prompt to point ATBPlayer to the file again. Your watch history and subtitles stay safe.

### 6. Will deleting a video from Media Library or clearing a playlist delete my file from my Mac?
Never. Removing items from **Media Library** or **Playlists** only removes ATBPlayer's list entry — your original video and audio files in Finder stay untouched.

### 7. Can I keep my settings, playlists, and Flash saves when moving to a new Mac?
Yes! Open **Settings → Data** and click **Export Backup…** to save a `.atbbackup` file. On your new Mac, open **Settings → Data → Import Backup…** and pick that file to bring everything over in one step.

---

## Need a Hand?

Still stuck or want to suggest a feature? We'd love to hear from you:
- **Email**: [aitobox@outlook.com](mailto:aitobox@outlook.com)
- **Community Forum**: [ATBPlayer Discussions](https://github.com/aitobox/ATBPlayerDoc/discussions)
- **Mac App Store**: [ATBPlayer on the Mac App Store](https://apps.apple.com/app/id6840287334)
- **Privacy Policy**: [Read our Privacy Policy](privacy_policy.md)

---

[← Chapter 5: Settings, AI Models & Backups](05-settings-and-backup.md) · [Back to Guide Home ↑](README.md)
