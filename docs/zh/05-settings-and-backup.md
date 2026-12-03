# 第 5 章：按你的习惯定制——设置、AI 模型与备份

*自由调整 ATBPlayer 的外观、播放偏好与 AI 语音引擎，并将你的整个媒体库与字幕记录打包成一个便携备份文件。*

随时按下 <kbd>⌘,</kbd>（或点击左侧边栏底部的 **设置 / Settings**）即可打开设置窗口。所有选项清晰划分在四个标签页中：

---

## 1. 通用（General）—— 外观、语言与字幕样式

- **应用外观（App Theme · macOS）**：选择 **💻 Auto (System)** 自动跟随 macOS 系统外观，或手动锁定 **🌙 Dark（深色模式，夜晚观影更舒适）** 或 **☀️ Light（浅色模式）**。
- **界面语言（App Language）**：可在 **English (en-US)**、**简体中文 (zh-CN)** 或 **System Default（跟随系统）** 之间自由切换。
- **字幕外观（Subtitles Appearance）**：
    - 选择最舒适的 **字幕字号（Subtitle Font Size）**（`14 pt` 及以上），下方的 **字幕预览（Subtitle Preview）** 框会实时呈现渲染效果。
    - 保持开启 **随播放器尺寸缩放（Scale with Player Size）**，当你切换到全屏或外接大屏显示器时，字幕会自动平滑等比放大。

---

## 2. 播放（Playback）—— 日常默认行为

统一设定每次打开新视频时的初始状态：

- **默认音量（Default Volume）**：可预设舒适的起始音量，如 `30%`、`50%`、`80%` 或 `100%`。
- **默认倍速（Default Speed）**：习惯以 `1.25×` 或 `1.5×` 看公开课？在这里一次设好即可。
- **历史断点自动续播（Auto-Resume History）**：保持开启后，ATBPlayer 会记住每次暂停的位置，并在下次打开时自动提示续播。

---

## 3. AI 字幕（AI Subtitles）—— 离线模型与翻译引擎

打开 **设置（Settings）→ AI Subtitles**，自由配置语音识别与字幕翻译的运行方式：

![设置窗口中的 AI Subtitles 标签页，展示本地离线 Whisper 模型管理界面](images/05-settings-ai-models.png)

### 语音识别（Speech Recognition · Whisper）

- **本地离线（Local Offline · this Mac）** *（默认选项 · 100% 隐私安全）*：完全在你的 Mac 上本地运行，零数据上传。
    - **轻快版 · `tiny`（`Bundled` 已内置）**：随 ATBPlayer 一同内置！启动迅速、内存占用低，零配置开箱即用。
    - **均衡版 · `base`**：适合日常使用的进阶选择（约 141 MB 下载体积），在绝大多数视频上提供更精准的识别效果。
    - **高质量版 · `small`**：应对较重口音、快速对白或专业领域内容的最佳选择（约 465 MB 下载体积）。
    - 点击任意模型旁的 **Download（下载）** 即可直接在 ATBPlayer 内安装（自动校验文件完整性），也可随时点击 **Delete（删除）** 释放磁盘空间。
- **打开无字幕视频时自动生成（Auto-Generate Subtitles on Open）**：开启后，每当你打开一部尚无字幕的视频，ATBPlayer 会自动开始离线语音转写。
- **云端 API（Cloud API）** *（可选）*：更偏好云端转写速度？将 **识别模式（Recognition Mode）** 切换为 **Cloud API**，填入 HTTPS 接口地址与 API Key（密钥安全保存在你的 **macOS 钥匙串 / Keychain** 中）。在上传任何音频前，ATBPlayer 都会先征求你的明确同意。

### 字幕自动翻译（Subtitle Auto-Translation）

在 **AI Subtitles** 页面稍微向下滚动，即可配置 **字幕自动翻译（Subtitle Auto-Translation）**：

- **本地离线（Local Offline）**：调用 Apple 设备端翻译直接在 Mac 本地完成，字幕绝不离开你的设备。
- **在线 API（Online API）** *（可选）*：支持接入 **OpenAI**、**DeepSeek** 或任意兼容 OpenAI 协议的接口（API Key 同样安全存于 **macOS 钥匙串**）。开启后还会同步解锁单词查询卡片中的 **✨ AI context analysis（AI 语境解析）** 按钮！
- **关闭（Off）**：如果你只需要单语字幕，可随时关闭自动翻译。

---

## 4. 数据（Data）—— 安全备份与清理

切换到 **数据（Data）** 标签页，轻松保护或整理你的 ATBPlayer 数据：

- **导出备份（Export Backup…）**：将你的全部偏好设置、媒体库历史、播放列表、关联字幕以及 Flash 存档打包保存为一个便携的 `.atbbackup` 文件。更换新 Mac 或重装 macOS 前非常实用！
- **导入备份（Import Backup…）**：恢复 `.atbbackup` 备份文件，并在真正写入更改前清晰预览将要新增或更新的全部内容。
- **存储清理（Storage Cleanup）**：想焕然一新时，可按需选择 **清空媒体库（Clear Media Library）**、**清空播放列表（Clear Playlists）**，或 **将所有设置恢复默认（Reset All Settings to Default）**。

> [!TIP]
> **放心清理**：清空媒体库或播放列表只会清除 ATBPlayer 内保存的索引清单——**绝不会触碰或删除保存在你 Mac 上的任何原始视频与音频文件**。
