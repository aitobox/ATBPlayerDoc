# Chapitre 6 : Mémo rapide — Raccourcis et FAQ débutant

*Tout l'essentiel en un coup d'œil — plus des réponses simples aux questions les plus fréquentes dès le premier jour.*

---

## Mémo des raccourcis clavier

Vous pouvez afficher cet aide-mémoire directement dans ATBPlayer à tout moment en cliquant sur **Guide des raccourcis (Shortcuts Guide)** dans la barre latérale gauche :

![Fenêtre modale intégrée du mémo des raccourcis clavier présentant les commandes de lecture et de sous-titres](images/06-shortcuts-modal.png)

### Commandes de lecture

| Touche | Action |
| :--- | :--- |
| <kbd>Space</kbd> ou <kbd>K</kbd> | Lecture / Pause |
| <kbd>←</kbd> / <kbd>→</kbd> | Reculer / Avancer de **5 secondes** |
| <kbd>J</kbd> / <kbd>L</kbd> | Reculer / Avancer de **10 secondes** |
| <kbd>0</kbd> – <kbd>9</kbd> | Aller directement à **0 % – 90 %** de la vidéo |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Volume **+10 % / −10 %** |
| <kbd>M</kbd> | Couper / Rétablir le son |
| <kbd>F</kbd> | Activer / Quitter le plein écran |
| <kbd>P</kbd> | Activer / Quitter l'Image dans l'image (PiP) |
| <kbd>R</kbd> | Réinitialiser la vitesse de lecture à `1.0×` |

### Sous-titres et étude des langues

| Touche | Action |
| :--- | :--- |
| <kbd>S</kbd> | Alterner le mode d'affichage des sous-titres (**Double → Original → Traduit → Désactivé**) |
| <kbd>Z</kbd> ou <kbd>[</kbd> | Phrase de sous-titre précédente |
| <kbd>X</kbd> ou <kbd>\</kbd> | Rejouer la phrase de sous-titre actuelle |
| <kbd>C</kbd> ou <kbd>]</kbd> | Phrase de sous-titre suivante |
| <kbd>V</kbd> | Activer / Désactiver la boucle sur une phrase (`AB`) |

### Fenêtre et navigation

| Touche | Action |
| :--- | :--- |
| <kbd>⌘O</kbd> | Ouvrir un fichier multimédia local |
| <kbd>⌘S</kbd> | Afficher / Masquer la barre latérale gauche |
| <kbd>⌘T</kbd> | Afficher / Masquer la barre latérale droite **Transcription (Transcript)** |
| <kbd>⌘,</kbd> | Ouvrir les **Réglages (Settings)** |
| <kbd>⌘W</kbd> | Arrêter la lecture et revenir à l'écran d'accueil |
| <kbd>Esc</kbd> | Fermer une boîte de dialogue, quitter le plein écran ou arrêter la lecture |

---

## FAQ débutant

### 1. J'ai glissé un fichier `.mkv` (ou `.avi` / `.flv` / `.wmv`) dans la fenêtre et l'app m'a demandé d'utiliser Ouvrir un fichier. Pourquoi ?

macOS exige une autorisation explicite d'accès au fichier lorsque ATBPlayer convertit localement ces formats pour une lecture MP4 fluide. Appuyez simplement sur <kbd>⌘O</kbd> (ou cliquez sur **Ouvrir un fichier (Open File)**) et sélectionnez le fichier — ATBPlayer le préparera automatiquement et chargera même sa première piste de sous-titres texte intégrée.

### 2. Mes sous-titres s'affichent légèrement en avance ou en retard par rapport à la voix. Comment corriger cela ?

Cliquez sur **`•••`** dans la barre de commandes inférieure, allez dans **Sous-titres et langue (Subtitles & Language)** et cliquez sur **`-0.5s`**, **`-0.1s`**, **`+0.1s`** ou **`+0.5s`** sous **Ajustement de la synchronisation (Timing sync adjustment)** jusqu'à ce que les sous-titres correspondent parfaitement aux dialogues. Cliquez sur **Réinitialiser (Reset)** à tout moment pour revenir à `0.0s`.

### 3. La traduction hors ligne des sous-titres m'a demandé de télécharger un pack de langue. Est-ce normal ?

Oui ! ATBPlayer utilise la traduction intégrée sur l'appareil d'Apple afin que vos sous-titres ne quittent jamais votre Mac. La première fois que vous traduisez une nouvelle paire de langues (par exemple Anglais → Français), macOS propose une seule fois de télécharger gratuitement son pack de langue hors ligne. Une fois le téléchargement terminé, la traduction fonctionne entièrement hors ligne.

### 4. Ai-je besoin d'une connexion Internet ou d'un compte OpenAI pour générer des sous-titres IA ?

Non ! ATBPlayer intègre déjà le modèle Whisper hors ligne **Rapide et léger (Fast & Light, `tiny`)**, vous permettant de cliquer sur **`CC` → ✨ Générer des sous-titres IA (Generate AI Subtitles)** sans aucune configuration ni connexion Internet. Connecter une API cloud dans **Réglages (Settings) → Sous-titres IA (AI Subtitles)** est entièrement facultatif (uniquement utile si vous préférez la transcription dans le cloud ou si vous souhaitez utiliser **✨ Analyse contextuelle IA (AI context analysis)** dans la carte de définition de mot).

### 5. Une vidéo dans ma Médiathèque indique « Le fichier doit être rouvert » (« File needs to be reopened »). Que s'est-il passé ?

Si vous avez déplacé, renommé ou supprimé un fichier dans le Finder — ou si macOS a actualisé les autorisations du dossier — cliquez sur **Ouvrir un fichier (Open File)** dans l'invite pour indiquer à nouveau le fichier à ATBPlayer. Votre historique de lecture et vos sous-titres restent préservés.

### 6. Supprimer une vidéo de la Médiathèque ou vider une playlist effacera-t-il mon fichier de mon Mac ?

Jamais. Retirer des éléments de la **Médiathèque (Media Library)** ou des **Playlists** supprime uniquement l'entrée dans la liste d'ATBPlayer — vos fichiers vidéo et audio d'origine dans le Finder restent intacts.

### 7. Puis-je conserver mes réglages, mes playlists et mes sauvegardes Flash lors du passage à un nouveau Mac ?

Oui ! Ouvrez **Réglages (Settings) → Données (Data)** et cliquez sur **Exporter une sauvegarde… (Export Backup…)** pour enregistrer un fichier `.atbbackup`. Sur votre nouveau Mac, ouvrez **Réglages (Settings) → Données (Data) → Importer une sauvegarde… (Import Backup…)** et sélectionnez ce fichier pour tout transférer en une seule étape.

---

## Besoin d'un coup de main ?

Vous êtes toujours bloqué ou souhaitez suggérer une fonctionnalité ? Nous serons ravis de vous lire :

- **E-mail** : [aitobox@outlook.com](mailto:aitobox@outlook.com)
- **Forum communautaire** : [Forum communautaire ATBPlayer (r/AIToBox)](https://www.reddit.com/r/AIToBox/)
- **Mac App Store** : [ATBPlayer sur le Mac App Store](https://apps.apple.com/app/id6840287334)
- **Politique de confidentialité** : [Consulter notre politique de confidentialité](privacy_policy.md)
