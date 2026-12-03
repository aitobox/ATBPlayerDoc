# Política de Privacidade

**Última atualização:** 3 de dezembro de 2026

O ATBPlayer foi desenvolvido tendo a sua privacidade como prioridade máxima. Acreditamos que seus arquivos de mídia, legendas, histórico de reprodução e hábitos de estudo pertencem exclusivamente a você e devem permanecer totalmente sob seu controle.

## Coleta de dados

**Nós não coletamos, armazenamos, compartilhamos nem transmitimos nenhuma informação pessoal ou dado de usuário.**

O ATBPlayer opera com arquitetura local-first no seu dispositivo macOS:

- Ele não envia dados de volta ("phone home") para nossos servidores.
- Ele não inclui rastreadores analíticos de terceiros, telemetria, anúncios nem relatórios automáticos de falhas.
- Ele não exige conta e não coleta, examina nem analisa os metadados dos seus arquivos ou seu histórico de visualização.
- A reprodução principal de mídia, as consultas ao dicionário integrado, a transcrição de voz com o modelo Whisper `tiny` incluso e a Tradução no Dispositivo da Apple (Apple On-Device Translation) funcionam totalmente offline no seu Mac.

## Acesso opcional à rede

O ATBPlayer só faz solicitações de rede quando você inicia explicitamente um recurso opcional:

- **Download de modelos de IA offline maiores**: Se você optar por baixar modelos Whisper offline opcionais (`base` ou `small`) em **Ajustes (Settings) → AI Subtitles**, o ATBPlayer baixa e verifica o arquivo do modelo localmente no seu Mac.
- **APIs de IA / tradução online configuradas pelo usuário**: Se você escolher conectar seu próprio endpoint HTTPS de terceiros para transcrição de voz ou tradução (como OpenAI, DeepSeek ou uma API compatível com OpenAI), suas chaves de API são armazenadas com segurança no seu **macOS Keychain**, as solicitações são enviadas diretamente do seu Mac para o endpoint configurado por você, e o ATBPlayer solicita seu consentimento explícito antes de enviar qualquer áudio. Nós nunca intermediamos, interceptamos, monitoramos nem temos acesso a essas conexões ou aos dados transmitidos por meio delas.

## Diretrizes da App Store

Esta política é fornecida para esclarecer nossas práticas de dados em conformidade com as diretrizes da Apple App Store. Como coletamos absolutamente zero dados dos nossos usuários, não há dados para compartilhar, vender ou excluir.

## Fale conosco

Se você tiver qualquer dúvida ou preocupação sobre esta Política de Privacidade ou sobre como seus dados são tratados, entre em contato conosco em [aitobox@outlook.com](mailto:aitobox@outlook.com) ou fale conosco em nosso [Fórum da Comunidade](https://www.reddit.com/r/AIToBox/).
