# Kapitel 6: Schnellübersicht — Tastenkürzel & FAQ für Einsteiger

*Alles Wichtige auf einen Blick — plus verständliche Antworten auf die häufigsten Fragen am ersten Tag.*

---

## Tastenkürzel-Spickzettel

Diese Übersicht können Sie jederzeit direkt in ATBPlayer aufrufen, indem Sie in der linken Seitenleiste auf **Tastenkürzel (Shortcuts Guide)** klicken:

![Integriertes Tastenkürzel-Fenster in ATBPlayer mit Kurzbefehlen für Wiedergabe und Untertitel](images/06-shortcuts-modal.png)

### Wiedergabesteuerung

| Taste | Aktion |
| :--- | :--- |
| <kbd>Space</kbd> oder <kbd>K</kbd> | Wiedergabe / Pause |
| <kbd>←</kbd> / <kbd>→</kbd> | **5 Sekunden** zurück- / vorspringen |
| <kbd>J</kbd> / <kbd>L</kbd> | **10 Sekunden** zurück- / vorspringen |
| <kbd>0</kbd> – <kbd>9</kbd> | Direkt zu **0 % – 90 %** des Videos springen |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Lautstärke **+10 % / −10 %** |
| <kbd>M</kbd> | Stumm ein / aus |
| <kbd>F</kbd> | Vollbild umschalten |
| <kbd>P</kbd> | Bild-in-Bild (PiP) umschalten |
| <kbd>R</kbd> | Wiedergabegeschwindigkeit auf `1.0×` zurücksetzen |

### Untertitel & Sprachlernen

| Taste | Aktion |
| :--- | :--- |
| <kbd>S</kbd> | Untertitel-Anzeigemodus durchschalten (**Zweisprachig → Original → Übersetzt → Aus**) |
| <kbd>Z</kbd> oder <kbd>[</kbd> | Vorheriger Untertitelsatz |
| <kbd>X</kbd> oder <kbd>\</kbd> | Aktuellen Untertitelsatz wiederholen |
| <kbd>C</kbd> oder <kbd>]</kbd> | Nächster Untertitelsatz |
| <kbd>V</kbd> | Einzelsatz-Schleife (`AB`) umschalten |

### Fenster & Navigation

| Taste | Aktion |
| :--- | :--- |
| <kbd>⌘O</kbd> | Lokale Mediendatei öffnen |
| <kbd>⌘S</kbd> | Linke Seitenleiste ein- / ausblenden |
| <kbd>⌘T</kbd> | Rechte **Transkript (Transcript)**-Seitenleiste ein- / ausblenden |
| <kbd>⌘,</kbd> | **Einstellungen (Settings)** öffnen |
| <kbd>⌘W</kbd> | Wiedergabe stoppen und zum Startbildschirm zurückkehren |
| <kbd>Esc</kbd> | Dialog schließen, Vollbild verlassen oder Wiedergabe stoppen |

---

## FAQ für Einsteiger

### 1. Ich habe eine `.mkv`- (oder `.avi`- / `.flv`- / `.wmv`-)Datei ins Fenster gezogen und wurde gebeten, „Datei öffnen“ zu verwenden. Warum?

macOS verlangt eine ausdrückliche Dateiberechtigung, wenn ATBPlayer diese Formate lokal für eine flüssige MP4-Wiedergabe aufbereitet. Drücken Sie einfach <kbd>⌘O</kbd> (oder klicken Sie auf **Datei öffnen / Open File**) und wählen Sie die Datei aus — ATBPlayer bereitet sie automatisch vor und lädt sogar die erste eingebettete Text-Untertitelspur für Sie.

### 2. Meine Untertitel erscheinen etwas vor oder nach der Stimme. Wie behebe ich das?

Klicken Sie in der unteren Steuerleiste auf **`•••`**, wechseln Sie zu **Untertitel & Sprache (Subtitles & Language)** und tippen Sie unter **Timing-Synchronisation (Timing sync adjustment)** auf **`-0.5s`**, **`-0.1s`**, **`+0.1s`** oder **`+0.5s`**, bis die Untertitel exakt zum Dialog passen. Mit **Zurücksetzen (Reset)** kehren Sie jederzeit zu `0.0s` zurück.

### 3. Die Offline-Untertitelübersetzung hat mich aufgefordert, ein Sprachpaket herunterzuladen. Ist das normal?

Ja! ATBPlayer nutzt Apples integrierte On-Device-Übersetzung, damit Ihre Untertitel Ihren Mac niemals verlassen. Wenn Sie ein neues Sprachpaar (etwa Englisch → Vereinfachtes Chinesisch) zum ersten Mal übersetzen, bittet macOS einmalig um den Download des kostenlosen Offline-Sprachpakets. Sobald dieser abgeschlossen ist, läuft die Übersetzung fortan komplett offline.

### 4. Brauche ich eine Internetverbindung oder ein OpenAI-Konto, um KI-Untertitel zu generieren?

Nein! ATBPlayer bringt das Offline-Whisper-Modell **Schnell & Leicht (`tiny`)** bereits integriert mit, sodass Sie sofort ohne Einrichtung und ohne Internet auf **`CC` → ✨ KI-Untertitel generieren (Generate AI Subtitles)** klicken können. Das Verbinden einer Cloud-API unter **Einstellungen → KI-Untertitel (Settings → AI Subtitles)** ist völlig optional (nur nötig, wenn Sie Cloud-Transkription bevorzugen oder **✨ KI-Kontextanalyse (AI context analysis)** in der Wortnachschlage-Karte nutzen möchten).

### 5. Bei einem Video in meiner Mediathek steht „Datei muss erneut geöffnet werden“ („File needs to be reopened“). Was ist passiert?

Wenn Sie eine Datei im Finder verschoben, umbenannt oder gelöscht haben — oder macOS die Ordnerberechtigungen aktualisiert hat —, klicken Sie in der Meldung auf **Datei öffnen (Open File)**, um ATBPlayer den aktuellen Speicherort zu zeigen. Ihr Wiedergabeverlauf und Ihre Untertitel bleiben erhalten.

### 6. Werden meine Dateien auf dem Mac gelöscht, wenn ich ein Video aus der Mediathek entferne oder eine Wiedergabeliste leere?

Niemals. Das Entfernen von Einträgen aus der **Mediathek (Media Library)** oder aus **Wiedergabelisten (Playlists)** löscht nur den Listeneintrag in ATBPlayer — Ihre ursprünglichen Video- und Audiodateien im Finder bleiben völlig unberührt.

### 7. Kann ich meine Einstellungen, Wiedergabelisten und Flash-Spielstände auf einen neuen Mac mitnehmen?

Ja! Öffnen Sie **Einstellungen → Daten (Settings → Data)** und klicken Sie auf **Backup exportieren… (Export Backup…)**, um eine `.atbbackup`-Datei zu speichern. Öffnen Sie auf Ihrem neuen Mac **Einstellungen → Daten → Backup importieren… (Import Backup…)** und wählen Sie diese Datei aus, um alles in einem Schritt zu übernehmen.

---

## Brauchen Sie Hilfe?

Sie kommen nicht weiter oder möchten eine Funktion vorschlagen? Wir freuen uns auf Ihre Nachricht:

- **E-Mail**: [aitobox@outlook.com](mailto:aitobox@outlook.com)
- **Community-Forum**: [ATBPlayer Community-Forum (r/AIToBox)](https://www.reddit.com/r/AIToBox/)
- **Mac App Store**: [ATBPlayer im Mac App Store](https://apps.apple.com/app/id6840287334)
- **Datenschutzerklärung**: [Unsere Datenschutzerklärung lesen](privacy_policy.md)
