# 第 5 章：量身打造——設定、AI 模型與備份

*微調 ATBPlayer 的外觀、播放偏好與語音辨識引擎，並將整個媒體庫與字幕紀錄打包成單一可攜式備份檔。*

隨時按下 <kbd>⌘,</kbd>（或點擊左側邊欄底部的 **設定 / Settings**）即可開啟設定視窗。所有選項整齊劃分為四個清楚的分頁：

---

## 1. 一般（General）—— 外觀、語言與字幕樣式

- **應用程式外觀（App Theme · macOS）**：選擇 **💻 自動（系統 / Auto (System)）** 自動跟隨 macOS 外觀，或手動鎖定 **🌙 深色（Dark）**（夜晚觀影更舒適）或 **☀️ 淺色（Light）**。
- **介面語言（App Language）**：可在 **English (en-US)**、**简体中文 (zh-CN)** 或 **系統預設（System Default）** 之間切換。
- **字幕外觀（Subtitles Appearance）**：
    - 挑選最舒適的 **字幕字體大小（Subtitle Font Size）**（`14 pt` 以上），下方的 **字幕預覽（Subtitle Preview）** 區域會即時同步更新效果。
    - 保持勾選 **隨播放器尺寸縮放（Scale with Player Size）**，切換到全螢幕或外接大型顯示器時，字幕就會自動平滑放大。

---

## 2. 播放（Playback）—— 日常預設行為

一次設定好每次開啟新影片時的預設狀態：

- **預設音量（Default Volume）**：可從舒適的 `30%`、`50%`、`80%` 或 `100%` 開始播放。
- **預設速度（Default Speed）**：習慣用 `1.25×` 或 `1.5×` 看課程影片嗎？在這裡設定一次即可套用。
- **自動續播紀錄（Auto-Resume History）**：保持開啟後，ATBPlayer 會記住每次暫停的位置，並在下次開啟時主動提示續播。

---

## 3. AI 字幕（AI Subtitles）—— 離線模型與翻譯引擎

開啟 **設定（Settings）→ AI Subtitles**，決定語音辨識與字幕翻譯的運作方式：

![設定視窗中的「AI 字幕（AI Subtitles）」分頁，顯示本機離線 Whisper 模型列表](images/05-settings-ai-models.png)

### 語音辨識（Whisper）

- **本機離線（Local Offline · this Mac）** *（預設——100% 隱私保護）*：完全在你的 Mac 上執行，絕不上傳任何資料。
    - **輕快版（Fast & Light）· `tiny`（`Bundled` 已內建）**：已直接內建於 ATBPlayer 中！啟動快速、記憶體佔用低，不需設定即可立即使用。
    - **均衡版（Balanced）· `base`**：非常適合日常升級（約 141 MB 下載量），在多數影片中能提供更敏銳準確的辨識結果。
    - **高品質版（High Quality）· `small`**：應對重口音、快速對白或專業主題的最佳選擇（約 465 MB 下載量）。
    - 點擊任一模型旁的 **下載（Download）** 即可直接在 ATBPlayer 內安裝（系統會自動驗證檔案完整性），也能隨時點擊 **刪除（Delete）** 釋放儲存空間。
- **開啟無字幕影片時自動產生字幕（Auto-Generate Subtitles on Open）**：開啟此選項後，只要你打開尚未包含字幕的影片，ATBPlayer 就會自動開始語音轉錄。
- **雲端 API（Cloud API）** *（選用）*：偏好雲端處理速度？將 **辨識模式（Recognition Mode）** 切換為 **Cloud API**，輸入 HTTPS API 端點與 API 金鑰（金鑰會安全儲存在你的 **macOS 鑰匙圈 / Keychain** 中）。上傳音訊前，ATBPlayer 一定會先徵詢你的明確同意。

### 字幕自動翻譯（Subtitle Auto-Translation）

在 **AI Subtitles** 分頁稍微向下捲動，即可設定 **字幕自動翻譯（Subtitle Auto-Translation）**：

- **本機離線（Local Offline）**：在 Mac 本機使用 Apple 裝置端翻譯——字幕絕不會離開你的裝置。
- **線上 API（Online API）** *（選用）*：連接 **OpenAI**、**DeepSeek** 或任何相容 OpenAI 的 API 端點（API 金鑰同樣安全儲存在 **macOS 鑰匙圈** 中）。啟用後也會同時解鎖查詞卡片內的 **✨ AI 語境解析（AI context analysis）** 按鈕！
- **關閉（Off）**：如果你只需要單語字幕，可關閉自動翻譯。

---

## 4. 資料（Data）—— 安全備份與清理

切換到 **資料（Data）** 分頁，妥善保護或整理你的 ATBPlayer 資料：

- **匯出備份…（Export Backup…）**：將你的偏好設定、媒體庫觀看紀錄、播放清單、已關聯字幕與 Flash 存檔打包成單一可攜式 `.atbbackup` 檔案。換新 Mac 或重灌 macOS 前特別實用！
- **匯入備份…（Import Backup…）**：還原 `.atbbackup` 檔案，並在實際套用變更前清楚預覽即將新增或更新的所有項目。
- **儲存空間清理（Storage Cleanup）**：想要重新整理時，可使用 **清空媒體庫（Clear Media Library）**、**清空播放清單（Clear Playlists）**，或 **重設所有設定為預設值（Reset All Settings to Default）**。

> [!TIP]
> **安心使用**：清空媒體庫或播放清單只會清除 ATBPlayer 內記錄的列表——**絕不會更動或刪除儲存在你 Mac 上的原始影片與音訊檔案**。
