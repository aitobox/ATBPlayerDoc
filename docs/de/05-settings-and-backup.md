# Kapitel 5: Ganz nach Ihrem Geschmack — Einstellungen, KI-Modelle & Backups

*Stimmen Sie Design, Klang und Spracherkennung von ATBPlayer genau auf Ihre Wünsche ab — und sichern Sie Ihre gesamte Mediathek samt Untertitelverlauf in einer einzigen portablen Datei.*

Drücken Sie jederzeit <kbd>⌘,</kbd> (oder klicken Sie unten in der linken Seitenleiste auf **Einstellungen / Settings**). Alles ist übersichtlich in vier Tabs gegliedert:

---

## 1. Allgemein (General) — Design, Sprache & Untertitel-Optik

- **App-Design (App Theme, macOS)**: Wählen Sie **💻 Automatisch (System)**, um dem macOS-Erscheinungsbild zu folgen, oder fixieren Sie **🌙 Dunkel (Dark)** (ideal für Filmabende) bzw. **☀️ Hell (Light)**.
- **App-Sprache (App Language)**: Wechseln Sie die Benutzeroberfläche zwischen **English (en-US)**, **简体中文 (zh-CN)** oder **Systemstandard (System Default)**.
- **Untertitel-Darstellung (Subtitles Appearance)**:
    - Stellen Sie Ihre angenehme **Untertitel-Schriftgröße (Subtitle Font Size)** (ab `14 pt`) ein und beobachten Sie direkt darunter, wie sich die **Untertitel-Vorschau (Subtitle Preview)** live aktualisiert.
    - Lassen Sie **Mit Player-Größe skalieren (Scale with Player Size)** aktiviert, damit Untertitel beim Wechsel in den Vollbildmodus oder auf einen großen externen Monitor automatisch harmonisch mitwachsen.

---

## 2. Wiedergabe (Playback) — Ihre täglichen Standardwerte

Legen Sie fest, wie sich jedes neue Video sofort beim Öffnen verhält:

- **Standard-Lautstärke (Default Volume)**: Starten Sie angenehm bei `30%`, `50%`, `80%` oder `100%`.
- **Standard-Geschwindigkeit (Default Speed)**: Schauen Sie Vorträge standardmäßig lieber mit `1.25×` oder `1.5×`? Einmal hier einstellen, fertig.
- **Verlauf automatisch fortsetzen (Auto-Resume History)**: Lassen Sie diese Option aktiv, damit sich ATBPlayer Ihre letzte Position merkt und beim nächsten Mal automatisch das Fortsetzen anbietet.

---

## 3. KI-Untertitel (AI Subtitles) — Offline-Modelle & Übersetzungs-Engines

Öffnen Sie **Einstellungen → KI-Untertitel (Settings → AI Subtitles)**, um festzulegen, wie Spracherkennung und Übersetzung arbeiten:

![Einstellungsfenster im Tab AI Subtitles mit den lokalen Offline-Whisper-Modellen](images/05-settings-ai-models.png)

### Spracherkennung (Whisper)

- **Lokal offline — dieser Mac (Local Offline)** *(Standard — 100 % privat)*: Läuft vollständig auf Ihrem Mac ohne jegliche Uploads.
    - **Schnell & Leicht · `tiny` (`Bundled`)**: Bereits in ATBPlayer enthalten! Schneller Start, geringer Speicherbedarf und sofort ohne Einrichtung einsatzbereit.
    - **Ausgewogen · `base` (Balanced)**: Ein hervorragendes Upgrade für den Alltag (ca. 141 MB Download) mit höherer Genauigkeit bei den meisten Videos.
    - **Hohe Qualität · `small` (High Quality)**: Die beste Wahl (ca. 465 MB Download) bei Akzenten, schnellen Dialogen oder Fachthemen.
    - Klicken Sie bei einem Modell auf **Laden (Download)**, um es direkt in ATBPlayer zu installieren (mit automatischer Integritätsprüfung), oder jederzeit auf **Löschen (Delete)**, um Speicherplatz freizugeben.
- **Untertitel beim Öffnen automatisch generieren (Auto-Generate Subtitles on Open)**: Aktivieren Sie diese Option, wenn ATBPlayer automatisch mit der Transkription beginnen soll, sobald Sie ein Video ohne Untertitel öffnen.
- **Cloud-API (Cloud API)** *(Optional)*: Bevorzugen Sie Cloud-Geschwindigkeit? Stellen Sie den **Erkennungsmodus (Recognition Mode)** auf **Cloud API** um und geben Sie einen HTTPS-API-Endpunkt sowie einen API-Schlüssel ein (sicher im **macOS Keychain** gespeichert). ATBPlayer bittet Sie vor jedem Audio-Upload immer um Ihre Zustimmung.

### Automatische Untertitel-Übersetzung (Subtitle Auto-Translation)

Scrollen Sie im Tab **KI-Untertitel (AI Subtitles)** etwas nach unten, um **Subtitle Auto-Translation** einzurichten:

- **Lokal offline (Local Offline)**: Nutzt Apples On-Device-Übersetzung direkt auf Ihrem Mac — Ihre Untertitel verlassen das Gerät niemals.
- **Online-API (Online API)** *(Optional)*: Verbinden Sie **OpenAI**, **DeepSeek** oder einen beliebigen OpenAI-kompatiblen Endpunkt (API-Schlüssel werden im **macOS Keychain** gesichert). Damit schalten Sie zugleich die Schaltfläche **✨ KI-Kontextanalyse (AI context analysis)** in der Wortnachschlage-Karte frei!
- **Aus (Off)**: Deaktiviert die automatische Übersetzung, wenn Sie ausschließlich einsprachige Untertitel wünschen.

---

## 4. Daten (Data) — Sichere Backups & Aufräumen

Wechseln Sie zum Tab **Daten (Data)**, um Ihre ATBPlayer-Daten zu sichern oder aufzuräumen:

- **Backup exportieren… (Export Backup…)**: Speichert Ihre Einstellungen, Ihren Mediathek-Verlauf, Wiedergabelisten, verknüpfte Untertitel und Flash-Spielstände in einer einzigen portablen `.atbbackup`-Datei. Ideal vor einem Mac-Wechsel oder einer macOS-Neuinstallation!
- **Backup importieren… (Import Backup…)**: Stellt eine `.atbbackup`-Datei wieder her und zeigt vorab eine klare Vorschau aller hinzuzufügenden oder zu aktualisierenden Elemente an, bevor Änderungen vorgenommen werden.
- **Speicher bereinigen (Storage Cleanup)**: Nutzen Sie **Mediathek leeren (Clear Media Library)**, **Wiedergabelisten leeren (Clear Playlists)** oder **Alle Einstellungen zurücksetzen (Reset All Settings to Default)**, wenn Sie neu anfangen möchten.

> [!TIP]
> **Sorgenfrei aufräumen**: Das Leeren der Mediathek oder der Wiedergabelisten entfernt ausschließlich die gespeicherten Listen in ATBPlayer — **Ihre eigentlichen Video- und Audiodateien auf Ihrem Mac werden niemals angerührt oder gelöscht**.
