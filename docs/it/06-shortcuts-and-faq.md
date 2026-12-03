# Capitolo 6: Promemoria rapido — Scorciatoie e FAQ per iniziare

*Tutto ciò che ti serve a colpo d'occhio — insieme a risposte chiare alle domande più frequenti del primo giorno.*

---

## Promemoria delle scorciatoie da tastiera

Puoi aprire questo riferimento in qualsiasi momento direttamente dentro ATBPlayer cliccando su **Guida scorciatoie (Shortcuts Guide)** nella barra laterale sinistra:

![Finestra modale Guida scorciatoie da tastiera nell'app con scorciatoie per riproduzione e sottotitoli](images/06-shortcuts-modal.png)

### Controlli di riproduzione

| Tasto | Azione |
| :--- | :--- |
| <kbd>Space</kbd> o <kbd>K</kbd> | Riproduci / Pausa |
| <kbd>←</kbd> / <kbd>→</kbd> | Salta indietro / avanti di **5 secondi** |
| <kbd>J</kbd> / <kbd>L</kbd> | Salta indietro / avanti di **10 secondi** |
| <kbd>0</kbd> – <kbd>9</kbd> | Salta direttamente allo **0% – 90%** del video |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Volume **+10% / −10%** |
| <kbd>M</kbd> | Disattiva / Riattiva audio |
| <kbd>F</kbd> | Attiva / Disattiva schermo intero |
| <kbd>P</kbd> | Attiva / Disattiva Picture-in-Picture (PiP) |
| <kbd>R</kbd> | Ripristina velocità di riproduzione a `1.0×` |

### Sottotitoli e studio delle lingue

| Tasto | Azione |
| :--- | :--- |
| <kbd>S</kbd> | Cambia modalità sottotitoli (**Doppio → Originale → Tradotto → Disattivati**) |
| <kbd>Z</kbd> o <kbd>[</kbd> | Frase precedente nei sottotitoli |
| <kbd>X</kbd> o <kbd>\</kbd> | Riascolta la frase corrente nei sottotitoli |
| <kbd>C</kbd> o <kbd>]</kbd> | Frase successiva nei sottotitoli |
| <kbd>V</kbd> | Attiva / Disattiva loop su singola frase (`AB`) |

### Finestra e navigazione

| Tasto | Azione |
| :--- | :--- |
| <kbd>⌘O</kbd> | Apri un file multimediale locale |
| <kbd>⌘S</kbd> | Mostra / Nascondi la barra laterale sinistra |
| <kbd>⌘T</kbd> | Mostra / Nascondi la barra laterale destra **Trascrizione (Transcript)** |
| <kbd>⌘,</kbd> | Apri **Impostazioni (Settings)** |
| <kbd>⌘W</kbd> | Interrompi la riproduzione e torna alla schermata di benvenuto |
| <kbd>Esc</kbd> | Chiudi una finestra di dialogo, esci da schermo intero o interrompi |

---

## FAQ per iniziare

### 1. Ho trascinato un file `.mkv` (o `.avi` / `.flv` / `.wmv`) nella finestra e mi è stato chiesto di usare Apri file. Perché?

macOS richiede un'autorizzazione esplicita sul file quando ATBPlayer converte localmente questi formati in un MP4 fluido. Ti basta premere <kbd>⌘O</kbd> (o cliccare su **Apri file (Open File)**) e selezionare il file — ATBPlayer lo preparerà automaticamente e caricherà perfino la prima traccia di sottotitoli testuali incorporata.

### 2. I sottotitoli compaiono leggermente in anticipo o in ritardo rispetto alla voce. Come posso risolvere?

Clicca su **`•••`** nella barra dei controlli in basso, vai su **Sottotitoli e lingua (Subtitles & Language)** e premi **`-0.5s`**, **`-0.1s`**, **`+0.1s`** o **`+0.5s`** sotto **Regolazione sincronizzazione (Timing sync adjustment)** finché il testo non combacia perfettamente con i dialoghi. Clicca su **Ripristina (Reset)** in qualsiasi momento per tornare a `0.0s`.

### 3. La traduzione offline dei sottotitoli mi ha chiesto di scaricare un pacchetto linguistico. È normale?

Sì! ATBPlayer utilizza la traduzione sul dispositivo integrata di Apple affinché i tuoi sottotitoli non lascino mai il Mac. La prima volta che traduci una nuova coppia di lingue (ad esempio Inglese → Italiano), macOS ti chiede una sola volta di scaricare il pacchetto linguistico offline gratuito. Una volta completato, la traduzione funziona interamente offline.

### 4. Mi serve una connessione a internet o un account OpenAI per generare sottotitoli IA?

No! ATBPlayer include già il modello Whisper offline **Veloce e leggero (`tiny`)**, quindi puoi cliccare su **`CC` → ✨ Genera sottotitoli IA (Generate AI Subtitles)** senza configurazioni e senza internet. Collegare un'API cloud in **Impostazioni (Settings) → Sottotitoli IA (AI Subtitles)** è del tutto facoltativo (serve solo se preferisci la trascrizione via cloud o desideri **✨ Analisi contestuale IA (AI context analysis)** nella scheda di ricerca parola).

### 5. Un video nella mia Libreria multimediale indica "Il file deve essere riaperto" ("File needs to be reopened"). Cosa è successo?

Se hai spostato, rinominato o eliminato un file nel Finder — oppure se macOS ha aggiornato i permessi delle cartelle — clicca su **Apri file (Open File)** nell'avviso per indicare di nuovo il file ad ATBPlayer. La cronologia di visione e i sottotitoli restano al sicuro.

### 6. Eliminare un video dalla Libreria multimediale o svuotare una playlist cancella il file dal mio Mac?

Mai. Rimuovere elementi da **Libreria multimediale (Media Library)** o **Playlist (Playlists)** elimina soltanto la voce dall'elenco di ATBPlayer — i tuoi file video e audio originali nel Finder restano completamente intatti.

### 7. Posso conservare impostazioni, playlist e salvataggi Flash quando passo a un nuovo Mac?

Sì! Apri **Impostazioni (Settings) → Dati (Data)** e clicca su **Esporta backup… (Export Backup…)** per salvare un file `.atbbackup`. Sul nuovo Mac, apri **Impostazioni (Settings) → Dati (Data) → Importa backup… (Import Backup…)** e seleziona quel file per trasferire tutto in un solo passaggio.

---

## Ti serve una mano?

Sei ancora bloccato o vuoi suggerire una funzionalità? Saremo felici di sentirti:

- **Email**: [aitobox@outlook.com](mailto:aitobox@outlook.com)
- **Forum della community**: [Forum della community ATBPlayer (r/AIToBox)](https://www.reddit.com/r/AIToBox/)
- **Mac App Store**: [ATBPlayer sul Mac App Store](https://apps.apple.com/app/id6840287334)
- **Informativa sulla privacy**: [Leggi la nostra Informativa sulla privacy](privacy_policy.md)
