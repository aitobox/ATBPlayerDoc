# Capítulo 5: Deixe do seu jeito — Ajustes, modelos de IA e backups

*Personalize como o ATBPlayer se parece, soa e transcreve — e faça backup de toda a sua biblioteca e histórico de legendas em um único arquivo portátil.*

Pressione <kbd>⌘,</kbd> (ou clique em **Ajustes (Settings)** na parte inferior da barra lateral esquerda) a qualquer momento. Tudo está organizado em quatro abas limpas:

---

## 1. Geral (General) — Tema, idioma e visual das legendas

- **Tema do App (App Theme (macOS))**: Escolha **💻 Automático (Auto (System))** para seguir o macOS automaticamente, ou fixe em **🌙 Escuro (Dark)** (ótimo para noites de cinema) ou **☀️ Claro (Light)**.
- **Idioma do App (App Language)**: Alterne a interface entre **English (en-US)**, **简体中文 (zh-CN)** ou **Padrão do Sistema (System Default)**.
- **Aparência das Legendas (Subtitles Appearance)**:
    - Escolha um **Tamanho da Fonte das Legendas (Subtitle Font Size)** confortável (`14 pt` ou maior) e veja a caixa **Pré-visualização de Legenda (Subtitle Preview)** atualizar ao vivo logo abaixo.
    - Mantenha **Escalar com o Tamanho do Player (Scale with Player Size)** ativado para que as legendas cresçam suavemente de forma automática quando você entrar em tela cheia ou conectar um monitor externo grande.

---

## 2. Reprodução (Playback) — Seus padrões do dia a dia

Defina como cada novo vídeo se comporta no momento em que é aberto:

- **Volume Padrão (Default Volume)**: Comece em um nível confortável como `30%`, `50%`, `80%` ou `100%`.
- **Velocidade Padrão (Default Speed)**: Prefere assistir a aulas em `1.25×` ou `1.5×` por padrão? Defina uma única vez aqui.
- **Retomada Automática do Histórico (Auto-Resume History)**: Mantenha ativado para que o ATBPlayer lembre onde você pausou e ofereça retomar automaticamente na próxima vez.

---

## 3. Legendas por IA (AI Subtitles) — Modelos offline e mecanismos de tradução

Abra **Ajustes (Settings) → AI Subtitles** para escolher como o reconhecimento de fala e a tradução funcionam:

![Tela de Ajustes aberta na aba AI Subtitles mostrando os modelos Whisper locais offline](images/05-settings-ai-models.png)

### Reconhecimento de fala (Whisper)

- **Local Offline (this Mac)** *(Padrão — 100% privado)*: Roda inteiramente no seu Mac, sem nenhum envio para a nuvem.
    - **Rápido e Leve (Fast & Light) · `tiny` (`Bundled`)**: Já vem incluído no ATBPlayer! Inicialização rápida, baixo uso de memória e pronto na hora, sem configuração.
    - **Equilibrado (Balanced) · `base`**: Um ótimo upgrade para o dia a dia (~141 MB de download) com precisão mais apurada na maioria dos vídeos.
    - **Alta Qualidade (High Quality) · `small`**: A melhor escolha (~465 MB de download) para sotaques, diálogos rápidos ou temas técnicos.
    - Clique em **Baixar (Download)** em qualquer modelo para instalá-lo diretamente no ATBPlayer (com verificação automática de integridade), ou em **Excluir (Delete)** a qualquer momento para liberar espaço.
- **Gerar Legendas Automaticamente ao Abrir (Auto-Generate Subtitles on Open)**: Ative esta opção se quiser que o ATBPlayer comece a transcrever automaticamente sempre que você abrir um vídeo que ainda não tem legendas.
- **API na Nuvem (Cloud API)** *(Opcional)*: Prefere a velocidade da nuvem? Altere o **Modo de Reconhecimento (Recognition Mode)** para **Cloud API**, informe um endpoint de API HTTPS e uma chave de API (armazenada com segurança no seu **macOS Keychain**). O ATBPlayer sempre pedirá seu consentimento antes de enviar qualquer áudio.

### Tradução automática de legendas

Role um pouco para baixo dentro de **AI Subtitles** para configurar a **Tradução Automática de Legendas (Subtitle Auto-Translation)**:

- **Local Offline**: Usa a tradução no dispositivo da Apple direto no seu Mac — as legendas nunca saem do seu aparelho.
- **API Online (Online API)** *(Opcional)*: Conecte **OpenAI**, **DeepSeek** ou qualquer endpoint compatível com OpenAI (as chaves de API são salvas no **macOS Keychain**). Isso também desbloqueia o botão **✨ Análise contextual com IA (AI context analysis)** dentro do cartão de consulta de palavras!
- **Desativada (Off)**: Desativa a tradução automática caso você queira apenas legendas em um idioma.

---

## 4. Dados (Data) — Backups seguros e limpeza

Acesse a aba **Dados (Data)** para proteger ou organizar os dados do ATBPlayer:

- **Exportar Backup… (Export Backup…)**: Salva seus ajustes, histórico da biblioteca de mídia, playlists, legendas vinculadas e arquivos salvos do Flash em um único arquivo portátil `.atbbackup`. Excelente antes de trocar de Mac ou reinstalar o macOS!
- **Importar Backup… (Import Backup…)**: Restaura um arquivo `.atbbackup` e exibe uma pré-visualização clara de tudo o que será adicionado ou atualizado antes de aplicar qualquer alteração.
- **Limpeza de Armazenamento (Storage Cleanup)**: Use **Limpar Biblioteca de Mídia (Clear Media Library)**, **Limpar Playlists (Clear Playlists)** ou **Redefinir Todos os Ajustes para o Padrão (Reset All Settings to Default)** quando quiser começar do zero.

> [!TIP]
> **Tranquilidade garantida**: Limpar sua biblioteca ou playlists remove apenas as listas salvas pelo ATBPlayer — **isso nunca toca nem exclui os arquivos reais de vídeo e áudio armazenados no seu Mac**.
