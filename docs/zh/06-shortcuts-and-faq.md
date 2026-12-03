# 第 6 章：速查手册——快捷键与常见问题

*一页掌握全部常用快捷键，以及初次使用时最常见问题的快速解答。*

---

## 键盘快捷键速查表

在 ATBPlayer 内随时点击左侧边栏的 **快捷键指南（Shortcuts Guide）** 也可以立即调出这张速查表：

![应用内键盘快捷键（Keyboard Shortcuts）速查弹窗，展示播放与字幕学习快捷键](images/06-shortcuts-modal.png)

### 播放控制

| 按键 | 功能 |
| :--- | :--- |
| <kbd>Space</kbd> 或 <kbd>K</kbd> | 播放 / 暂停 |
| <kbd>←</kbd> / <kbd>→</kbd> | 快退 / 快进 **5 秒** |
| <kbd>J</kbd> / <kbd>L</kbd> | 快退 / 快进 **10 秒** |
| <kbd>0</kbd> – <kbd>9</kbd> | 快速跳转至视频 **0% – 90%** 进度位置 |
| <kbd>↑</kbd> / <kbd>↓</kbd> | 音量 **+10% / −10%** |
| <kbd>M</kbd> | 静音 / 取消静音 |
| <kbd>F</kbd> | 切换全屏模式 |
| <kbd>P</kbd> | 开启 / 关闭画中画（PiP） |
| <kbd>R</kbd> | 重置播放速度为 `1.0×` |

### 字幕与语言学习

| 按键 | 功能 |
| :--- | :--- |
| <kbd>S</kbd> | 循环切换字幕显示模式（**双语 → 原文 → 译文 → 关闭**） |
| <kbd>Z</kbd> 或 <kbd>[</kbd> | 跳转到上一句字幕 |
| <kbd>X</kbd> 或 <kbd>\</kbd> | 重播当前句字幕 |
| <kbd>C</kbd> 或 <kbd>]</kbd> | 跳转到下一句字幕 |
| <kbd>V</kbd> | 开启 / 关闭单句循环（`AB`） |

### 窗口与导航

| 按键 | 功能 |
| :--- | :--- |
| <kbd>⌘O</kbd> | 打开本地媒体文件 |
| <kbd>⌘S</kbd> | 显示 / 隐藏左侧边栏 |
| <kbd>⌘T</kbd> | 显示 / 隐藏右侧 **字幕脚本（Transcript）** 侧边栏 |
| <kbd>⌘,</kbd> | 打开 **设置（Settings）** |
| <kbd>⌘W</kbd> | 停止播放并返回欢迎界面 |
| <kbd>Esc</kbd> | 关闭弹窗、退出全屏或停止播放 |

---

## 新手常见问题（FAQ）

### 1. 我把 `.mkv`（或 `.avi` / `.flv` / `.wmv`）文件拖进窗口，却提示我使用“打开文件”，这是为什么？

当 ATBPlayer 在本地将这些格式转换为流畅的 MP4 播放时，macOS 需要用户通过系统文件选择器授予明确的文件访问权限。只需按 <kbd>⌘O</kbd>（或点击 **打开文件 / Open File**）选中该文件，ATBPlayer 就会自动完成转换准备，还会顺手加载第一条内嵌文本字幕轨。

### 2. 字幕比说话声音稍微早了一点或晚了一点，怎么对齐？

点击底部控制条上的 **`•••`**，进入 **字幕与语言（Subtitles & Language）**，在 **时序微调（Timing sync adjustment）** 中点按 **`-0.5s`**、**`-0.1s`**、**`+0.1s`** 或 **`+0.5s`**，直到字幕与对白完全同步。随时点击 **Reset（重置）** 即可回到 `0.0s`。

### 3. 开启离线字幕翻译时，系统提示下载语言包，这是正常的吗？

完全正常！ATBPlayer 使用 Apple 内置的设备端翻译能力，确保你的字幕不会离开 Mac。首次翻译某个新语种组合（例如 英文 → 简体中文）时，macOS 会提示下载一次免费的离线语言包。下载完成后，后续翻译即可全程离线运行。

### 4. 生成 AI 字幕需要联网或注册 OpenAI 账号吗？

不需要！ATBPlayer 已内置 **轻快版（Fast & Light · `tiny`）** 离线 Whisper 模型，点击 **`CC` → ✨ Generate AI Subtitles（生成 AI 字幕）** 即可零配置离线生成。在 **设置（Settings）→ AI Subtitles** 中接入云端 API 完全是可选项（仅当你希望使用云端转写，或在单词查询卡片中启用 **✨ AI context analysis** 时才需要）。

### 5. 媒体库里有条视频提示“需要重新打开文件（File needs to be reopened）”，是怎么回事？

如果你在访达中移动、重命名或删除了该文件，或 macOS 刷新了文件夹授权，点击提示中的 **打开文件（Open File）** 重新指向该文件即可。你的观看历史与字幕记录都会完好保留。

### 6. 从媒体库移除视频或清空播放列表，会把我 Mac 里的原文件删掉吗？

绝对不会。在 **媒体库（Media Library）** 或 **播放列表（Playlists）** 中移除条目仅会删除 ATBPlayer 内的记录，访达里的原始视频与音频文件始终原封不动。

### 7. 换新 Mac 时，如何保留我的设置、播放列表和 Flash 存档？

打开 **设置（Settings）→ Data（数据）**，点击 **Export Backup…（导出备份…）** 保存一个 `.atbbackup` 文件。在新 Mac 上打开 **Settings → Data → Import Backup…（导入备份…）** 并选择该文件，即可一步完整迁移。

---

## 需要更多帮助？

遇到未解决的问题或想提出功能建议？欢迎随时告诉我们：

- **电子邮件**：[aitobox@outlook.com](mailto:aitobox@outlook.com)
- **社区论坛**：[ATBPlayer 社区讨论区](https://github.com/aitobox/ATBPlayerDoc/discussions)
- **Mac App Store**：[在 Mac App Store 查看 ATBPlayer](https://apps.apple.com/app/id6840287334)
- **隐私政策**：[阅读完整隐私政策](privacy_policy.md)
