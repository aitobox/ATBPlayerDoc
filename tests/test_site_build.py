import subprocess
import sys
from pathlib import Path
from urllib.parse import urlparse

import yaml
from bs4 import BeautifulSoup

REPO_ROOT = Path(__file__).resolve().parent.parent
SITE_DIR = REPO_ROOT / "site"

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


def _assert_lang_site_html(lang: str, footer_privacy_href: str, skip_other_lang_links: bool = False):
    html_files = _page_html_paths(lang)
    for html_file in html_files:
        assert html_file.is_file(), f"Missing built HTML page: {html_file}"
        content = html_file.read_text(encoding="utf-8")
        soup = BeautifulSoup(content, "lxml")

        html_tag = soup.find("html")
        assert html_tag is not None
        assert html_tag.get("lang", "").startswith(lang), f"{html_file} lang={html_tag.get('lang')}"

        # Language detector loaded at most once
        detector_scripts = [
            s.get("src", "")
            for s in soup.find_all("script", src=True)
            if "language-detector.js" in s.get("src", "")
        ]
        assert len(detector_scripts) == 1, f"{html_file} detector scripts: {detector_scripts}"

        # No ATBCmder leftovers anywhere in built HTML
        for forbidden in ["ATBCmder", "cmder.aitobox.com", "cmder@aitobox.com"]:
            assert forbidden not in content, f"Forbidden '{forbidden}' in {html_file}"

        # Header links
        header = soup.find("header")
        assert header is not None
        header_hrefs = [a.get("href", "") for a in header.find_all("a", href=True)]
        assert "https://apps.apple.com/app/id6840287334" in header_hrefs
        assert "mailto:aitobox@outlook.com" in header_hrefs
        assert "https://www.reddit.com/r/AIToBox/" in header_hrefs
        assert not any("github.com/aitobox/ATBPlayerDoc" in h for h in header_hrefs)
        assert "github.com/aitobox/ATBPlayerDoc" not in content
        assert any(h.startswith("/en/") for h in header_hrefs)
        assert any(h.startswith("/zh/") for h in header_hrefs)

        # Footer relative privacy link without target="_blank"
        footer_links = soup.select(".atb-footer-custom-links a")
        matching = [a for a in footer_links if a.get("href") == footer_privacy_href]
        assert len(matching) == 1, f"{html_file} footer links: {footer_links}"
        assert matching[0].get("target") is None

        # Check every internal <a href> and <img src>
        other_lang = "zh" if lang == "en" else "en"
        for tag, attr in [(a, "href") for a in soup.find_all("a", href=True)] + [
            (img, "src") for img in soup.find_all("img", src=True)
        ]:
            ref = tag.get(attr, "")
            assert "README.md" not in ref, f"Stale README.md link in {html_file}: {ref}"
            assert "user-guide.md" not in ref, f"Stale user-guide.md link in {html_file}: {ref}"
            if skip_other_lang_links and ref.startswith(f"/{other_lang}/"):
                continue
            target = _resolve_site_target(html_file, ref)
            if target is not None:
                assert target.is_file(), f"Broken {attr}='{ref}' in {html_file} -> {target}"


def test_en_source_files_and_images_present():
    en_dir = REPO_ROOT / "docs/en"
    md_files = sorted(p.name for p in en_dir.glob("*.md"))
    assert md_files == sorted(EXPECTED_MD_FILES)
    assert not (en_dir / "README.md").exists()
    assert not (en_dir / "user-guide.md").exists()

    img_files = sorted(p.name for p in (en_dir / "images").glob("*.png"))
    assert img_files == sorted(EXPECTED_IMAGES)


def test_en_privacy_policy_remediated():
    text = (REPO_ROOT / "docs/en/privacy_policy.md").read_text(encoding="utf-8")
    assert "aitobox@outlook.com" in text
    assert "Whisper" in text
    assert "On-Device Translation" in text or "on-device translation" in text.lower()
    assert "Keychain" in text
    for forbidden in ["cmder@aitobox.com", "FTP", "SFTP", "WebDAV", "Samba", "ATBCmder"]:
        assert forbidden not in text, f"Leftover '{forbidden}' in docs/en/privacy_policy.md"


def test_en_markdown_lists_md032():
    files = [REPO_ROOT / "docs/en" / f for f in EXPECTED_MD_FILES]
    for f in files:
        assert f.is_file(), f"Missing EN doc: {f}"
    proc = subprocess.run(
        [sys.executable, str(REPO_ROOT / "scripts/format_markdown_lists.py"), "--check", *(str(f) for f in files)],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
    )
    assert proc.returncode == 0, proc.stdout + proc.stderr


def test_en_built_site_html_links_images_and_chrome():
    _assert_lang_site_html("en", "/en/privacy_policy/", skip_other_lang_links=True)


def test_zh_and_en_source_parity():
    en_dir = REPO_ROOT / "docs/en"
    zh_dir = REPO_ROOT / "docs/zh"
    en_mds = sorted(p.name for p in en_dir.glob("*.md"))
    zh_mds = sorted(p.name for p in zh_dir.glob("*.md"))
    assert zh_mds == en_mds == sorted(EXPECTED_MD_FILES)

    en_imgs = sorted(p.name for p in (en_dir / "images").glob("*.png"))
    zh_imgs = sorted(p.name for p in (zh_dir / "images").glob("*.png"))
    assert zh_imgs == en_imgs == sorted(EXPECTED_IMAGES)


def test_zh_no_legacy_or_atbcmder_content():
    zh_dir = REPO_ROOT / "docs/zh"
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
    ]
    for md_name in EXPECTED_MD_FILES:
        md_path = zh_dir / md_name
        assert md_path.is_file(), f"Missing ZH doc: {md_path}"
        text = md_path.read_text(encoding="utf-8")
        for term in forbidden_terms:
            assert term not in text, f"Forbidden legacy term '{term}' in {md_path}"


def test_zh_markdown_lists_md032():
    files = [REPO_ROOT / "docs/zh" / f for f in EXPECTED_MD_FILES]
    for f in files:
        assert f.is_file(), f"Missing ZH doc: {f}"
    proc = subprocess.run(
        [sys.executable, str(REPO_ROOT / "scripts/format_markdown_lists.py"), "--check", *(str(f) for f in files)],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
    )
    assert proc.returncode == 0, proc.stdout + proc.stderr


def test_zh_built_site_and_bilingual_switcher_parity():
    # Both EN and ZH built HTML must cross-link cleanly with zero broken language switcher targets
    _assert_lang_site_html("zh", "/zh/privacy_policy/", skip_other_lang_links=False)
    _assert_lang_site_html("en", "/en/privacy_policy/", skip_other_lang_links=False)


def test_legacy_docs_guide_removed():
    assert not (REPO_ROOT / "docs/guide").exists(), "Legacy docs/guide directory must be removed"


def test_github_pages_deploy_workflow():
    wf_path = REPO_ROOT / ".github/workflows/deploy.yml"
    assert wf_path.is_file(), "Missing .github/workflows/deploy.yml"
    data = yaml.safe_load(wf_path.read_text(encoding="utf-8"))

    # Note: PyYAML parses unquoted 'on:' as boolean True
    triggers = data.get("on", data.get(True))
    assert "push" in triggers
    assert "main" in triggers["push"]["branches"]
    assert "workflow_dispatch" in triggers

    raw = wf_path.read_text(encoding="utf-8")
    assert "actions/configure-pages" in raw
    assert "actions/upload-pages-artifact" in raw
    assert "actions/deploy-pages" in raw
    assert "requirements.txt" in raw
    assert "./test.sh -b" in raw or ("zensical.en.toml" in raw and "zensical.zh.toml" in raw)
    assert "path: site" in raw


def test_pages_site_artifact_completeness():
    assert (SITE_DIR / "index.html").is_file(), "Missing site/index.html root redirector"
    assert (SITE_DIR / "CNAME").is_file(), "Missing site/CNAME"
    assert (SITE_DIR / "CNAME").read_text(encoding="utf-8").strip() == "player.aitobox.com"
    assert (SITE_DIR / ".nojekyll").is_file(), "Missing site/.nojekyll"
    assert (SITE_DIR / "en/index.html").is_file()
    assert (SITE_DIR / "zh/index.html").is_file()
    assert "ATBPlayer" in (SITE_DIR / "index.html").read_text(encoding="utf-8")


def test_nested_lists_render_with_proper_hierarchy():
    for lang in ("en", "zh"):
        ch3 = BeautifulSoup(
            (SITE_DIR / lang / "03-ai-subtitles-and-learning/index.html").read_text(encoding="utf-8"),
            "lxml",
        )
        # The word-lookup callout <ol> must have exactly 3 top-level <li> items matching screenshot callouts 1-3,
        # with the AI context analysis bullet nested inside item 1.
        word_lookup_ols = [
            ol for ol in ch3.select("article ol") if "AI context analysis" in ol.get_text()
        ]
        assert len(word_lookup_ols) == 1, f"{lang} ch3 missing word-lookup <ol>"
        top_lis = word_lookup_ols[0].find_all("li", recursive=False)
        assert len(top_lis) == 3, f"{lang} ch3 callout <ol> collapsed into {len(top_lis)} items instead of 3"
        assert top_lis[0].find("ul") is not None, f"{lang} ch3 item 1 missing nested <ul>"

        ch5 = BeautifulSoup(
            (SITE_DIR / lang / "05-settings-and-backup/index.html").read_text(encoding="utf-8"),
            "lxml",
        )
        nested_uls = ch5.select("article ul li > ul")
        assert len(nested_uls) >= 2, (
            f"{lang} ch5 expected >=2 nested <ul> (Subtitles Appearance & Local Offline models), got {len(nested_uls)}"
        )


def test_no_atbcmder_in_shipped_js_and_css():
    for lang in ("en", "zh"):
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
