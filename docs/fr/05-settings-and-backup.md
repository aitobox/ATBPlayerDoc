# Chapitre 5 : À votre image — Réglages, modèles IA et sauvegardes

*Personnalisez l'apparence, le son et la transcription d'ATBPlayer — et sauvegardez toute votre médiathèque ainsi que votre historique de sous-titres dans un seul fichier portable.*

Appuyez sur <kbd>⌘,</kbd> (ou cliquez sur **Réglages (Settings)** en bas de la barre latérale gauche) à tout moment. Tout est organisé en quatre onglets clairs :

---

## 1. Général (General) — Thème, langue et apparence des sous-titres

- **Thème de l'application (App Theme)** : Choisissez **💻 Automatique (Système) (Auto (System))** pour suivre macOS automatiquement, ou fixez **🌙 Sombre (Dark)** (idéal pour les soirées cinéma) ou **☀️ Clair (Light)**.
- **Langue de l'application (App Language)** : Basculez l'interface entre **English (en-US)**, **简体中文 (zh-CN)** ou **Par défaut du système (System Default)**.
- **Apparence des sous-titres (Subtitles Appearance)** :
    - Choisissez votre **Taille de police des sous-titres (Subtitle Font Size)** confortable (`14 pt` et plus) et observez l'encadré **Aperçu des sous-titres (Subtitle Preview)** se mettre à jour en direct juste en dessous.
    - Gardez **Adapter à la taille du lecteur (Scale with Player Size)** activé pour que les sous-titres grandissent harmonieusement lorsque vous passez en plein écran ou branchez un grand moniteur externe.

---

## 2. Lecture (Playback) — Vos préférences par défaut

Définissez le comportement de chaque nouvelle vidéo dès son ouverture :

- **Volume par défaut (Default Volume)** : Démarrez confortablement à `30%`, `50%`, `80%` ou `100%`.
- **Vitesse par défaut (Default Speed)** : Vous préférez regarder vos cours à `1.25×` ou `1.5×` par défaut ? Réglez-la une seule fois ici.
- **Reprise automatique (Auto-Resume History)** : Laissez cette option activée pour qu'ATBPlayer retienne l'endroit où vous avez mis en pause et vous propose automatiquement de reprendre la prochaine fois.

---

## 3. Sous-titres IA (AI Subtitles) — Modèles hors ligne et moteurs de traduction

Ouvrez **Réglages (Settings) → Sous-titres IA (AI Subtitles)** pour choisir le mode d'exécution de la reconnaissance vocale et de la traduction :

![Écran Réglages ouvert sur l'onglet Sous-titres IA présentant les modèles Whisper locaux hors ligne](images/05-settings-ai-models.png)

### Reconnaissance vocale (Whisper)

- **Local hors ligne (ce Mac) (Local Offline)** *(Par défaut — 100 % privé)* : S'exécute intégralement sur votre Mac sans aucun envoi en ligne.
    - **Rapide et léger (Fast & Light) · `tiny` (`Bundled`)** : Déjà inclus dans ATBPlayer ! Démarrage rapide, faible consommation mémoire, prêt immédiatement sans aucune configuration.
    - **Équilibré (Balanced) · `base`** : Un excellent choix au quotidien (téléchargement d'environ 141 Mo) pour une précision plus fine sur la plupart des vidéos.
    - **Haute qualité (High Quality) · `small`** : La meilleure option (téléchargement d'environ 465 Mo) pour les accents prononcés, les dialogues rapides ou les sujets techniques.
    - Cliquez sur **Télécharger (Download)** sur n'importe quel modèle pour l'installer directement dans ATBPlayer (intégrité vérifiée automatiquement), ou sur **Supprimer (Delete)** à tout moment pour libérer de l'espace.
- **Générer automatiquement les sous-titres à l'ouverture (Auto-Generate Subtitles on Open)** : Activez cette option si vous souhaitez qu'ATBPlayer lance la transcription automatiquement dès que vous ouvrez une vidéo dépourvue de sous-titres.
- **API Cloud (Cloud API)** *(Facultatif)* : Vous préférez la vitesse du cloud ? Passez **Mode de reconnaissance (Recognition Mode)** sur **Cloud API**, puis saisissez une adresse d'API HTTPS et une clé API (stockée en toute sécurité dans votre **Trousseau macOS (Keychain)**). ATBPlayer vous demandera toujours votre accord avant d'envoyer l'audio.

### Traduction automatique des sous-titres (Subtitle Auto-Translation)

Faites défiler légèrement vers le bas dans **Sous-titres IA (AI Subtitles)** pour configurer **Traduction automatique des sous-titres (Subtitle Auto-Translation)** :

- **Local hors ligne (Local Offline)** : Utilise la traduction sur l'appareil d'Apple directement sur votre Mac — vos sous-titres ne quittent jamais votre appareil.
- **API en ligne (Online API)** *(Facultatif)* : Connectez **OpenAI**, **DeepSeek** ou tout point de terminaison compatible OpenAI (les clés API sont enregistrées dans le **Trousseau macOS (Keychain)**). Cela débloque également le bouton **✨ Analyse contextuelle IA (AI context analysis)** dans la carte de définition de mot !
- **Désactivé (Off)** : Désactive la traduction automatique si vous souhaitez uniquement des sous-titres monolingues.

---

## 4. Données (Data) — Sauvegardes sûres et nettoyage

Accédez à l'onglet **Données (Data)** pour protéger ou nettoyer vos données ATBPlayer :

- **Exporter une sauvegarde… (Export Backup…)** : Enregistre vos réglages, l'historique de votre médiathèque, vos playlists, les sous-titres associés et vos sauvegardes Flash dans un seul fichier portable `.atbbackup`. Idéal avant de changer de Mac ou de réinstaller macOS !
- **Importer une sauvegarde… (Import Backup…)** : Restaure un fichier `.atbbackup` et affiche un aperçu clair de tout ce qui sera ajouté ou mis à jour avant d'appliquer les modifications.
- **Nettoyage du stockage (Storage Cleanup)** : Utilisez **Vider la médiathèque (Clear Media Library)**, **Vider les playlists (Clear Playlists)** ou **Réinitialiser tous les réglages (Reset All Settings to Default)** lorsque vous souhaitez repartir sur une base propre.

> [!TIP]
> **Tranquillité d'esprit** : Vider votre médiathèque ou vos playlists supprime uniquement les listes enregistrées dans ATBPlayer — **cela ne touche et ne supprime jamais les fichiers vidéo et audio réels stockés sur votre Mac**.
