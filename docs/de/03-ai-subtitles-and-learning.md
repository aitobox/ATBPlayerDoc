# Kapitel 3: Ihr Offline-KI-Sprachstudio

*Verwandeln Sie jedes Video in eine interaktive Sprachlektion — generieren Sie Untertitel, übersetzen Sie zweisprachig, schlagen Sie Wörter per Klick nach und trainieren Sie knifflige Sätze im Shadowing-Modus, komplett offline auf Ihrem Mac.*

---

## Das Menü **Untertitel & Übersetzung (Subtitles & Translation)** öffnen

Klicken Sie in der unteren Steuerleiste auf die Schaltfläche **`CC`**, um alles rund um Untertitel in einem übersichtlichen Menü zu steuern:

![Popover-Menü Untertitel und Übersetzung mit Anzeigemodi, KI-Untertitelgenerierung und Importoptionen](images/03-subtitle-ai-menu.png)

1. **Anzeigemodus-Umschalter** — Wechseln Sie mühelos zwischen **Zweisprachig (Dual)**, **Original**, **Übersetzt (Translated)** und **Aus (Off)**. Während der Wiedergabe können Sie diese Modi jederzeit auch mit <kbd>S</kbd> durchschalten.
2. **Offline-KI-Untertitel & Automatische Übersetzung** — Klicken Sie auf **✨ KI-Untertitel generieren (Generate AI Subtitles)**, um die gesprochene Sprache direkt auf Ihrem Mac zu transkribieren, wählen Sie die gesprochene Sprache (oder belassen Sie **Automatisch erkennen / Auto Detect**) und legen Sie eine Zielsprache unter **Automatisch übersetzen (Auto-Translate)** fest.
3. **Transkript & Lokale Dateien** — Öffnen Sie das vollständig synchronisierte **Transkript (Transcript)** (<kbd>⌘T</kbd>) oder klicken Sie auf **Lokale Untertitel importieren… (Import Local Subtitles…)**, um eine eigene `.srt`-, `.vtt`-, `.ass`- oder `.ssa`-Datei zu laden.

---

## 1. Keine Untertitel vorhanden? 100 % offline generieren

Sie haben einen Vortrag, ein Reise-Vlog oder einen Film ohne Untertitel? Sie brauchen weder ein Konto noch einen API-Schlüssel oder eine Internetverbindung:

1. Starten Sie die Wiedergabe Ihres Videos und klicken Sie auf **`CC`**.
2. Klicken Sie auf **✨ KI-Untertitel generieren (Generate AI Subtitles)**.
3. ATBPlayer nutzt das integrierte Offline-Sprachmodell **Schnell & Leicht (`tiny` / Fast & Light)**, um den Ton direkt auf Ihrem Mac zu transkribieren — Ihre Audiodaten verlassen Ihren Computer niemals.

> [!TIP]
> **Sie wünschen sich noch höhere Genauigkeit bei starken Akzenten oder Fachvorträgen?** In **[Kapitel 5: Einstellungen & KI-Modelle](05-settings-and-backup.md)** erfahren Sie, wie Sie die kostenlosen Offline-Modelle **Ausgewogen (`base` / Balanced)** oder **Hohe Qualität (`small` / High Quality)** herunterladen oder optional Ihre eigene Cloud-API verbinden.

### Automatische zweisprachige Übersetzung

Möchten Sie die übersetzten Untertitel direkt unter dem Originaldialog sehen?

- Wählen Sie unter **Automatisch übersetzen (Auto-Translate)** eine Zielsprache (zum Beispiel **Vereinfachtes Chinesisch**, **Englisch**, **Japanisch** oder **Französisch**).
- Standardmäßig verwendet ATBPlayer **Apples integrierte On-Device-Übersetzung**, sodass Ihre Untertitel vollständig privat und offline bleiben. Beim allerersten Übersetzen eines neuen Sprachpaars fragt macOS möglicherweise einmalig nach dem Download des kostenlosen Offline-Sprachpakets — bestätigen Sie die Abfrage einfach, und ab dann funktioniert alles dauerhaft offline.

---

## 2. Sie haben bereits Untertiteldateien? Laden, synchronisieren & exportieren

- **In einem Schritt laden**: Ziehen Sie eine `.srt`-, `.vtt`-, `.ass`- oder `.ssa`-Datei direkt in das Videofenster oder klicken Sie auf **`CC` → Lokale Untertitel importieren… (Import Local Subtitles…)**. ATBPlayer merkt sich die Verknüpfung beim nächsten Öffnen des Videos automatisch.
- **Zeitversatz korrigieren**: Erscheinen die Untertitel minimal zu früh oder zu spät, klicken Sie auf **`•••` → Untertitel & Sprache (Subtitles & Language)** und tippen auf **`-0.5s`**, **`-0.1s`**, **`+0.1s`** oder **`+0.5s`**, bis die Zeilen exakt zur Stimme passen.
- **Untertitel speichern**: Klicken Sie auf **SRT exportieren (Export SRT)** oder **VTT exportieren (Export VTT)** (im Inspektor oder oben im **Transkript**-Bereich), um wahlweise den Originaltext oder eine vollständige **zweisprachige** Untertiteldatei zu sichern.

---

## 3. Beliebiges Wort für Sofort-Wörterbuch anklicken + synchronisiertes Transkript

Hier wird aus einfachem Zuschauen müheloses Lernen. Drücken Sie <kbd>⌘T</kbd>, um die **Transkript (Transcript)**-Seitenleiste zu öffnen, und klicken Sie auf **ein beliebiges englisches Wort** direkt in den Videountertiteln:

![Interaktive Wortnachschlage-Karte mit Wörterbuchdefinitionen neben der live synchronisierten Transkript-Seitenleiste](images/03-word-lookup-and-transcript.png)

1. **Sofortige Wortnachschlage-Karte** — Die Wiedergabe pausiert automatisch, damit Sie die nächste Zeile nicht verpassen. Das integrierte Offline-Wörterbuch von ATBPlayer zeigt sofort das Wort (inklusive Grundform, z. B. `echoes → echo`), die Lautschrift (IPA), eine **`🔊`**-Schaltfläche zum Anhören der Aussprache, Wortarten und verständliche Definitionen.
    - *Sie brauchen feinere Nuancen für Slang oder Redewendungen?* Klicken Sie in der Karte auf **✨ KI-Kontextanalyse (AI context analysis)** (verfügbar, sobald Sie in den Einstellungen eine Online-KI-API verbinden), um eine passgenaue Erklärung dafür zu erhalten, was das Wort in *genau diesem Satz* bedeutet.
2. **Durchsuchbares Transkript & Export** — Geben Sie ein beliebiges Stichwort in **Transkript durchsuchen… (Search the transcript…)** ein, um eine Textstelle sofort zu finden, oder klicken Sie auf **⬇ Exportieren (Export)**, um das Skript zu speichern.
3. **Live synchronisiertes Skript** — Die aktuelle Zeile wird während der Wiedergabe automatisch hervorgehoben. Klicken Sie auf **eine beliebige Zeile** im Transkript, um direkt zu genau dieser Stelle zu springen.

---

## 4. Hörverstehen & Sprechen einhändig trainieren

Lassen Sie Ihre linke Hand entspannt auf der unteren Tastenreihe ruhen, während Sie Dialoge nachsprechen — ganz ohne Maus:

| Taste | Aktion | Ideal für |
| :--- | :--- | :--- |
| <kbd>Z</kbd> oder <kbd>[</kbd> | Zum **vorherigen Satz** springen | Eine Wendung erneut hören, die zu schnell vorbeiging |
| <kbd>X</kbd> oder <kbd>\</kbd> | **Aktuellen Satz wiederholen** | Sofort noch einmal genau hinhören |
| <kbd>C</kbd> oder <kbd>]</kbd> | Zum **nächsten Satz** springen | Im eigenen Tempo weitergehen |
| <kbd>V</kbd> | **Einzelsatz-Schleife (`AB`)** umschalten | Eine knifflige Zeile wiederholen, bis die Aussprache sitzt |
| <kbd>S</kbd> | **Zweisprachig → Original → Übersetzt → Aus** durchschalten | Das Hörverstehen testen, ohne auf die Übersetzung zu spicken |

> [!TIP]
> **Shadowing-Kombi**: Stellen Sie die Geschwindigkeit auf `0.75×`, wählen Sie das Audio-Preset **Klare Stimmen (Clear vocals)** und drücken Sie <kbd>V</kbd>, um einen anspruchsvollen Satz mehrfach zu wiederholen. Sobald er sitzt, springen Sie mit <kbd>R</kbd> sofort wieder auf `1.0×`-Geschwindigkeit zurück!
