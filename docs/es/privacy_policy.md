# Política de privacidad

**Última actualización:** 3 de diciembre de 2026

ATBPlayer está diseñado teniendo tu privacidad como máxima prioridad. Creemos que tus archivos multimedia, subtítulos, historial de reproducción y hábitos de aprendizaje te pertenecen exclusivamente a ti y deben permanecer siempre bajo tu control total.

## Recopilación de datos

**No recopilamos, almacenamos, compartimos ni transmitimos ningún dato personal ni información del usuario.**

ATBPlayer funciona de manera local primero en tu dispositivo macOS:

- No se conecta en secreto ("phone home") a nuestros servidores.
- No incluye rastreadores de analítica de terceros, telemetría, anuncios ni informes automáticos de fallos.
- No requiere una cuenta, y no recopila, escanea ni analiza los metadatos de tus archivos ni tu historial de visualización.
- La reproducción multimedia principal, las consultas al diccionario integrado, la transcripción de voz con el modelo Whisper `tiny` incluido y la traducción en el dispositivo de Apple se ejecutan completamente sin conexión en tu Mac.

## Acceso opcional a la red

ATBPlayer solo realiza solicitudes de red cuando inicias explícitamente una función opcional:

- **Descarga de modelos de IA sin conexión más grandes**: Si eliges descargar modelos opcionales de Whisper sin conexión (`base` o `small`) en **Ajustes → Subtítulos con IA (Settings → AI Subtitles)**, ATBPlayer descarga y verifica el archivo del modelo localmente en tu Mac.
- **APIs de IA / traducción en línea configuradas por el usuario**: Si decides conectar tu propio endpoint HTTPS de terceros para transcripción de voz o traducción (como OpenAI, DeepSeek o una API compatible con OpenAI), tus claves de API se guardan de forma segura en tu **macOS Keychain**, las solicitudes se envían directamente desde tu Mac al endpoint que configures y ATBPlayer solicita tu consentimiento explícito antes de subir audio. Nunca actuamos como intermediarios, ni interceptamos, supervisamos ni tenemos acceso a estas conexiones ni a los datos transmitidos a través de ellas.

## Directrices del App Store

Esta política se ofrece para aclarar nuestras prácticas de datos de acuerdo con las directrices del Apple App Store. Dado que no recopilamos absolutamente ningún dato de nuestros usuarios, no existe ningún dato que compartir, vender o eliminar.

## Contacto

Si tienes alguna pregunta o inquietud sobre esta Política de privacidad o sobre cómo se gestionan tus datos, escríbenos a [aitobox@outlook.com](mailto:aitobox@outlook.com) o ponte en contacto con nosotros en nuestro [Foro de la comunidad](https://www.reddit.com/r/AIToBox/).
