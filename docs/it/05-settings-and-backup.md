# Capitolo 5: Su misura per te — Impostazioni, modelli IA e backup

*Personalizza l'aspetto, il suono e la trascrizione di ATBPlayer — e metti al sicuro l'intera libreria e la cronologia dei sottotitoli in un unico file portatile.*

Premi <kbd>⌘,</kbd> (oppure clicca su **Impostazioni (Settings)** in fondo alla barra laterale sinistra) in qualsiasi momento. Tutto è organizzato in quattro schede ordinate:

---

## 1. Generali (General) — Tema, lingua e aspetto dei sottotitoli

- **Tema dell'app (macOS) (App Theme)**: Scegli **💻 Auto (Sistema)** per seguire automaticamente macOS, oppure imposta **🌙 Scuro (Dark)** (ideale per le serate cinema) o **☀️ Chiaro (Light)**.
- **Lingua dell'app (App Language)**: Cambia l'interfaccia tra **English (en-US)**, **简体中文 (zh-CN)** o **Predefinita di sistema (System Default)**.
- **Aspetto sottotitoli (Subtitles Appearance)**:
    - Scegli una **Dimensione carattere sottotitoli (Subtitle Font Size)** confortevole (da `14 pt` in su) e osserva il riquadro **Anteprima sottotitoli (Subtitle Preview)** aggiornarsi dal vivo proprio sotto.
    - Lascia attiva l'opzione **Scala con la dimensione del lettore (Scale with Player Size)** affinché i sottotitoli crescano in modo fluido quando passi a schermo intero o colleghi un monitor esterno grande.

---

## 2. Riproduzione (Playback) — Le tue impostazioni predefinite

Stabilisci come deve comportarsi ogni nuovo video non appena lo apri:

- **Volume predefinito (Default Volume)**: Parti comodamente da `30%`, `50%`, `80%` o `100%`.
- **Velocità predefinita (Default Speed)**: Preferisci guardare le lezioni a `1.25×` o `1.5×` di default? Impostala qui una volta per tutte.
- **Ripresa automatica dalla cronologia (Auto-Resume History)**: Lascia attiva questa opzione affinché ATBPlayer ricordi dove hai messo in pausa e ti proponga di riprendere automaticamente la volta successiva.

---

## 3. Sottotitoli IA (AI Subtitles) — Modelli offline e motori di traduzione

Apri **Impostazioni (Settings) → Sottotitoli IA (AI Subtitles)** per scegliere come eseguire il riconoscimento vocale e la traduzione:

![Schermata Impostazioni aperta sulla scheda Sottotitoli IA con i modelli Whisper locali offline](images/05-settings-ai-models.png)

### Riconoscimento vocale (Whisper)

- **Locale offline (questo Mac) (Local Offline (this Mac))** *(Predefinito — 100% privato)*: Viene eseguito interamente sul tuo Mac, senza alcun caricamento esterno.
    - **Veloce e leggero · `tiny` (`Incluso` / `Bundled`)**: Già integrato dentro ATBPlayer! Avvio rapido, basso consumo di memoria, pronto all'uso senza configurazione.
    - **Bilanciato · `base`**: Un ottimo aggiornamento per l'uso quotidiano (~141 MB di download) che offre una precisione superiore sulla maggior parte dei video.
    - **Alta qualità · `small`**: La scelta migliore (~465 MB di download) per accenti marcati, dialoghi veloci o argomenti tecnici.
    - Clicca su **Scarica (Download)** accanto a qualsiasi modello per installarlo direttamente dentro ATBPlayer (con verifica automatica dell'integrità), oppure su **Elimina (Delete)** in qualsiasi momento per liberare spazio.
- **Genera sottotitoli automaticamente all'apertura (Auto-Generate Subtitles on Open)**: Attiva questa opzione se desideri che ATBPlayer avvii la trascrizione in automatico ogni volta che apri un video privo di sottotitoli.
- **API Cloud (Cloud API)** *(Opzionale)*: Preferisci la velocità del cloud? Imposta **Modalità di riconoscimento (Recognition Mode)** su **API Cloud (Cloud API)** e inserisci un endpoint API HTTPS e la tua chiave API (salvata in sicurezza nel **Portachiavi di macOS (Keychain)**). ATBPlayer ti chiederà sempre il consenso prima di caricare l'audio.

### Traduzione automatica sottotitoli (Subtitle Auto-Translation)

Scorri leggermente verso il basso in **Sottotitoli IA (AI Subtitles)** per configurare **Traduzione automatica sottotitoli (Subtitle Auto-Translation)**:

- **Locale offline (Local Offline)**: Usa la Traduzione sul dispositivo di Apple direttamente sul tuo Mac — i sottotitoli non lasciano mai il dispositivo.
- **API Online (Online API)** *(Opzionale)*: Collega **OpenAI**, **DeepSeek** o qualsiasi endpoint compatibile con OpenAI (le chiavi API sono salvate nel **Portachiavi di macOS (Keychain)**). Questa opzione sblocca anche il pulsante **✨ Analisi contestuale IA (AI context analysis)** dentro la scheda di ricerca parola!
- **Disattivata (Off)**: Disattiva la traduzione automatica se preferisci sottotitoli in una sola lingua.

---

## 4. Dati (Data) — Backup sicuri e pulizia

Passa alla scheda **Dati (Data)** per proteggere o ripulire i dati di ATBPlayer:

- **Esporta backup… (Export Backup…)**: Salva impostazioni, cronologia della libreria multimediale, playlist, sottotitoli collegati e salvataggi Flash in un unico file portatile `.atbbackup`. Perfetto prima di cambiare Mac o reinstallare macOS!
- **Importa backup… (Import Backup…)**: Ripristina un file `.atbbackup` mostrando un'anteprima chiara di tutto ciò che verrà aggiunto o aggiornato prima di applicare modifiche.
- **Pulizia archiviazione (Storage Cleanup)**: Usa **Svuota libreria multimediale (Clear Media Library)**, **Svuota playlist (Clear Playlists)** o **Ripristina tutte le impostazioni predefinite (Reset All Settings to Default)** quando vuoi ripartire da zero.

> [!TIP]
> **Massima tranquillità**: Svuotare la libreria o le playlist cancella soltanto gli elenchi salvati in ATBPlayer — **non tocca né elimina mai i file video e audio reali archiviati sul tuo Mac**.
