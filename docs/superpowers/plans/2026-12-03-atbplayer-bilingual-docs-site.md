# ATBPlayer Bilingual Documentation Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify the bilingual (English + Simplified Chinese) Zensical documentation site for ATBPlayer (`https://player.aitobox.com`), migrating and fixing `docs/guide/en/` first, rebuilding `docs/zh/` 1:1 from the finalized English docs, retiring `docs/guide/`, and adding automated GitHub Pages deployment.

**Architecture:** Use `atb-zensical-theme-starter` in multilingual mode with two mirrored Zensical configs (`zensical.en.toml` → `site/en`, `zensical.zh.toml` → `site/zh`), shared Apple glassmorphic `overrides/`, and an ATBPlayer-branded `en`/`zh` root redirector (`root_index.html` + `language-detector.js`). English docs migrate into `docs/en/` with Privacy Policy and MD032 fixes first; Simplified Chinese docs are translated 1:1 into `docs/zh/` with identical filenames so language switching preserves exact page paths.

**Tech Stack:** Zensical (`0.0.46`), Python 3.12 (`conda activate ATBCmderDoc`), `pymdown-extensions`, `markdown-gfm-admonition`, Jinja2 theme overrides, vanilla JS language detector, GitHub Actions Pages workflow, `pytest` + `beautifulsoup4` for site build verification.

**Spec:** [docs/superpowers/specs/2026-12-03-atbplayer-bilingual-docs-site-design.md](../specs/2026-12-03-atbplayer-bilingual-docs-site-design.md)

## Global Constraints

- All local Python/Zensical/pytest commands MUST run with `conda activate ATBCmderDoc`.
- Canonical domain: `https://player.aitobox.com` (from root `CNAME`: `player.aitobox.com`).
- Repository: `https://github.com/aitobox/ATBPlayerDoc` (`repo_name = "aitobox/ATBPlayerDoc"`).
- Header metadata: `app_store_url = "https://apps.apple.com/app/id6840287334"`, `contact_email = "aitobox@outlook.com"`, `forum_url = "https://github.com/aitobox/ATBPlayerDoc/discussions"`, no Product Hunt embed.
- Active languages are strictly `en` and `zh` (identical page slugs across `docs/en/` and `docs/zh/`).
- No ATBCmder leftovers (`ATBCmder`, `cmder.aitobox.com`, `cmder@aitobox.com`, `FTP, SFTP, WebDAV, or Samba`) anywhere in generated HTML, JS, or Markdown.
- No deprecated legacy Chinese guide features (`yt-dlp`, YouTube cookie login, Intel `x86_64`, HTTP/SOCKS5 proxy, React Native) in `docs/zh/`.
- All Markdown files under `docs/en/` and `docs/zh/` must pass `python3 scripts/format_markdown_lists.py --check` (MD032 blank lines before lists).
- Do NOT push Stage 1 alone to `main`; both EN and ZH complete and pass all checks before release.

## Review Focus

1. **Non-EN/ZH browser locale redirection:** Visitors with `zh-TW`/`zh-HK`/`zh-Hant` must redirect to `/zh/`, and visitors with `ja`/`fr`/`de`/`es` must fall back to `/en/` — never redirecting to an unbuilt `/ja/` or `/zh-hant/` 404. (Pinned in Task 1 `tests/test_language_routing.py`.)
2. **Broken internal links, missing images, or stale `README.md` links in compiled HTML:** Every relative `<a href>` and `<img src>` in `site/en/` and `site/zh/` must resolve to an existing file in `site/`, with zero leftover `README.md` or `user-guide.md` targets. (Pinned in Task 2 & Task 3 `tests/test_site_build.py`.)
3. **1:1 EN/ZH slug parity & footer internal link behavior:** Every page slug built under `site/en/` must exist identically under `site/zh/` so language switcher URLs never 404; footer relative links (`/en/privacy_policy/`, `/zh/privacy_policy/`) must omit `target="_blank"` while external links keep `target="_blank" rel="noopener"`. (Pinned in Task 1 & Task 3 tests.)
4. **MD032 list collapse in Python-Markdown:** Unspaced lists after prose lines silently render as plain inline text; automated lint (`./test.sh -l`) must pass with exit code 0 after EN migration and after ZH translation. (Pinned in Task 2, Task 3, Task 4.)
5. **GitHub Pages artifact completeness & single JS execution:** `./test.sh -b` and `.github/workflows/deploy.yml` must both populate `site/index.html`, `site/CNAME` (`player.aitobox.com`), `site/.nojekyll`, `site/en/index.html`, and `site/zh/index.html`, and `language-detector.js` must not be loaded twice per page. (Pinned in Task 1 & Task 4 tests.)

---

## File Map

| Path | Responsibility |
| :--- | :--- |
| `zensical.en.toml`, `zensical.zh.toml` | EN & ZH Zensical build configs, mirrored `nav`, Glacier theme, header/footer extras |
| `overrides/main.html`, `overrides/partials/{header,source,copyright}.html` | Apple glassmorphic header/footer overrides (`copyright.html` handles internal vs external link targets) |
| `root_index.html` | Root `/` redirector for `player.aitobox.com` restricted to `en` & `zh` |
| `docs/{en,zh}/javascripts/{language-detector,ascii-diagram,katex}.js` | Language detection/hydration (`en`/`zh` only), CJK ASCII box alignment, offline KaTeX |
| `docs/{en,zh}/stylesheets/extra.css`, `docs/{en,zh}/vendor/katex/` | Glacier & Ocean Tech styling and bundled offline KaTeX assets |
| `scripts/format_markdown_lists.py` | MD032 blank-line linter/fixer |
| `test.sh` | Local build/lint/preview script (builds all `zensical*.toml`, copies `root_index.html` & `CNAME`, creates `.nojekyll`) |
| `requirements.txt` | Clean cross-platform dependencies for local conda & GitHub Actions |
| `docs/en/*.md`, `docs/en/images/*.png` | Migrated English overview, 6 chapters, remediated `privacy_policy.md`, 10 screenshots |
| `docs/zh/*.md`, `docs/zh/images/*.png` | 1:1 rebuilt Simplified Chinese overview, 6 chapters, `privacy_policy.md`, 10 screenshots |
| `.github/workflows/deploy.yml` | GitHub Actions workflow building bilingual site and deploying to GitHub Pages |
| `tests/test_language_routing.py`, `tests/test_site_build.py` | Automated verification suite for JS/HTML routing, rendered HTML, links, images, parity, and Pages artifacts |

---

### Task 1: Theme Scaffold, Overrides & Language Routing Adaptation

**Files:**
- Create: `zensical.en.toml`, `zensical.zh.toml`, `root_index.html`, `test.sh`, `overrides/main.html`, `overrides/partials/header.html`, `overrides/partials/source.html`, `overrides/partials/copyright.html`, `scripts/format_markdown_lists.py`
- Create: `docs/en/stylesheets/extra.css`, `docs/en/javascripts/{ascii-diagram,katex,language-detector}.js`, `docs/en/vendor/katex/**`
- Create: `docs/zh/stylesheets/extra.css`, `docs/zh/javascripts/{ascii-diagram,katex,language-detector}.js`, `docs/zh/vendor/katex/**`
- Modify: `requirements.txt`
- Test: `tests/test_language_routing.py`

**Interfaces:**
- Produces:
  - `zensical.en.toml` (`docs_dir = "docs/en"`, `site_dir = "site/en"`, `nav` with 8 mirrored entries, `features` including `"navigation.footer"`).
  - `zensical.zh.toml` (`docs_dir = "docs/zh"`, `site_dir = "site/zh"`, `nav` with 8 mirrored entries in Chinese, `theme.language = "zh"`).
  - `docs/{en,zh}/javascripts/language-detector.js` exporting `{ STORAGE_KEY, SUPPORTED_LANGS, getQueryParam, matchBrowserLocale, detectBrowserLanguage, getCurrentPageLang, replaceLangInPath }` with `SUPPORTED_LANGS = { en: 'English', zh: '简体中文' }` and idempotency guard `window.__atbplayer_lang_detector_initialized`.
  - `root_index.html` redirecting `/` to `/en/` or `/zh/` with canonical `https://player.aitobox.com/en/`.
  - `test.sh` copying `root_index.html` → `site/index.html`, `CNAME` → `site/CNAME`, and creating `site/.nojekyll`.

- [ ] **Step 1: Run `atb-zensical-theme-starter` scaffolder in multilingual mode**

Run inside `ATBCmderDoc` conda env:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc
python3 /Users/brainzhang/.gemini/config/skills/atb-zensical-theme-starter/scripts/apply.py \
  --target . \
  --site-name "ATBPlayer" \
  --site-desc "Your calm, fast, local-first video player for Mac — with an offline AI language studio built right in." \
  --site-url "https://player.aitobox.com" \
  --repo-url "https://github.com/aitobox/ATBPlayerDoc" \
  --repo-name "aitobox/ATBPlayerDoc" \
  --multilingual \
  --app-store-url "https://apps.apple.com/app/id6840287334" \
  --contact-email "aitobox@outlook.com" \
  --forum-url "https://github.com/aitobox/ATBPlayerDoc/discussions" \
  --footer-link "Privacy Policy=/en/privacy_policy/"
```
Expected: Exits 0, creates `overrides/`, `scripts/`, `test.sh`, `root_index.html`, `zensical.en.toml`, `zensical.zh.toml`, and `docs/{en,zh}/{stylesheets,javascripts,vendor,index.md}`.

- [ ] **Step 2: Write failing tests in `tests/test_language_routing.py`**

Create `tests/test_language_routing.py` asserting:
1. `root_index.html` contains `ATBPlayer`, `https://player.aitobox.com/en/`, `['en', 'zh']`, links only to `/en/` and `/zh/`, and zero occurrences of `ATBCmder`, `cmder.aitobox.com`, `/ja/`, or `/zh-hant/`.
2. Both `docs/en/javascripts/language-detector.js` and `docs/zh/javascripts/language-detector.js` are byte-identical, contain `__atbplayer_lang_detector_initialized`, contain zero `ATBCmder` references, and (tested via `node -e` or JS logic assertions) verify:
   - `SUPPORTED_LANGS` has keys `['en', 'zh']` only.
   - `matchBrowserLocale('zh-TW') == 'zh'`, `matchBrowserLocale('zh-HK') == 'zh'`, `matchBrowserLocale('zh-CN') == 'zh'`, `matchBrowserLocale('en-US') == 'en'`, `matchBrowserLocale('ja-JP') is None`.
   - `detectBrowserLanguage({ languages: ['ja-JP', 'fr-FR'] }) == 'en'` and `detectBrowserLanguage({ languages: ['zh-Hant-TW'] }) == 'zh'`.
3. `overrides/partials/copyright.html` omits `target="_blank"` for relative `/` URLs and keeps `target="_blank" rel="noopener"` for external URLs.
4. `zensical.en.toml` and `zensical.zh.toml` both include `"navigation.footer"`, `copyright = "Copyright © 2026 ATBPlayer"`, exact mirrored 8-page `nav` slugs, localized `footer_links` (`/en/privacy_policy/` and `/zh/privacy_policy/`), and do NOT duplicate `javascripts/language-detector.js` in `extra_javascript` (since `overrides/main.html` injects it in `<head>`).
5. `test.sh` copies `CNAME` to `site/CNAME` and touches `site/.nojekyll`.

- [ ] **Step 3: Run `pytest tests/test_language_routing.py -v` to confirm it fails**

Run:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc && pytest tests/test_language_routing.py -v
```
Expected: FAIL on ATBCmder branding, 11-language list, duplicate script entry, `copyright.html`, `zensical.{en,zh}.toml` nav/footer, and `test.sh` CNAME/.nojekyll handling.

- [ ] **Step 4: Customize `zensical.en.toml`, `zensical.zh.toml`, `overrides/partials/copyright.html`, `root_index.html`, `docs/{en,zh}/javascripts/language-detector.js`, and `test.sh`**

Apply the exact spec values:
- `zensical.en.toml`: set `copyright = "Copyright © 2026 ATBPlayer"`, add `"navigation.footer"` to `features`, remove `"javascripts/language-detector.js"` from `extra_javascript`, set the 8-item English `nav`, and `footer_links = [{ text = "Privacy Policy", url = "/en/privacy_policy/" }]`.
- `zensical.zh.toml`: set `site_description = "专为 Mac 打造的安静、极速、本地优先视频播放器——内置离线 AI 语言学习工作站。"`, `copyright = "Copyright © 2026 ATBPlayer"`, add `"navigation.footer"` to `features`, remove `"javascripts/language-detector.js"` from `extra_javascript`, set the 8-item Chinese `nav`, and `footer_links = [{ text = "隐私政策", url = "/zh/privacy_policy/" }]`.
- `overrides/partials/copyright.html`: conditionally add `target="_blank" rel="noopener"` only when `not item.url.startswith('/')`.
- `root_index.html`: rebrand title/body to `ATBPlayer Documentation`, canonical URL to `https://player.aitobox.com/en/`, `SUPPORTED = ['en', 'zh']`, map all `zh*` locales (`zh-tw`, `zh-hk`, `zh-mo`, `zh-hant`, `zh-cn`, `zh-sg`, `zh-hans`, `zh`) to `'zh'` and fallback everything else to `'en'`, and keep only `/en/` and `/zh/` in `<body>` fallback links.
- `docs/en/javascripts/language-detector.js` & `docs/zh/javascripts/language-detector.js`: rebrand comment & guard (`__atbplayer_lang_detector_initialized`), restrict `SUPPORTED_LANGS` to `{ 'en': 'English', 'zh': '简体中文' }`, map all `zh*` locales to `'zh'` and non-`zh`/`en` to `null` (falling back to `'en'`), and narrow `getCurrentPageLang` regex to `(?:^|\/)(en|zh)(?:$|\/)`.
- `test.sh`: after copying `root_index.html`, also copy `CNAME` → `site/CNAME` (when `CNAME` exists) and `touch site/.nojekyll`.

- [ ] **Step 5: Run `pytest tests/test_language_routing.py -v` to verify it passes**

Run:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc && pytest tests/test_language_routing.py -v
```
Expected: All tests in `tests/test_language_routing.py` PASS.

- [ ] **Step 6: Commit Task 1**

```bash
git add requirements.txt zensical.en.toml zensical.zh.toml root_index.html test.sh overrides scripts docs/en/stylesheets docs/en/javascripts docs/en/vendor docs/zh/stylesheets docs/zh/javascripts docs/zh/vendor tests/test_language_routing.py
git commit -m "feat: scaffold ATBPlayer bilingual Zensical theme and language routing"
```

---

### Task 2: English Documentation Migration & Privacy Policy Remediation

**Files:**
- Create: `docs/en/index.md` (migrated from `docs/guide/en/README.md`)
- Create: `docs/en/01-getting-started.md`, `docs/en/02-playback-and-controls.md`, `docs/en/03-ai-subtitles-and-learning.md`, `docs/en/04-library-and-playlists.md`, `docs/en/05-settings-and-backup.md`, `docs/en/06-shortcuts-and-faq.md`
- Create: `docs/en/privacy_policy.md` (remediated from `docs/guide/en/privacy_policy.md`)
- Create: `docs/en/images/*.png` (all 10 screenshots copied from `docs/guide/en/images/`)
- Test: `tests/test_site_build.py` (EN build & content assertions)

**Interfaces:**
- Consumes: `zensical.en.toml`, `overrides/`, `scripts/format_markdown_lists.py` from Task 1.
- Produces: Finalized 8 English Markdown pages + 10 images in `docs/en/` (authoritative source for Task 3 Chinese rebuild) and verified `site/en/` output.

- [ ] **Step 1: Write failing EN verification tests in `tests/test_site_build.py`**

Create `tests/test_site_build.py` with an EN test group checking (against built `site/en/` and source `docs/en/`):
1. `docs/en/` contains all 8 expected Markdown files (`index.md`, `01`–`06`, `privacy_policy.md`), does NOT contain `README.md` or `user-guide.md`, and contains all 10 PNG screenshots in `docs/en/images/`.
2. `docs/en/privacy_policy.md` contains `aitobox@outlook.com`, mentions offline Whisper / Apple On-Device Translation / optional user-configured AI APIs, and contains ZERO occurrences of `cmder@aitobox.com`, `FTP`, `SFTP`, `WebDAV`, or `Samba`.
3. `python3 scripts/format_markdown_lists.py --check docs/en/*.md` exits 0.
4. `site/en/` built HTML exists for all 8 pages (`index.html` plus `<slug>/index.html`), every internal `<a href>` and `<img src>` resolves to an existing file in `site/`, zero `README.md` links exist, `language-detector.js` appears at most once in `<script src=...>`, header contains App Store (`id6840287334`), Contact (`mailto:aitobox@outlook.com`), Forum (`ATBPlayerDoc/discussions`), and language switcher (`/en/`, `/zh/`), and footer contains `<a href="/en/privacy_policy/">` without `target="_blank"`.

- [ ] **Step 2: Run `pytest tests/test_site_build.py -k "en" -v` to verify it fails**

Run:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc && pytest tests/test_site_build.py -k "en" -v
```
Expected: FAIL because `docs/en/` still has placeholder `index.md` and missing chapters/images.

- [ ] **Step 3: Migrate English docs & screenshots into `docs/en/` and remediate `privacy_policy.md`**

- Copy all 10 PNG files from `docs/guide/en/images/` to `docs/en/images/`.
- Migrate `docs/guide/en/README.md` → `docs/en/index.md` (preserve full overview, hero image, chapter table, system requirements, and support links).
- Migrate `01-getting-started.md` through `06-shortcuts-and-faq.md` into `docs/en/`:
  - Remove redundant top `[← Back to Guide Home](README.md)` lines and bottom `[← ...] · [Next: ...]` / `[Back to Guide Home ↑](README.md)` lines (now rendered natively by Zensical sidebar and `navigation.footer`).
  - Keep all content, screenshots, admonitions, tables, `<kbd>` tags, and cross-chapter links intact.
- Write remediated `docs/en/privacy_policy.md` per Section 4.4 of the spec (accurate ATBPlayer offline/optional-API Network Access section, `aitobox@outlook.com` contact email, zero ATBCmder leftovers).
- Run `python3 scripts/format_markdown_lists.py --fix docs/en/*.md` so all lists satisfy MD032.

- [ ] **Step 4: Build English site and run EN tests**

Run:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc
python3 scripts/format_markdown_lists.py --check docs/en/*.md
zensical build -f zensical.en.toml
pytest tests/test_site_build.py -k "en" -v
```
Expected: MD032 check passes, `zensical build -f zensical.en.toml` succeeds cleanly with no warnings/errors, and all EN tests in `tests/test_site_build.py` PASS.

- [ ] **Step 5: Commit Task 2**

```bash
git add docs/en tests/test_site_build.py
git commit -m "docs(en): migrate English guide and remediate privacy policy"
```

---

### Task 3: Simplified Chinese Documentation Rebuild (`docs/zh/`)

**Files:**
- Create: `docs/zh/index.md`, `docs/zh/01-getting-started.md`, `docs/zh/02-playback-and-controls.md`, `docs/zh/03-ai-subtitles-and-learning.md`, `docs/zh/04-library-and-playlists.md`, `docs/zh/05-settings-and-backup.md`, `docs/zh/06-shortcuts-and-faq.md`, `docs/zh/privacy_policy.md`
- Create: `docs/zh/images/*.png` (all 10 screenshots copied from `docs/en/images/`)
- Modify: `tests/test_site_build.py` (add ZH build, content, and EN/ZH 1:1 parity tests)

**Interfaces:**
- Consumes: Finalized 8 pages + 10 screenshots in `docs/en/` from Task 2, and `zensical.zh.toml` from Task 1.
- Produces: Complete 1:1 mirrored Simplified Chinese documentation in `docs/zh/` and verified `site/zh/` output.

- [ ] **Step 1: Add failing ZH & EN/ZH parity tests to `tests/test_site_build.py`**

Extend `tests/test_site_build.py` with tests checking:
1. Exact 1:1 filename parity between `docs/en/*.md` and `docs/zh/*.md`, and between `docs/en/images/*.png` and `docs/zh/images/*.png`.
2. `docs/zh/` contains zero legacy outdated terms (`yt-dlp`, `cookies.txt`, `x86_64`, `SOCKS5`, `React Native`, `ATBCmder`, `cmder@aitobox.com`, `Samba`).
3. `python3 scripts/format_markdown_lists.py --check docs/zh/*.md` exits 0.
4. `site/zh/` built HTML exists for every slug in `site/en/`, every internal `<a href>` and `<img src>` resolves to an existing file in `site/`, `<html lang="zh"` is rendered (confirming `zensical.zh.toml` `language = "zh"`), footer contains `<a href="/zh/privacy_policy/">` without `target="_blank"`, and language switcher links on every ZH page resolve to existing `/en/...` paths in `site/`.

- [ ] **Step 2: Run `pytest tests/test_site_build.py -k "zh or parity" -v` to confirm it fails**

Run:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc && pytest tests/test_site_build.py -k "zh or parity" -v
```
Expected: FAIL because `docs/zh/` only has starter placeholder `index.md`.

- [ ] **Step 3: Copy screenshots and translate all 8 finalized EN pages 1:1 into `docs/zh/`**

- Copy all 10 screenshots from `docs/en/images/` to `docs/zh/images/`.
- Translate `docs/en/index.md`, `01`–`06`, and `privacy_policy.md` faithfully into natural, idiomatic Simplified Chinese in `docs/zh/`:
  - Pair key UI labels with the English label in parentheses on first/key reference (e.g., **打开文件（Open File）**、**媒体库（Media Library）**、**字幕与翻译（Subtitles & Translation）**) to match the reused English screenshots.
  - Keep all macOS shortcut `<kbd>` tags, version specs (`macOS 15.0 (Sequoia)`, `Apple Silicon M1–M4`), `.atbbackup`, Whisper model names (`tiny` / `base` / `small`), App Store URL, Discussions URL, and `aitobox@outlook.com` accurate.
  - Write descriptive Chinese alt text for all 10 images.
- Run `python3 scripts/format_markdown_lists.py --fix docs/zh/*.md`.

- [ ] **Step 4: Build Chinese site and run ZH & parity tests**

Run:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc
python3 scripts/format_markdown_lists.py --check docs/zh/*.md
zensical build -f zensical.zh.toml
pytest tests/test_site_build.py -v
```
Expected: MD032 check passes, `zensical build -f zensical.zh.toml` succeeds cleanly, and all EN, ZH, and parity tests in `tests/test_site_build.py` PASS.

- [ ] **Step 5: Commit Task 3**

```bash
git add docs/zh tests/test_site_build.py
git commit -m "docs(zh): rebuild Simplified Chinese guide 1:1 from English docs"
```

---

### Task 4: Retire Legacy `docs/guide/`, Add GitHub Pages CI & Full Bilingual Verification

**Files:**
- Delete: `docs/guide/` (all legacy EN/ZH files and duplicate images)
- Create: `.github/workflows/deploy.yml`
- Modify: `tests/test_site_build.py` (add Pages artifact completeness, legacy directory removal, and CI workflow checks)

**Interfaces:**
- Consumes: `test.sh`, `CNAME`, `root_index.html`, `zensical.en.toml`, `zensical.zh.toml`, `docs/en/`, `docs/zh/` from Tasks 1–3.
- Produces: Production-ready repository with automated GitHub Pages deployment and full verification passing.

- [ ] **Step 1: Add failing deployment & cleanup tests to `tests/test_site_build.py`**

Extend `tests/test_site_build.py` to assert:
1. Legacy `docs/guide` directory no longer exists.
2. `.github/workflows/deploy.yml` exists, triggers on `push` to `main` and `workflow_dispatch`, uses `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`, installs `requirements.txt`, builds both `zensical.en.toml` and `zensical.zh.toml` (or runs `./test.sh -b`), and publishes `site/`.
3. After `./test.sh -b`, `site/index.html`, `site/CNAME` (containing `player.aitobox.com`), `site/.nojekyll`, `site/en/index.html`, and `site/zh/index.html` all exist.

- [ ] **Step 2: Run `pytest tests/test_site_build.py -k "deploy or legacy or artifact" -v` to verify it fails**

Run:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc && pytest tests/test_site_build.py -k "deploy or legacy or artifact" -v
```
Expected: FAIL because `docs/guide/` still exists and `.github/workflows/deploy.yml` does not exist yet.

- [ ] **Step 3: Remove legacy `docs/guide/` and create `.github/workflows/deploy.yml`**

- Remove `docs/guide/` (`git rm -r docs/guide`).
- Create `.github/workflows/deploy.yml` with:
  - `permissions: contents: read, pages: write, id-token: write`
  - `concurrency: group: "pages", cancel-in-progress: true`
  - `build` job on `ubuntu-latest`: `actions/checkout@v4`, `actions/setup-python@v5` (`python-version: "3.12"`), `pip install -r requirements.txt`, `./test.sh -l`, `./test.sh -b`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3` (`path: site`).
  - `deploy` job on `ubuntu-latest` (`needs: build`, `environment: github-pages`): `actions/deploy-pages@v4`.

- [ ] **Step 4: Run full lint, full clean build, and complete pytest suite**

Run:
```bash
eval "$(conda shell.zsh hook)" && conda activate ATBCmderDoc
rm -rf site
./test.sh -l
./test.sh -b
pytest -v
```
Expected:
- `./test.sh -l` prints `[PASS] All Markdown lists have proper blank line spacing.` and exits 0.
- `./test.sh -b` compiles both `zensical.en.toml` and `zensical.zh.toml`, copies `root_index.html` and `CNAME`, creates `.nojekyll`, and exits 0.
- `pytest -v` passes 100% of tests with 0 failures/errors.

- [ ] **Step 5: Commit Task 4**

```bash
git add -A
git commit -m "ci: add GitHub Pages workflow and remove legacy docs/guide"
```
