import json
import subprocess
import tomllib
from pathlib import Path

from bs4 import BeautifulSoup
from jinja2 import Template

REPO_ROOT = Path(__file__).resolve().parent.parent

EXPECTED_SLUGS = [
    "index.md",
    "01-getting-started.md",
    "02-playback-and-controls.md",
    "03-ai-subtitles-and-learning.md",
    "04-library-and-playlists.md",
    "05-settings-and-backup.md",
    "06-shortcuts-and-faq.md",
    "privacy_policy.md",
]


def _run_node(js_expr: str):
    proc = subprocess.run(
        ["node", "-e", js_expr],
        cwd=REPO_ROOT,
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(proc.stdout.strip())


def test_root_index_rebranded_and_restricted_to_en_zh():
    content = (REPO_ROOT / "root_index.html").read_text(encoding="utf-8")
    assert "ATBPlayer" in content
    assert "https://player.aitobox.com/en/" in content
    assert "['en', 'zh']" in content

    for forbidden in ["ATBCmder", "cmder.aitobox.com", "/ja/", "/zh-hant/", "/de/", "/fr/"]:
        assert forbidden not in content, f"Unexpected legacy reference: {forbidden}"

    soup = BeautifulSoup(content, "lxml")
    hrefs = [a.get("href") for a in soup.select("body a")]
    assert hrefs == ["/en/", "/zh/"]


def test_root_index_locale_matching_script_logic():
    content = (REPO_ROOT / "root_index.html").read_text(encoding="utf-8")
    soup = BeautifulSoup(content, "lxml")
    script_code = soup.find("script").string

    # Verify root_index.html redirects zh-TW -> /zh/ and ja-JP -> /en/
    js_runner = f"""
    function evalRedirect(langs, search, saved) {{
      let redirected = null;
      const window = {{
        location: {{
          search: search || '',
          hash: '',
          replace: (u) => {{ redirected = u; }}
        }}
      }};
      const localStorage = {{
        _s: saved ? {{ preferred_language: saved }} : {{}},
        getItem(k) {{ return this._s[k] || null; }},
        setItem(k, v) {{ this._s[k] = v; }}
      }};
      const navigator = {{ languages: langs }};
      {script_code}
      return redirected;
    }}
    console.log(JSON.stringify({{
      zh_tw: evalRedirect(['zh-TW']),
      zh_hk: evalRedirect(['zh-HK']),
      zh_cn: evalRedirect(['zh-CN']),
      ja_fr: evalRedirect(['ja-JP', 'fr-FR']),
      en_us: evalRedirect(['en-US']),
      saved_ja: evalRedirect(['zh-CN'], '', 'ja'),
      query_zh: evalRedirect(['en-US'], '?lang=zh', ''),
      query_ja: evalRedirect(['en-US'], '?lang=ja', '')
    }}));
    """
    res = _run_node(js_runner)
    assert res["zh_tw"] == "/zh/"
    assert res["zh_hk"] == "/zh/"
    assert res["zh_cn"] == "/zh/"
    assert res["ja_fr"] == "/en/"
    assert res["en_us"] == "/en/"
    assert res["saved_ja"] == "/zh/"
    assert res["query_zh"] == "/zh/?lang=zh"
    assert res["query_ja"] == "/en/?lang=ja"


def test_language_detector_identical_and_behavior():
    en_js = (REPO_ROOT / "docs/en/javascripts/language-detector.js").read_text(encoding="utf-8")
    zh_js = (REPO_ROOT / "docs/zh/javascripts/language-detector.js").read_text(encoding="utf-8")
    assert en_js == zh_js
    assert "__atbplayer_lang_detector_initialized" in en_js
    assert "ATBCmder" not in en_js
    assert "__atbcmder" not in en_js

    res = _run_node(
        """
        const det = require('./docs/en/javascripts/language-detector.js');
        console.log(JSON.stringify({
          keys: Object.keys(det.SUPPORTED_LANGS),
          zh_tw: det.matchBrowserLocale('zh-TW'),
          zh_hk: det.matchBrowserLocale('zh-HK'),
          zh_hant: det.matchBrowserLocale('zh-Hant'),
          zh_cn: det.matchBrowserLocale('zh-CN'),
          en_us: det.matchBrowserLocale('en-US'),
          ja_jp: det.matchBrowserLocale('ja-JP'),
          detect_ja_fr: det.detectBrowserLanguage({ languages: ['ja-JP', 'fr-FR'] }),
          detect_zh_tw: det.detectBrowserLanguage({ languages: ['zh-Hant-TW'] }),
          page_en: det.getCurrentPageLang('/en/01-getting-started/'),
          page_zh: det.getCurrentPageLang('/zh/01-getting-started/'),
          page_ja: det.getCurrentPageLang('/ja/01-getting-started/'),
          replaced: det.replaceLangInPath('/en/03-ai-subtitles-and-learning/', 'en', 'zh')
        }));
        """
    )
    assert res["keys"] == ["en", "zh"]
    assert res["zh_tw"] == "zh"
    assert res["zh_hk"] == "zh"
    assert res["zh_hant"] == "zh"
    assert res["zh_cn"] == "zh"
    assert res["en_us"] == "en"
    assert res["ja_jp"] is None
    assert res["detect_ja_fr"] == "en"
    assert res["detect_zh_tw"] == "zh"
    assert res["page_en"] == "en"
    assert res["page_zh"] == "zh"
    assert res["page_ja"] is None
    assert res["replaced"] == "/zh/03-ai-subtitles-and-learning/"


def test_copyright_override_internal_vs_external_links():
    template_src = (REPO_ROOT / "overrides/partials/copyright.html").read_text(encoding="utf-8")
    rendered = Template(template_src).render(
        config={
            "copyright": "Copyright © 2026 ATBPlayer",
            "extra": {
                "footer_links": [
                    {"text": "Privacy Policy", "url": "/en/privacy_policy/"},
                    {"text": "External", "url": "https://aitobox.com"},
                ]
            },
        }
    )
    soup = BeautifulSoup(rendered, "lxml")
    links = {a.text.strip(): a for a in soup.select(".atb-footer-custom-links a")}
    assert links["Privacy Policy"].get("target") is None
    assert links["External"].get("target") == "_blank"
    assert links["External"].get("rel") == ["noopener"]


def test_zensical_configs_mirrored_and_clean():
    en_cfg = tomllib.loads((REPO_ROOT / "zensical.en.toml").read_text(encoding="utf-8"))["project"]
    zh_cfg = tomllib.loads((REPO_ROOT / "zensical.zh.toml").read_text(encoding="utf-8"))["project"]

    for cfg, lang, footer_url in [
        (en_cfg, "en", "/en/privacy_policy/"),
        (zh_cfg, "zh", "/zh/privacy_policy/"),
    ]:
        assert cfg["site_name"] == "ATBPlayer"
        assert cfg["site_url"] == f"https://player.aitobox.com/{lang}/"
        assert cfg["docs_dir"] == f"docs/{lang}"
        assert cfg["site_dir"] == f"site/{lang}"
        assert cfg["copyright"] == "Copyright © 2026 ATBPlayer"
        assert "navigation.footer" in cfg["theme"]["features"]
        assert "javascripts/language-detector.js" not in cfg["extra_javascript"]
        assert not cfg.get("repo_url")
        assert not cfg.get("repo_name")
        assert cfg["extra"]["app_store_url"] == "https://apps.apple.com/app/id6840287334"
        assert cfg["extra"]["contact_email"] == "aitobox@outlook.com"
        assert cfg["extra"]["forum_url"] == "https://www.reddit.com/r/AIToBox/"
        assert "product_hunt_embed" not in cfg["extra"]
        assert [fl["url"] for fl in cfg["extra"]["footer_links"]] == [footer_url]
        nav_slugs = [list(item.values())[0] for item in cfg["nav"]]
        assert nav_slugs == EXPECTED_SLUGS

    assert zh_cfg["theme"]["language"] == "zh"
    assert en_cfg["theme"]["language"] == "en"
    assert "Mac" in zh_cfg["site_description"]


def test_test_sh_copies_cname_and_creates_nojekyll():
    content = (REPO_ROOT / "test.sh").read_text(encoding="utf-8")
    assert "cp CNAME site/CNAME" in content
    assert "touch site/.nojekyll" in content
