[← Back to Guide Home](README.md)

# Chapter 3: Your Offline AI Language Studio

*Turn any video into an interactive language lesson — generate subtitles, translate into two languages, look up words on click, and shadow tricky lines, all offline on your Mac.*

---

## Open the **Subtitles & Translation** Menu

Click the **`CC`** button on the bottom control bar to manage everything related to subtitles in one tidy menu:

![Subtitles and Translation popover menu with display modes, AI subtitle generation, and import options](images/03-subtitle-ai-menu.png)

1. **Display Mode Switcher** — Flip effortlessly between **Dual** (bilingual), **Original**, **Translated**, and **Off**. You can also press <kbd>S</kbd> anytime while watching to cycle through these modes.
2. **Offline AI Subtitles & Auto-Translate** — Click **✨ Generate AI Subtitles** to transcribe the video's speech directly on your Mac, choose the spoken language (or leave it on **Auto Detect**), and pick an **Auto-Translate** language.
3. **Transcript & Local Files** — Pop open the full synced **Transcript** (<kbd>⌘T</kbd>) or click **Import Local Subtitles…** to load your own `.srt`, `.vtt`, `.ass`, or `.ssa` file.

---

## 1. No Subtitles? Generate Them 100% Offline

Got a lecture, travel vlog, or movie without subtitles? You don't need an account, an API key, or even an internet connection:

1. Start playing your video and click **`CC`**.
2. Click **✨ Generate AI Subtitles**.
3. ATBPlayer uses its built-in **Fast & Light (`tiny`)** offline speech model to transcribe the audio right on your Mac — your audio never leaves your computer.

> [!TIP]
> **Want even higher accuracy for heavy accents or technical talks?** Visit **[Chapter 5: Settings & AI Models](05-settings-and-backup.md)** to download the free **Balanced (`base`)** or **High Quality (`small`)** offline models, or optionally connect your own cloud API.

### Automatic Bilingual Translation
Want translated subtitles right underneath the original dialogue?
- Choose a target language under **Auto-Translate** (for example, **Simplified Chinese**, **English**, **Japanese**, or **French**).
- By default, ATBPlayer uses **Apple's built-in On-Device Translation**, keeping your subtitles completely private and offline. The very first time you translate a new language pair, macOS may ask once to download its free offline language pack — just confirm the prompt and you're set for good.

---

## 2. Already Have Subtitle Files? Load, Sync & Export

- **Load in one step**: Drag a `.srt`, `.vtt`, `.ass`, or `.ssa` file right onto the video window, or click **`CC` → Import Local Subtitles…**. ATBPlayer remembers the link automatically next time you open that video.
- **Fix out-of-sync timing**: If words show up slightly too early or too late, click **`•••` → Subtitles & Language** and tap **`-0.5s`**, **`-0.1s`**, **`+0.1s`**, or **`+0.5s`** until the captions snap right onto the speaker's voice.
- **Save your subtitles**: Click **Export SRT** or **Export VTT** (in the Inspector or at the top of the **Transcript** panel) to save either the original text or a full **bilingual** subtitle file.

---

## 3. Click Any Word for Instant Dictionary Lookup + Synced Transcript

This is where watching turns into effortless learning. Press <kbd>⌘T</kbd> to open the **Transcript** sidebar, and click **any English word** right on the video's subtitles:

![Interactive word lookup popover showing dictionary definitions next to the live synced Transcript sidebar](images/03-word-lookup-and-transcript.png)

1. **Instant Word Lookup Card** — Playback pauses automatically so you never miss the next line. ATBPlayer's built-in offline dictionary immediately shows the word (plus its base root form, like `echoes → echo`), phonetic pronunciation (IPA), a **`🔊`** button to hear it spoken aloud, part-of-speech tags, and clear definitions.
   - *Need deeper nuance for slang or idioms?* Click **✨ AI context analysis** inside the card (available when you connect an online AI API in Settings) to get a tailored explanation of what the word means in *that exact sentence*.
2. **Searchable Transcript & Export** — Type any keyword into **Search the transcript…** to find a quote instantly, or click **⬇ Export** to save the script.
3. **Live Synced Script** — The active line highlights automatically as the video plays. Click **any line** in the transcript to jump straight to that moment.

---

## 4. Practice Listening & Speaking with One Hand

Keep your left hand relaxed on the bottom row of your keyboard while you shadow dialogue — no mouse required:

| Key | Action | Great For |
| :--- | :--- | :--- |
| <kbd>Z</kbd> or <kbd>[</kbd> | Jump to the **previous sentence** | Catching a phrase that went by too fast |
| <kbd>X</kbd> or <kbd>\</kbd> | **Replay the current sentence** | Listening again right away |
| <kbd>C</kbd> or <kbd>]</kbd> | Jump to the **next sentence** | Moving ahead at your own pace |
| <kbd>V</kbd> | Toggle **single-sentence loop** (`AB` button) | Repeating one tricky line until you nail the pronunciation |
| <kbd>S</kbd> | Cycle **Dual → Original → Translated → Off** | Testing your listening without peeking at translations |

> [!TIP]
> **Shadowing combo**: Slow the speed down to `0.75×`, switch the audio preset to **Clear vocals**, and press <kbd>V</kbd> to loop one tough sentence a few times. Once it clicks, press <kbd>R</kbd> to jump back to `1.0×` speed!

---

[← Chapter 2: Playback, Gestures & Sound](02-playback-and-controls.md) · [Next: Chapter 4 — Stay Organized: Media Library & Playlists →](04-library-and-playlists.md)
