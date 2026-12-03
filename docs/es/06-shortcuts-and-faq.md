# Capítulo 6: Hoja de referencia rápida — Atajos y preguntas frecuentes

*Todo lo que necesitas de un vistazo, además de respuestas claras a las dudas más frecuentes del primer día.*

---

## Hoja de referencia de atajos de teclado

Puedes consultar esta guía dentro del propio ATBPlayer en cualquier momento haciendo clic en **Guía de atajos (Shortcuts Guide)** en la barra lateral izquierda:

![Ventana modal de Guía de atajos de teclado dentro de la app mostrando los atajos de reproducción y subtítulos](images/06-shortcuts-modal.png)

### Controles de reproducción

| Tecla | Acción |
| :--- | :--- |
| <kbd>Space</kbd> o <kbd>K</kbd> | Reproducir / Pausar |
| <kbd>←</kbd> / <kbd>→</kbd> | Retroceder / Avanzar **5 segundos** |
| <kbd>J</kbd> / <kbd>L</kbd> | Retroceder / Avanzar **10 segundos** |
| <kbd>0</kbd> – <kbd>9</kbd> | Saltar directamente al **0 % – 90 %** del vídeo |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Volumen **+10 % / −10 %** |
| <kbd>M</kbd> | Silenciar / Activar sonido |
| <kbd>F</kbd> | Activar / salir de Pantalla completa |
| <kbd>P</kbd> | Activar / salir de Imagen dentro de imagen (PiP) |
| <kbd>R</kbd> | Restablecer la velocidad de reproducción a `1.0×` |

### Subtítulos y estudio de idiomas

| Tecla | Acción |
| :--- | :--- |
| <kbd>S</kbd> | Alternar el modo de subtítulos (**Dual → Original → Traducido → Desactivado**) |
| <kbd>Z</kbd> o <kbd>[</kbd> | Frase de subtítulo anterior |
| <kbd>X</kbd> o <kbd>\</kbd> | Repetir la frase de subtítulo actual |
| <kbd>C</kbd> o <kbd>]</kbd> | Frase de subtítulo siguiente |
| <kbd>V</kbd> | Activar / desactivar el bucle de una sola frase (`AB`) |

### Ventana y navegación

| Tecla | Acción |
| :--- | :--- |
| <kbd>⌘O</kbd> | Abrir un archivo multimedia local |
| <kbd>⌘S</kbd> | Mostrar / ocultar la barra lateral izquierda |
| <kbd>⌘T</kbd> | Mostrar / ocultar la barra lateral derecha **Transcripción (Transcript)** |
| <kbd>⌘,</kbd> | Abrir **Ajustes (Settings)** |
| <kbd>⌘W</kbd> | Detener la reproducción y volver a la pantalla de bienvenida |
| <kbd>Esc</kbd> | Cerrar un cuadro de diálogo, salir de pantalla completa o detener |

---

## Preguntas frecuentes para principiantes

### 1. Arrastré un archivo `.mkv` (o `.avi` / `.flv` / `.wmv`) a la ventana y me pidió usar Abrir archivo. ¿Por qué?

macOS exige permiso explícito sobre el archivo cuando ATBPlayer convierte localmente estos formatos para reproducirlos con fluidez en MP4. Solo pulsa <kbd>⌘O</kbd> (o haz clic en **Abrir archivo (Open File)**) y selecciona el archivo: ATBPlayer lo preparará automáticamente e incluso cargará su primera pista de subtítulos de texto integrada.

### 2. Mis subtítulos aparecen un poco antes o después de la voz. ¿Cómo lo arreglo?

Haz clic en **`•••`** en la barra inferior de controles, ve a **Subtítulos e idioma (Subtitles & Language)** y pulsa **`-0.5s`**, **`-0.1s`**, **`+0.1s`** o **`+0.5s`** en **Ajuste de sincronización (Timing sync adjustment)** hasta que los subtítulos coincidan exactamente con el diálogo. Haz clic en **Restablecer (Reset)** en cualquier momento para volver a `0.0s`.

### 3. La traducción de subtítulos sin conexión me pidió descargar un paquete de idioma. ¿Es normal?

¡Sí! ATBPlayer utiliza la traducción integrada en el dispositivo de Apple para que tus subtítulos nunca salgan de tu Mac. La primera vez que traduces un par de idiomas nuevo (por ejemplo, Inglés → Español), macOS te solicita una única vez descargar su paquete de idioma gratuito sin conexión. Una vez completado, la traducción funciona totalmente sin conexión en adelante.

### 4. ¿Necesito conexión a internet o una cuenta de OpenAI para generar subtítulos con IA?

¡No! ATBPlayer incluye de serie el modelo sin conexión de Whisper **Rápido y ligero (`tiny`)**, así que puedes hacer clic en **`CC` → ✨ Generar subtítulos con IA (Generate AI Subtitles)** sin configuración ni internet. Conectar una API en la nube en **Ajustes → Subtítulos con IA (Settings → AI Subtitles)** es totalmente opcional (solo se necesita si prefieres transcripción en la nube o quieres usar **✨ Análisis contextual con IA (AI context analysis)** en la tarjeta de consulta de palabras).

### 5. Un vídeo en mi Biblioteca multimedia dice "File needs to be reopened" (Es necesario volver a abrir el archivo). ¿Qué pasó?

Si moviste, renombraste o borraste un archivo en Finder — o si macOS renovó los permisos de la carpeta — haz clic en **Abrir archivo (Open File)** en el aviso para volver a indicar a ATBPlayer dónde está el archivo. Tu historial de reproducción y tus subtítulos permanecen intactos.

### 6. ¿Eliminar un vídeo de la Biblioteca multimedia o vaciar una lista de reproducción borra el archivo de mi Mac?

Nunca. Quitar elementos de **Biblioteca multimedia (Media Library)** o de **Listas de reproducción (Playlists)** solo elimina la entrada de la lista dentro de ATBPlayer: tus archivos originales de vídeo y audio en Finder siguen intactos.

### 7. ¿Puedo conservar mis ajustes, listas de reproducción y partidas guardadas de Flash al cambiar a un Mac nuevo?

¡Sí! Abre **Ajustes → Datos (Settings → Data)** y haz clic en **Exportar copia de seguridad… (Export Backup…)** para guardar un archivo `.atbbackup`. En tu Mac nuevo, abre **Ajustes → Datos → Importar copia de seguridad… (Settings → Data → Import Backup…)** y selecciona ese archivo para traerlo todo en un solo paso.

---

## ¿Necesitas ayuda?

¿Sigues atascado o quieres proponer una función? Nos encantará escucharte:

- **Correo electrónico**: [aitobox@outlook.com](mailto:aitobox@outlook.com)
- **Foro de la comunidad**: [Foro de la comunidad de ATBPlayer (r/AIToBox)](https://www.reddit.com/r/AIToBox/)
- **Mac App Store**: [ATBPlayer en el Mac App Store](https://apps.apple.com/app/id6840287334)
- **Política de privacidad**: [Lee nuestra Política de privacidad](privacy_policy.md)
