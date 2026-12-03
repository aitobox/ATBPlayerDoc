# Capítulo 5: Hazlo tuyo — Ajustes, modelos de IA y copias de seguridad

*Personaliza cómo se ve, suena y transcribe ATBPlayer — y haz una copia de seguridad de toda tu biblioteca e historial de subtítulos en un único archivo portátil.*

Pulsa <kbd>⌘,</kbd> (o haz clic en **Ajustes (Settings)** en la parte inferior de la barra lateral izquierda) en cualquier momento. Todo está organizado en cuatro pestañas claras:

---

## 1. General — Tema, idioma y aspecto de los subtítulos

- **Tema de la app (App Theme (macOS))**: Elige **💻 Automático del sistema (Auto (System))** para seguir a macOS automáticamente, o fija **🌙 Oscuro (Dark)** (ideal para noches de cine) o **☀️ Claro (Light)**.
- **Idioma de la app (App Language)**: Cambia la interfaz entre **English (en-US)**, **简体中文 (zh-CN)** o **Predeterminado del sistema (System Default)**.
- **Aspecto de los subtítulos (Subtitles Appearance)**:
    - Elige un **Tamaño de fuente de subtítulos (Subtitle Font Size)** cómodo (`14 pt` o superior) y observa cómo el cuadro **Vista previa de subtítulos (Subtitle Preview)** se actualiza en directo justo debajo.
    - Mantén activado **Escalar con el tamaño del reproductor (Scale with Player Size)** para que los subtítulos crezcan suavemente de forma automática al pasar a pantalla completa o al conectar un monitor externo grande.

---

## 2. Reproducción (Playback) — Tus preferencias diarias

Define cómo se comportará cada vídeo nuevo en el momento en que se abra:

- **Volumen predeterminado (Default Volume)**: Empieza cómodamente al `30%`, `50%`, `80%` o `100%`.
- **Velocidad predeterminada (Default Speed)**: ¿Prefieres ver clases a `1.25×` o `1.5×` por defecto? Configúralo una vez aquí.
- **Reanudación automática del historial (Auto-Resume History)**: Mantenlo activado para que ATBPlayer recuerde dónde pausaste y te ofrezca reanudar automáticamente la próxima vez.

---

## 3. Subtítulos con IA (AI Subtitles) — Modelos sin conexión y motores de traducción

Abre **Ajustes → Subtítulos con IA (Settings → AI Subtitles)** para elegir cómo funcionan el reconocimiento de voz y la traducción:

![Pantalla de Ajustes abierta en la pestaña Subtítulos con IA mostrando los modelos locales sin conexión de Whisper](images/05-settings-ai-models.png)

### Reconocimiento de voz (Whisper)

- **Local sin conexión en este Mac (Local Offline (this Mac))** *(Predeterminado — 100 % privado)*: Se ejecuta por completo en tu Mac sin subir nada.
    - **Rápido y ligero (Fast & Light) · `tiny` (`Bundled`)**: ¡Ya incluido dentro de ATBPlayer! Inicio rápido, bajo consumo de memoria y listo al instante sin configuración.
    - **Equilibrado (Balanced) · `base`**: Una excelente mejora para el día a día (descarga de ~141 MB) con mayor precisión en la mayoría de los vídeos.
    - **Alta calidad (High Quality) · `small`**: La mejor opción (descarga de ~465 MB) para acentos marcados, diálogos rápidos o temas técnicos.
    - Haz clic en **Descargar (Download)** en cualquier modelo para instalarlo directamente dentro de ATBPlayer (con verificación automática de integridad), o en **Eliminar (Delete)** en cualquier momento para liberar espacio.
- **Generar subtítulos automáticamente al abrir (Auto-Generate Subtitles on Open)**: Activa esta opción si quieres que ATBPlayer empiece a transcribir automáticamente siempre que abras un vídeo que aún no tiene subtítulos.
- **API en la nube (Cloud API)** *(Opcional)*: ¿Prefieres la velocidad de la nube? Cambia **Modo de reconocimiento (Recognition Mode)** a **API en la nube (Cloud API)** e introduce un endpoint API HTTPS y tu clave de API (guardada de forma segura en tu **macOS Keychain**). ATBPlayer siempre te pedirá consentimiento antes de subir audio.

### Traducción automática de subtítulos (Subtitle Auto-Translation)

Desplázate ligeramente hacia abajo dentro de **Subtítulos con IA (AI Subtitles)** para configurar **Traducción automática de subtítulos (Subtitle Auto-Translation)**:

- **Local sin conexión (Local Offline)**: Utiliza la traducción en el dispositivo de Apple directamente en tu Mac; los subtítulos nunca salen de tu ordenador.
- **API en línea (Online API)** *(Opcional)*: Conecta **OpenAI**, **DeepSeek** o cualquier endpoint compatible con OpenAI (las claves de API se guardan en **macOS Keychain**). Esto también desbloquea el botón **✨ Análisis contextual con IA (AI context analysis)** dentro de la tarjeta de consulta de palabras.
- **Desactivado (Off)**: Desactiva la traducción automática si solo quieres subtítulos en un idioma.

---

## 4. Datos (Data) — Copias de seguridad y limpieza segura

Cambia a la pestaña **Datos (Data)** para proteger u ordenar los datos de ATBPlayer:

- **Exportar copia de seguridad… (Export Backup…)**: Guarda tus ajustes, historial de la biblioteca multimedia, listas de reproducción, subtítulos vinculados y partidas guardadas de Flash en un único archivo portátil `.atbbackup`. Ideal antes de cambiar de Mac o reinstalar macOS.
- **Importar copia de seguridad… (Import Backup…)**: Restaura un archivo `.atbbackup` y muestra una vista previa clara de todo lo que se añadirá o actualizará antes de aplicar cambios.
- **Limpieza de almacenamiento (Storage Cleanup)**: **Vaciar biblioteca multimedia (Clear Media Library)**, **Vaciar listas de reproducción (Clear Playlists)** o **Restablecer todos los ajustes por defecto (Reset All Settings to Default)** cuando quieras empezar de cero.

> [!TIP]
> **Total tranquilidad**: Vaciar tu biblioteca o tus listas solo borra los listados guardados por ATBPlayer: **nunca toca ni elimina los archivos reales de vídeo y audio almacenados en tu Mac**.
