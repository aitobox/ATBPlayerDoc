# Capítulo 6: Guia rápido — Atalhos e perguntas frequentes

*Tudo o que você precisa em um relance — além de respostas diretas para as dúvidas mais comuns do primeiro dia.*

---

## Guia rápido de atalhos de teclado

Você pode abrir esta referência dentro do próprio ATBPlayer a qualquer momento clicando em **Guia de Atalhos (Shortcuts Guide)** na barra lateral esquerda:

![Modal de atalhos de teclado dentro do aplicativo exibindo atalhos de reprodução e legendas](images/06-shortcuts-modal.png)

### Controles de reprodução

| Tecla | Ação |
| :--- | :--- |
| <kbd>Space</kbd> ou <kbd>K</kbd> | Reproduzir / Pausar |
| <kbd>←</kbd> / <kbd>→</kbd> | Voltar / Avançar **5 segundos** |
| <kbd>J</kbd> / <kbd>L</kbd> | Voltar / Avançar **10 segundos** |
| <kbd>0</kbd> – <kbd>9</kbd> | Ir direto para **0% – 90%** do vídeo |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Volume **+10% / −10%** |
| <kbd>M</kbd> | Silenciar / Ativar som |
| <kbd>F</kbd> | Alternar Tela cheia |
| <kbd>P</kbd> | Alternar Picture-in-Picture (PiP) |
| <kbd>R</kbd> | Redefinir velocidade de reprodução para `1.0×` |

### Legendas e estudo de idiomas

| Tecla | Ação |
| :--- | :--- |
| <kbd>S</kbd> | Alternar modo de exibição das legendas (**Dual → Original → Translated → Off**) |
| <kbd>Z</kbd> ou <kbd>[</kbd> | Frase anterior da legenda |
| <kbd>X</kbd> ou <kbd>\</kbd> | Repetir frase atual da legenda |
| <kbd>C</kbd> ou <kbd>]</kbd> | Próxima frase da legenda |
| <kbd>V</kbd> | Alternar repetição de frase única (`AB`) |

### Janela e navegação

| Tecla | Ação |
| :--- | :--- |
| <kbd>⌘O</kbd> | Abrir um arquivo de mídia local |
| <kbd>⌘S</kbd> | Mostrar / ocultar a barra lateral esquerda |
| <kbd>⌘T</kbd> | Mostrar / ocultar a barra lateral direita de **Transcrição (Transcript)** |
| <kbd>⌘,</kbd> | Abrir **Ajustes (Settings)** |
| <kbd>⌘W</kbd> | Parar a reprodução e voltar à tela de boas-vindas |
| <kbd>Esc</kbd> | Fechar uma janela de diálogo, sair da tela cheia ou parar |

---

## Perguntas frequentes para iniciantes

### 1. Arrastei um arquivo `.mkv` (ou `.avi` / `.flv` / `.wmv`) para a janela e o app pediu para usar Abrir Arquivo (Open File). Por quê?

O macOS exige permissão explícita de acesso ao arquivo quando o ATBPlayer converte esses formatos localmente para uma reprodução fluida em MP4. Basta pressionar <kbd>⌘O</kbd> (ou clicar em **Abrir Arquivo (Open File)**) e selecionar o arquivo — o ATBPlayer o preparará automaticamente e ainda carregará a primeira faixa de legenda de texto embutida para você.

### 2. Minhas legendas aparecem um pouco adiantadas ou atrasadas em relação à voz. Como corrigir?

Clique em **`•••`** na barra de controles inferior, vá em **Subtitles & Language** e toque em **`-0.5s`**, **`-0.1s`**, **`+0.1s`** ou **`+0.5s`** em **Ajuste de sincronização (Timing sync adjustment)** até que as legendas coincidam perfeitamente com o diálogo. Clique em **Reset** a qualquer momento para voltar a `0.0s`.

### 3. A tradução offline de legendas pediu para baixar um pacote de idioma. Isso é normal?

Sim! O ATBPlayer usa a tradução integrada no dispositivo da Apple para que suas legendas nunca saiam do seu Mac. Na primeira vez que você traduz um novo par de idiomas (como Inglês → Chinês Simplificado), o macOS solicita uma única vez o download do pacote de idioma offline gratuito. Depois de concluído, a tradução passa a funcionar 100% offline.

### 4. Preciso de conexão com a internet ou de uma conta OpenAI para gerar legendas com IA?

Não! O ATBPlayer já vem com o modelo offline Whisper **Rápido e Leve (`tiny`)** integrado, então você pode clicar em **`CC` → ✨ Generate AI Subtitles** sem nenhuma configuração e sem internet. Conectar uma API na nuvem em **Ajustes (Settings) → AI Subtitles** é totalmente opcional (necessário apenas se você preferir transcrição na nuvem ou quiser usar **✨ Análise contextual com IA (AI context analysis)** dentro do cartão de consulta de palavras).

### 5. Um vídeo na minha Biblioteca de Mídia exibe "File needs to be reopened" (o arquivo precisa ser reaberto). O que aconteceu?

Se você moveu, renomeou ou excluiu um arquivo no Finder — ou se o macOS renovou as permissões de pasta — clique em **Abrir Arquivo (Open File)** no aviso para indicar novamente o arquivo ao ATBPlayer. Seu histórico de reprodução e suas legendas permanecem salvos.

### 6. Remover um vídeo da Biblioteca de Mídia ou limpar uma playlist apaga o arquivo do meu Mac?

Nunca. Remover itens de **Biblioteca de Mídia (Media Library)** ou **Playlists** remove apenas a entrada da lista no ATBPlayer — seus arquivos originais de vídeo e áudio no Finder permanecem intactos.

### 7. Posso manter meus ajustes, playlists e dados salvos do Flash ao trocar para um novo Mac?

Sim! Abra **Ajustes (Settings) → Data** e clique em **Exportar Backup… (Export Backup…)** para salvar um arquivo `.atbbackup`. No seu novo Mac, abra **Ajustes (Settings) → Data → Import Backup…** e selecione esse arquivo para trazer tudo em um único passo.

---

## Precisa de ajuda?

Ainda com dúvidas ou quer sugerir um recurso? Adoraríamos ouvir você:

- **E-mail**: [aitobox@outlook.com](mailto:aitobox@outlook.com)
- **Fórum da Comunidade**: [Fórum da Comunidade ATBPlayer (r/AIToBox)](https://www.reddit.com/r/AIToBox/)
- **Mac App Store**: [ATBPlayer na Mac App Store](https://apps.apple.com/app/id6840287334)
- **Política de Privacidade**: [Leia nossa Política de Privacidade](privacy_policy.md)
