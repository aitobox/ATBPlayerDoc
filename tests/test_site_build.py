import subprocess
import sys
from pathlib import Path
from urllib.parse import urlparse

import yaml
from bs4 import BeautifulSoup

REPO_ROOT = Path(__file__).resolve().parent.parent
SITE_DIR = REPO_ROOT / "site"

ALL_LANGS = ["en", "zh", "zh-tw", "ja", "ko", "de", "es", "fr", "it", "pt", "ru"]

EXPECTED_MD_FILES = [
    "index.md",
    "01-getting-started.md",
    "02-playback-and-controls.md",
    "03-ai-subtitles-and-learning.md",
    "04-library-and-playlists.md",
    "05-settings-and-backup.md",
    "06-shortcuts-and-faq.md",
    "privacy_policy.md",
]

EXPECTED_IMAGES = [
    "01-welcome-dropzone.png",
    "02-audio-eq-inspector.png",
    "02-player-controls-annotated.png",
    "03-subtitle-ai-menu.png",
    "03-word-lookup-and-transcript.png",
    "04-media-library.png",
    "04-playlists.png",
    "05-settings-ai-models.png",
    "06-shortcuts-modal.png",
    "hero-cinema-player.png",
]


def _page_html_paths(lang: str) -> list[Path]:
    base = SITE_DIR / lang
    paths = [base / "index.html"]
    for md in EXPECTED_MD_FILES:
        if md == "index.md":
            continue
        slug = md.removesuffix(".md")
        paths.append(base / slug / "index.html")
    return paths


def _resolve_site_target(html_file: Path, raw_ref: str) -> Path | None:
    if not raw_ref or raw_ref.startswith(("#", "mailto:", "javascript:", "data:")):
        return None
    parsed = urlparse(raw_ref)
    if parsed.scheme in ("http", "https"):
        return None
    path_part = parsed.path
    if not path_part:
        return None

    if path_part.startswith("/"):
        candidate = (SITE_DIR / path_part.lstrip("/")).resolve()
    else:
        candidate = (html_file.parent / path_part).resolve()

    if candidate.is_dir():
        return candidate / "index.html"
    return candidate


def _assert_lang_site_html(lang: str):
    html_files = _page_html_paths(lang)
    footer_privacy_href = f"/{lang}/privacy_policy/"
    expected_html_lang_prefix = "zh" if lang.startswith("zh") else lang

    for html_file in html_files:
        assert html_file.is_file(), f"Missing built HTML page: {html_file}"
        content = html_file.read_text(encoding="utf-8")
        soup = BeautifulSoup(content, "lxml")

        html_tag = soup.find("html")
        assert html_tag is not None
        assert html_tag.get("lang", "").lower().startswith(expected_html_lang_prefix), (
            f"{html_file} lang={html_tag.get('lang')}"
        )

        # Language detector loaded exactly once
        detector_scripts = [
            s.get("src", "")
            for s in soup.find_all("script", src=True)
            if "language-detector.js" in s.get("src", "")
        ]
        assert len(detector_scripts) == 1, f"{html_file} detector scripts: {detector_scripts}"

        # No ATBCmder or GitHub repo leftovers anywhere in built HTML
        for forbidden in ["ATBCmder", "cmder.aitobox.com", "cmder@aitobox.com", "github.com/aitobox/ATBPlayerDoc"]:
            assert forbidden not in content, f"Forbidden '{forbidden}' in {html_file}"

        # Header links
        header = soup.find("header")
        assert header is not None
        header_hrefs = [a.get("href", "") for a in header.find_all("a", href=True)]
        assert "https://apps.apple.com/app/id6840287334" in header_hrefs
        assert "mailto:aitobox@outlook.com" in header_hrefs
        assert "https://www.reddit.com/r/AIToBox/" in header_hrefs
        for alt_lang in ALL_LANGS:
            assert any(h.startswith(f"/{alt_lang}/") for h in header_hrefs), (
                f"{html_file} missing switcher link for /{alt_lang}/"
            )

        # Footer relative privacy link without target="_blank"
        footer_links = soup.select(".atb-footer-custom-links a")
        matching = [a for a in footer_links if a.get("href") == footer_privacy_href]
        assert len(matching) == 1, f"{html_file} footer links: {footer_links}"
        assert matching[0].get("target") is None

        # Check every internal <a href> and <img src>
        for tag, attr in [(a, "href") for a in soup.find_all("a", href=True)] + [
            (img, "src") for img in soup.find_all("img", src=True)
        ]:
            ref = tag.get(attr, "")
            assert "README.md" not in ref, f"Stale README.md link in {html_file}: {ref}"
            assert "user-guide.md" not in ref, f"Stale user-guide.md link in {html_file}: {ref}"
            target = _resolve_site_target(html_file, ref)
            if target is not None:
                assert target.is_file(), f"Broken {attr}='{ref}' in {html_file} -> {target}"


def test_all_11_languages_source_files_and_images_parity():
    for lang in ALL_LANGS:
        lang_dir = REPO_ROOT / "docs" / lang
        md_files = sorted(p.name for p in lang_dir.glob("*.md"))
        assert md_files == sorted(EXPECTED_MD_FILES), f"MD mismatch in docs/{lang}: {md_files}"
        img_files = sorted(p.name for p in (lang_dir / "images").glob("*.png"))
        assert img_files == sorted(EXPECTED_IMAGES), f"Image mismatch in docs/{lang}/images"


def test_all_11_languages_no_legacy_or_atbcmder_content():
    forbidden_terms = [
        "yt-dlp",
        "cookies.txt",
        "x86_64",
        "SOCKS5",
        "React Native",
        "ATBCmder",
        "cmder@aitobox.com",
        "Samba",
        "FTP",
        "WebDAV",
        "github.com/aitobox/ATBPlayerDoc",
    ]
    for lang in ALL_LANGS:
        lang_dir = REPO_ROOT / "docs" / lang
        for md_name in EXPECTED_MD_FILES:
            md_path = lang_dir / md_name
            assert md_path.is_file(), f"Missing doc: {md_path}"
            text = md_path.read_text(encoding="utf-8")
            for term in forbidden_terms:
                assert term not in text, f"Forbidden term '{term}' in {md_path}"


def test_en_privacy_policy_remediated():
    text = (REPO_ROOT / "docs/en/privacy_policy.md").read_text(encoding="utf-8")
    assert "aitobox@outlook.com" in text
    assert "Whisper" in text
    assert "On-Device Translation" in text or "on-device translation" in text.lower()
    assert "Keychain" in text


def test_all_11_languages_markdown_lists_md032():
    proc = subprocess.run(
        [sys.executable, str(REPO_ROOT / "scripts/format_markdown_lists.py"), "--check"],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
    )
    assert proc.returncode == 0, proc.stdout + proc.stderr


def test_all_11_built_sites_html_links_images_and_switcher_parity():
    for lang in ALL_LANGS:
        _assert_lang_site_html(lang)


def test_nested_lists_render_with_proper_hierarchy_all_langs():
    for lang in ALL_LANGS:
        ch3 = BeautifulSoup(
            (SITE_DIR / lang / "03-ai-subtitles-and-learning/index.html").read_text(encoding="utf-8"),
            "lxml",
        )
        word_lookup_ols = [
            ol for ol in ch3.select("article ol") if "AI context analysis" in ol.get_text()
        ]
        assert len(word_lookup_ols) == 1, f"{lang} ch3 missing word-lookup <ol> with 'AI context analysis'"
        top_lis = word_lookup_ols[0].find_all("li", recursive=False)
        assert len(top_lis) == 3, f"{lang} ch3 callout <ol> has {len(top_lis)} items instead of 3"
        assert top_lis[0].find("ul") is not None, f"{lang} ch3 item 1 missing nested <ul>"

        ch5 = BeautifulSoup(
            (SITE_DIR / lang / "05-settings-and-backup/index.html").read_text(encoding="utf-8"),
            "lxml",
        )
        nested_uls = ch5.select("article ul li > ul")
        assert len(nested_uls) >= 2, (
            f"{lang} ch5 expected >=2 nested <ul> (Subtitles Appearance & Local Offline models), got {len(nested_uls)}"
        )


def test_no_atbcmder_in_shipped_js_and_css_all_langs():
    for lang in ALL_LANGS:
        assets = [
            SITE_DIR / lang / "stylesheets/extra.css",
            SITE_DIR / lang / "javascripts/ascii-diagram.js",
            SITE_DIR / lang / "javascripts/katex.js",
            SITE_DIR / lang / "javascripts/language-detector.js",
        ]
        for asset in assets:
            assert asset.is_file(), f"Missing built asset: {asset}"
            text = asset.read_text(encoding="utf-8")
            assert "ATBCmder" not in text, f"ATBCmder leftover in {asset}"
            assert "cmder.aitobox.com" not in text, f"cmder.aitobox.com leftover in {asset}"


def test_zh_media_library_import_does_not_say_favorites():
    text = (REPO_ROOT / "docs/zh/04-library-and-playlists.md").read_text(encoding="utf-8")
    assert "将新文件直接加入收藏" not in text
    assert "将新文件直接加入媒体库" in text


def test_legacy_docs_guide_removed():
    assert not (REPO_ROOT / "docs/guide").exists(), "Legacy docs/guide directory must be removed"


def test_github_pages_deploy_workflow():
    wf_path = REPO_ROOT / ".github/workflows/deploy.yml"
    assert wf_path.is_file(), "Missing .github/workflows/deploy.yml"
    data = yaml.safe_load(wf_path.read_text(encoding="utf-8"))

    triggers = data.get("on", data.get(True))
    assert "push" in triggers
    assert "main" in triggers["push"]["branches"]
    assert "workflow_dispatch" in triggers

    raw = wf_path.read_text(encoding="utf-8")
    assert "actions/configure-pages" in raw
    assert "actions/upload-pages-artifact" in raw
    assert "actions/deploy-pages" in raw
    assert "requirements.txt" in raw
    assert "./test.sh -b" in raw
    assert "path: site" in raw


def test_pages_site_artifact_completeness():
    assert (SITE_DIR / "index.html").is_file(), "Missing site/index.html root redirector"
    assert (SITE_DIR / "CNAME").is_file(), "Missing site/CNAME"
    assert (SITE_DIR / "CNAME").read_text(encoding="utf-8").strip() == "player.aitobox.com"
    assert (SITE_DIR / ".nojekyll").is_file(), "Missing site/.nojekyll"
    for lang in ALL_LANGS:
        assert (SITE_DIR / lang / "index.html").is_file(), f"Missing site/{lang}/index.html"
    assert "ATBPlayer" in (SITE_DIR / "index.html").read_text(encoding="utf-8")
