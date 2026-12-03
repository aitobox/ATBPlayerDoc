# ATBPlayer Multilingual Product Landing Page Implementation Plan

**Goal:** Build and deploy an 11-language static product landing page for ATBPlayer (`https://player.aitobox.com/<lang>/`) inspired by `https://cmder.aitobox.com` using the `atb-write-landing-page` Astro 4 + Tailwind CSS + TypeScript architecture, migrate the existing 11-language Zensical User Guide to `/guide/<lang>/`, preserve `/<lang>/privacy_policy/` redirects, and unify local & GitHub Actions builds and verification tests.

**Architecture:** Isolate the Astro 4 + Tailwind CSS landing page inside `landing/` (Approach A). A dynamic route `landing/src/pages/[lang]/index.astro` renders all 11 locales (`en`, `zh`, `zh-tw`, `ja`, `ko`, `de`, `es`, `fr`, `it`, `pt`, `ru`) from strongly typed dictionaries (`landing/src/i18n/<lang>.ts`) and shared site/screenshot metadata (`landing/src/data/site.ts`), while `landing/src/pages/[lang]/privacy_policy/index.astro` preserves App Store privacy links. Screenshots are synced from `docs/en/images/` before build. `test.sh -b` and `.github/workflows/deploy.yml` assemble `landing/dist/` + all 11 Zensical `/guide/<lang>/` sites + `root_index.html` + `CNAME` + `.nojekyll` into `site/`.

**Tech Stack:** Astro 4 (`^4.16.18`), Tailwind CSS 3 (`^3.4.17`), TypeScript 5 (`^5.7.3`), `@astrojs/sitemap`, `@astrojs/check`, `tsx`, Node.js 22 (CI), Zensical + Python 3.12 (`conda activate ATBCmderDoc`), `pytest` + `beautifulsoup4` + `PyYAML`.

**Spec:** [docs/superpowers/specs/2026-12-03-atbplayer-landing-page-design.md](../specs/2026-12-03-atbplayer-landing-page-design.md)

---

## File Map

| Path | Responsibility |
| :--- | :--- |
| `.gitignore` | Ignore `landing/node_modules/`, `landing/dist/`, `landing/.astro/`, `landing/public/images/screenshots/` |
| `landing/package.json`, `landing/astro.config.mjs`, `landing/tailwind.config.mjs`, `landing/tsconfig.json` | Astro 4 + Tailwind + Sitemap + TypeScript strict configuration |
| `landing/scripts/sync-screenshots.mjs` | Sync the 10 canonical PNGs from `../docs/en/images/` to `landing/public/images/screenshots/` |
| `landing/public/favicon.svg`, `landing/public/robots.txt` | Brand favicon SVG and crawler/sitemap directives |
| `landing/src/env.d.ts`, `landing/src/styles/global.css` | Astro types, Tailwind directives, `color-scheme` CSS mapping, smooth scroll, native `<dialog>` scroll-containment & backdrop styling |
| `landing/src/data/site.ts` | Canonical URLs, App Store URL, `$6.99` / 90-day trial constants, locale metadata, screenshot registry, thematic tab definitions |
| `landing/src/i18n/{types,index,en,zh,zh-tw,ja,ko,de,es,fr,it,pt,ru}.ts` | Typed 11-language UI & marketing copy dictionaries aligned with existing `docs/<lang>/` terminology |
| `landing/src/layouts/Layout.astro` | HTML shell, synchronous anti-FOUC theme + `color-scheme` `<head>` script, canonical, 11 `hreflang` + `x-default`, OG/Twitter meta |
| `landing/src/components/{Header,ThemeToggle,LanguageSwitcher,MacWindow,Hero,WhoNeeds,ShowcaseSection,PricingAndSpecs,ConversionBanner,Footer,Lightbox,LandingPage}.astro` | Pure Astro components + zero-framework vanilla client interactions (`<dialog closedby="any">` Lightbox + Safari fallback, pill tabs + preloader, ScrollSpy, mobile drawer, 2-state theme toggle with system reversion) |
| `landing/src/pages/[lang]/index.astro`, `landing/src/pages/[lang]/privacy_policy/index.astro` | 11-locale static landing pages & legacy privacy policy redirects |
| `landing/tests/validate-data.mjs` | `tsx` test verifying 11-locale deep key parity, non-empty strings, screenshot existence, zero forbidden terms |
| `zensical.<lang>.toml` (11 files) | Update `site_url`, `site_dir` (`site/guide/<lang>`), `homepage` (`/<lang>/`), `alternate` (`/guide/<lang>/`), `footer_links` (`/guide/<lang>/privacy_policy/`) |
| `root_index.html` | Update redirect title/copy to `ATBPlayer` |
| `test.sh`, `.github/workflows/deploy.yml`, `README.md` | Unified Astro + Zensical clean build, CI Node 22 + Python 3.12 workflow, updated documentation |
| `tests/test_language_routing.py`, `tests/test_site_build.py` | Updated Zensical `/guide/<lang>/` assertions + full HTML/link/image/hreflang/redirect verification for all 11 landing pages |

---

## Tasks

### Task 1: Scaffold `landing/` Astro 4 + Tailwind Subproject & Asset Sync
- [ ] Update `.gitignore` for `landing/` generated artifacts (`node_modules`, `dist`, `.astro`, `public/images/screenshots`).
- [ ] Create `landing/package.json`, `landing/astro.config.mjs`, `landing/tailwind.config.mjs`, `landing/tsconfig.json`, `landing/src/env.d.ts`.
- [ ] Create `landing/public/favicon.svg`, `landing/public/robots.txt`, and `landing/scripts/sync-screenshots.mjs`.
- [ ] Run `npm --prefix landing install` to generate `landing/package-lock.json` and run `node landing/scripts/sync-screenshots.mjs` to verify all 10 PNGs sync cleanly.

### Task 2: Author Data Layer, 11-Language Dictionaries & Data Validation Test
- [ ] Create `landing/src/data/site.ts` with canonical URLs, App Store metadata, 11 locale descriptors (`code`, `htmlLang`, `hreflang`, `nativeName`), and the 10-screenshot showcase configuration.
- [ ] Create `landing/src/i18n/types.ts` and `landing/src/i18n/index.ts`.
- [ ] Author all 11 localized dictionaries (`en`, `zh`, `zh-tw`, `ja`, `ko`, `de`, `es`, `fr`, `it`, `pt`, `ru`), cross-checking product terminology against `docs/<lang>/index.md`.
- [ ] Create `landing/tests/validate-data.mjs` and run `npm --prefix landing run test:data` to confirm green parity & forbidden-term checks.

### Task 3: Build Astro Layout, Components, Styles & Dynamic Routes
- [ ] Create `landing/src/styles/global.css` with Tailwind directives, `color-scheme: light dark` override rules, smooth scrolling with `prefers-reduced-motion`, macOS window framing, and native `<dialog>` modal/backdrop scroll containment.
- [ ] Create `landing/src/layouts/Layout.astro` (anti-FOUC synchronous `<head>` script syncing `meta[name="color-scheme"]` and `html.dark` with sandbox-safe `try/catch` `localStorage`, canonical, 11 `hreflang` + `x-default`, OG/Twitter meta).
- [ ] Create components: `Header.astro`, `ThemeToggle.astro`, `LanguageSwitcher.astro`, `MacWindow.astro`, `Hero.astro` (`fetchpriority="high"` LCP image), `WhoNeeds.astro`, `ShowcaseSection.astro` (`loading="lazy"` images + pill tabs), `PricingAndSpecs.astro`, `ConversionBanner.astro`, `Footer.astro`, `Lightbox.astro` (`<dialog closedby="any">` + Safari fallback), `LandingPage.astro`.
- [ ] Create `landing/src/pages/[lang]/index.astro` and `landing/src/pages/[lang]/privacy_policy/index.astro`.
- [ ] Run `npm --prefix landing run check && npm --prefix landing run build` and verify `landing/dist/` outputs all 11 `/<lang>/index.html`, `/<lang>/privacy_policy/index.html`, `robots.txt`, `favicon.svg`, `sitemap-index.xml`, and `images/screenshots/*.png`.

### Task 4: Migrate 11 Zensical Configs & Root Redirector
- [ ] Update all 11 `zensical.<lang>.toml` files: `site_url = "https://player.aitobox.com/guide/<lang>/"`, `site_dir = "site/guide/<lang>"`, `homepage = "/<lang>/"`, `alternate` links to `/guide/<alt>/`, `footer_links` to `/guide/<lang>/privacy_policy/`.
- [ ] Update `root_index.html` title/body copy from `Redirecting to ATBPlayer Documentation...` to `Redirecting to ATBPlayer...`.

### Task 5: Update Build Script, GitHub Actions CI, Tests & README
- [ ] Update `test.sh` to clean `site/`, run `landing` validation/check/build, copy `landing/dist/` to `site/`, run all 11 Zensical builds into `site/guide/<lang>/`, and write `site/index.html`, `site/CNAME`, `site/.nojekyll`.
- [ ] Update `.github/workflows/deploy.yml` with Node 22 setup (`cache-dependency-path: landing/package-lock.json`), `npm --prefix landing ci`, `./test.sh -l`, `./test.sh -b`, and `pytest -v`.
- [ ] Update `tests/test_language_routing.py` and `tests/test_site_build.py` to test `/guide/<lang>/` docs, `/<lang>/` landing pages (all 11 locales, links, images, `hreflang`, anti-FOUC, zero forbidden strings), `/<lang>/privacy_policy/` redirects, and updated workflow.
- [ ] Update `README.md` with the new site architecture and local build steps.

### Task 6: Full End-to-End Verification & Commit
- [ ] Run `./test.sh -l` (MD032 lint), `./test.sh -b` (full Astro + 11-lang Zensical build), `npm --prefix landing run test:data`, `npm --prefix landing run check`, and `conda run -n ATBCmderDoc pytest -v` (activating `ATBCmderDoc`).
- [ ] Inspect built `site/` outputs and git status, then commit cleanly in logical commits.
