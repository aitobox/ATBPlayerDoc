# 5장: 나에게 맞게 꾸미기 — 설정, AI 모델 및 백업

*ATBPlayer의 화면, 사운드, 음성 인식 방식을 취향에 맞게 세밀하게 조정하고, 전체 라이브러리와 자막 기록을 하나의 휴대용 파일로 안전하게 백업하세요.*

언제든 <kbd>⌘,</kbd>를 누르거나 왼쪽 사이드바 하단의 **설정(Settings)**을 클릭하세요. 모든 옵션은 네 개의 깔끔한 탭으로 정리되어 있습니다:

---

## 1. 일반(General) — 테마, 언어 및 자막 모양

- **앱 테마(App Theme · macOS)**: macOS 설정을 자동으로 따르는 **💻 자동(Auto (System))**을 선택하거나, 영화 감상에 어울리는 **🌙 다크(Dark)** 또는 **☀️ 라이트(Light)**로 고정할 수 있습니다.
- **앱 언어(App Language)**: 인터페이스 언어를 **English (en-US)**, **简体中文 (zh-CN)** 또는 **시스템 기본값(System Default)** 사이에서 전환할 수 있습니다.
- **자막 모양(Subtitles Appearance)**:
    - 편안한 **자막 글꼴 크기(Subtitle Font Size)**(`14 pt` 이상)를 고르면 바로 아래 **자막 미리보기(Subtitle Preview)** 상자에 실시간으로 반영됩니다.
    - **플레이어 크기에 맞춰 조절(Scale with Player Size)**을 켜 두면 전체 화면으로 전환하거나 대형 외부 모니터에 연결할 때 자막 크기도 함께 자연스럽게 커집니다.

---

## 2. 재생(Playback) — 일상 기본값 설정

새 동영상을 열 때마다 자동으로 적용될 기본 동작을 지정합니다:

- **기본 음량(Default Volume)**: `30%`, `50%`, `80%`, `100%` 중 편안한 시작 음량을 선택합니다.
- **기본 재생 속도(Default Speed)**: 강의를 주로 `1.25×`나 `1.5×` 배속으로 보신다면 여기에서 한 번만 설정해 두세요.
- **자동 이어보기 기록(Auto-Resume History)**: 이 옵션을 켜 두면 ATBPlayer가 일시 정지한 위치를 기억해 다음에 열 때 자동으로 이어보기를 제안합니다.

---

## 3. AI 자막(AI Subtitles) — 오프라인 모델 및 번역 엔진

**설정 → AI 자막(Settings → AI Subtitles)**을 열어 음성 인식과 번역이 작동하는 방식을 선택할 수 있습니다:

![로컬 오프라인 Whisper 모델을 표시하는 AI 자막 탭이 열린 설정 화면](images/05-settings-ai-models.png)

### 음성 인식 (Whisper)

- **로컬 오프라인(Local Offline · this Mac)** *(기본값 — 100% 개인정보 보호)*: 외부 업로드 없이 Mac에서 완전히 로컬로 실행됩니다.
    - **빠르고 가벼움(Fast & Light) · `tiny` (`Bundled`)**: ATBPlayer에 기본으로 포함되어 있습니다! 빠른 시작과 적은 메모리 사용량으로 별도 설정 없이 바로 사용할 수 있습니다.
    - **균형 잡힘(Balanced) · `base`**: 대부분의 동영상에서 한층 더 정확한 인식을 제공하는 일상용 추천 업그레이드(약 141 MB 다운로드)입니다.
    - **고품질(High Quality) · `small`**: 강한 억양, 빠른 대사, 전문 기술 주제에 가장 적합한 최고 품질 모델(약 465 MB 다운로드)입니다.
    - 원하는 모델에서 **다운로드(Download)**를 클릭하면 ATBPlayer 내부에 바로 설치되며(무결성 자동 검증), 공간이 필요할 때는 언제든 **삭제(Delete)**할 수 있습니다.
- **열 때 자동으로 자막 생성(Auto-Generate Subtitles on Open)**: 자막이 없는 동영상을 열 때마다 ATBPlayer가 자동으로 음성 받아쓰기를 시작하도록 하려면 이 옵션을 켜세요.
- **클라우드 API(Cloud API)** *(선택 사항)*: 클라우드 속도를 선호하시나요? **인식 모드(Recognition Mode)**를 **클라우드 API(Cloud API)**로 전환하고 HTTPS API 엔드포인트와 API 키를 입력하세요(API 키는 **macOS 키체인(Keychain)**에 안전하게 저장됩니다). ATBPlayer는 오디오를 업로드하기 전에 항상 사용자의 동의를 구합니다.

### 자막 자동 번역(Subtitle Auto-Translation)

**AI 자막(AI Subtitles)** 화면에서 아래로 조금 스크롤하면 **자막 자동 번역(Subtitle Auto-Translation)**을 구성할 수 있습니다:

- **로컬 오프라인(Local Offline)**: Mac에서 Apple의 기기 내 번역(On-Device Translation)을 바로 사용하므로 자막이 기기 밖으로 나가지 않습니다.
- **온라인 API(Online API)** *(선택 사항)*: **OpenAI**, **DeepSeek** 또는 OpenAI 호환 엔드포인트를 연결할 수 있습니다(API 키는 **macOS 키체인(Keychain)**에 저장됩니다). 이 옵션을 연결하면 단어 검색 카드 안의 **✨ AI 문맥 분석(AI context analysis)** 버튼도 함께 활성화됩니다!
- **끄기(Off)**: 단일 언어 자막만 보고 싶다면 자동 번역을 끌 수 있습니다.

---

## 4. 데이터(Data) — 안전한 백업 및 정리

**데이터(Data)** 탭으로 이동해 ATBPlayer 데이터를 보호하거나 깔끔하게 정리하세요:

- **백업 내보내기…(Export Backup…)**: 설정, 미디어 라이브러리 기록, 재생목록, 연결된 자막, Flash 저장 데이터를 하나의 휴대용 `.atbbackup` 파일로 저장합니다. 새 Mac으로 옮기거나 macOS를 재설치하기 전에 유용합니다!
- **백업 가져오기…(Import Backup…)**: `.atbbackup` 파일을 복원하며, 실제 변경을 적용하기 전에 추가되거나 업데이트될 모든 항목의 명확한 미리보기를 먼저 보여 줍니다.
- **저장 공간 정리(Storage Cleanup)**: 처음 상태로 깔끔하게 비우고 싶을 때 **미디어 라이브러리 비우기(Clear Media Library)**, **재생목록 비우기(Clear Playlists)**, **모든 설정을 기본값으로 재설정(Reset All Settings to Default)**을 사용할 수 있습니다.

> [!TIP]
> **안심하고 사용하세요**: 라이브러리나 재생목록을 비워도 ATBPlayer에 저장된 목록만 초기화될 뿐, **Mac에 보관된 실제 동영상 및 오디오 파일은 절대 건드리거나 삭제하지 않습니다**.
