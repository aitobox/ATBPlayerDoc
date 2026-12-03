# 第 6 章：快速速查表——快捷鍵與新手常見問題

*常用操作一目了然——外加新手第一天最常問問題的親切解答。*

---

## 鍵盤快捷鍵速查表

你可以隨時在 ATBPlayer 左側邊欄點擊 **快捷鍵指南（Shortcuts Guide）** 叫出這份速查表：

![應用程式內建的鍵盤快捷鍵速查視窗，顯示播放與字幕控制快捷鍵](images/06-shortcuts-modal.png)

### 播放控制

| 按鍵 | 功能 |
| :--- | :--- |
| <kbd>Space</kbd> 或 <kbd>K</kbd> | 播放／暫停 |
| <kbd>←</kbd> / <kbd>→</kbd> | 倒轉／快轉 **5 秒** |
| <kbd>J</kbd> / <kbd>L</kbd> | 倒轉／快轉 **10 秒** |
| <kbd>0</kbd> – <kbd>9</kbd> | 直接跳轉至影片 **0% – 90%** 進度 |
| <kbd>↑</kbd> / <kbd>↓</kbd> | 音量 **+10% / −10%** |
| <kbd>M</kbd> | 靜音／取消靜音 |
| <kbd>F</kbd> | 切換全螢幕 |
| <kbd>P</kbd> | 切換子母畫面（PiP） |
| <kbd>R</kbd> | 將播放速度重設為 `1.0×` |

### 字幕與語言學習

| 按鍵 | 功能 |
| :--- | :--- |
| <kbd>S</kbd> | 循環切換字幕顯示模式（**雙語 → 原文 → 譯文 → 關閉**） |
| <kbd>Z</kbd> 或 <kbd>[</kbd> | 上一句字幕 |
| <kbd>X</kbd> 或 <kbd>\</kbd> | 重播目前這句字幕 |
| <kbd>C</kbd> 或 <kbd>]</kbd> | 下一句字幕 |
| <kbd>V</kbd> | 切換單句循環（`AB`） |

### 視窗與導覽

| 按鍵 | 功能 |
| :--- | :--- |
| <kbd>⌘O</kbd> | 開啟本機媒體檔案 |
| <kbd>⌘S</kbd> | 顯示／隱藏左側邊欄 |
| <kbd>⌘T</kbd> | 顯示／隱藏右側 **逐字稿（Transcript）** 側邊欄 |
| <kbd>⌘,</kbd> | 開啟 **設定（Settings）** |
| <kbd>⌘W</kbd> | 停止播放並返回歡迎畫面 |
| <kbd>Esc</kbd> | 關閉對話框、離開全螢幕或停止播放 |

---

## 新手常見問題

### 1. 我把 `.mkv`（或 `.avi` / `.flv` / `.wmv`）檔案拖放進視窗，卻提示我要改用「開啟檔案」，為什麼？

當 ATBPlayer 需要在本機將這些格式轉換成順暢播放的 MP4 時，macOS 要求必須取得明確的檔案存取權限。只要按下 <kbd>⌘O</kbd>（或點擊 **開啟檔案 / Open File**）選取該檔案即可——ATBPlayer 會自動完成轉檔準備，甚至連同第一條內嵌文字字幕軌一起幫你載入。

### 2. 字幕出現的時間比說話聲音稍微早一點或晚一點，要怎麼調整？

點擊底部控制列上的 **`•••`**，前往 **Subtitles & Language（字幕與語言）**，在 **時間軸同步微調（Timing sync adjustment）** 下點按 **`-0.5s`**、**`-0.1s`**、**`+0.1s`** 或 **`+0.5s`**，直到字幕與對白完全同步。隨時點擊 **重設（Reset）** 就能回到 `0.0s`。

### 3. 離線字幕翻譯要求我下載語言套件，這是正常的嗎？

是的！ATBPlayer 使用 Apple 內建的裝置端翻譯，確保字幕內容絕不離開你的 Mac。第一次翻譯新的語言組合（例如英文 → 中文）時，macOS 會提示下載一次免費的離線語言套件。下載完成後，之後就能完全離線進行翻譯。

### 4. 產生 AI 字幕需要網路連線或 OpenAI 帳號嗎？

不需要！ATBPlayer 已直接內建 **輕快版（Fast & Light · `tiny`）** 離線 Whisper 模型，不需任何設定也不用連網，只要點擊 **`CC` → ✨ 產生 AI 字幕（Generate AI Subtitles）** 即可使用。在 **設定（Settings）→ AI Subtitles** 中連接雲端 API 完全屬於選用功能（僅在你想使用雲端轉錄，或想在查詞卡片中啟用 **✨ AI 語境解析（AI context analysis）** 時才需要）。

### 5. 媒體庫裡有部影片顯示「需要重新開啟檔案（File needs to be reopened）」，發生了什麼事？

如果你在 Finder 中移動、重新命名或刪除了該檔案，或是 macOS 重新整理了資料夾權限，只要點擊提示中的 **開啟檔案（Open File）** 重新指定檔案位置即可。你的觀看紀錄與字幕都會安全保留。

### 6. 從媒體庫移除影片或清空播放清單，會把我 Mac 上的檔案刪掉嗎？

絕對不會。從 **媒體庫（Media Library）** 或 **播放清單（Playlists）** 中移除項目，只會移除 ATBPlayer 內的列表紀錄——你在 Finder 中的原始影片與音訊檔案完全不會受到影響。

### 7. 換新 Mac 時，可以保留我的設定、播放清單和 Flash 存檔嗎？

可以！開啟 **設定（Settings）→ 資料（Data）**，點擊 **匯出備份…（Export Backup…）** 儲存成一個 `.atbbackup` 檔案。在新 Mac 上開啟 **設定（Settings）→ 資料（Data）→ 匯入備份…（Import Backup…）** 並選取該檔案，就能一次完整還原所有資料。

---

## 需要協助嗎？

還是遇到問題，或想建議新功能？歡迎隨時與我們聯絡：

- **電子郵件**：[aitobox@outlook.com](mailto:aitobox@outlook.com)
- **社群論壇**：[ATBPlayer 社群論壇（r/AIToBox）](https://www.reddit.com/r/AIToBox/)
- **Mac App Store**：[Mac App Store 上的 ATBPlayer](https://apps.apple.com/app/id6840287334)
- **隱私權政策**：[閱讀我們的隱私權政策](privacy_policy.md)
