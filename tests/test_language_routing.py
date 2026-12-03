import json
import subprocess
import tomllib
from pathlib import Path

from bs4 import BeautifulSoup
from jinja2 import Template

REPO_ROOT = Path(__file__).resolve().parent.parent

ALL_LANGS = ["en", "zh", "zh-tw", "ja", "ko", "de", "es", "fr", "it", "pt", "ru"]
THEME_LANG_MAP = {
    "en": "en",
    "zh": "zh",
    "zh-tw": "zh-TW",
    "ja": "ja",
    "ko": "ko",
    "de": "de",
    "es": "es",
    "fr": "fr",
    "it": "it",
    "pt": "pt",
    "ru": "ru",
}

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


def test_root_index_rebranded_and_supports_all_11_langs():
    content = (REPO_ROOT / "root_index.html").read_text(encoding="utf-8")
    assert "ATBPlayer" in content
    assert "https://player.aitobox.com/en/" in content

    for forbidden in ["ATBCmder", "cmder.aitobox.com"]:
        assert forbidden not in content, f"Unexpected legacy reference: {forbidden}"

    soup = BeautifulSoup(content, "lxml")
    hrefs = [a.get("href") for a in soup.select("body a")]
    assert hrefs == [f"/{lang}/" for lang in ALL_LANGS]


def test_root_index_locale_matching_script_logic():
    content = (REPO_ROOT / "root_index.html").read_text(encoding="utf-8")
    soup = BeautifulSoup(content, "lxml")
    script_code = soup.find("script").string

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
      zh_hant: evalRedirect(['zh-Hant']),
      zh_cn: evalRedirect(['zh-CN']),
      ja_jp: evalRedirect(['ja-JP']),
      ko_kr: evalRedirect(['ko-KR']),
      de_de: evalRedirect(['de-DE']),
      es_es: evalRedirect(['es-ES']),
      fr_fr: evalRedirect(['fr-FR']),
      it_it: evalRedirect(['it-IT']),
      pt_br: evalRedirect(['pt-BR']),
      ru_ru: evalRedirect(['ru-RU']),
      en_us: evalRedirect(['en-US']),
      nl_ar: evalRedirect(['nl-NL', 'ar-SA']),
      query_zh_underscore: evalRedirect(['en-US'], '?lang=zh_tw', ''),
      query_zh_hant: evalRedirect(['en-US'], '?lang=zh-hant', ''),
      query_ja: evalRedirect(['en-US'], '?lang=ja', ''),
      query_unsupported: evalRedirect(['en-US'], '?lang=nl', '')
    }}));
    """
    res = _run_node(js_runner)
    assert res["zh_tw"] == "/zh-tw/"
    assert res["zh_hk"] == "/zh-tw/"
    assert res["zh_hant"] == "/zh-tw/"
    assert res["zh_cn"] == "/zh/"
    assert res["ja_jp"] == "/ja/"
    assert res["ko_kr"] == "/ko/"
    assert res["de_de"] == "/de/"
    assert res["es_es"] == "/es/"
    assert res["fr_fr"] == "/fr/"
    assert res["it_it"] == "/it/"
    assert res["pt_br"] == "/pt/"
    assert res["ru_ru"] == "/ru/"
    assert res["en_us"] == "/en/"
    assert res["nl_ar"] == "/en/"
    assert res["query_zh_underscore"] == "/zh-tw/?lang=zh_tw"
    assert res["query_zh_hant"] == "/zh-tw/?lang=zh-hant"
    assert res["query_ja"] == "/ja/?lang=ja"
    assert res["query_unsupported"] == "/en/?lang=nl"


def test_language_detector_identical_across_all_11_langs_and_behavior():
    en_js = (REPO_ROOT / "docs/en/javascripts/language-detector.js").read_text(encoding="utf-8")
    assert "__atbplayer_lang_detector_initialized" in en_js
    assert "ATBCmder" not in en_js
    assert "__atbcmder" not in en_js

    for lang in ALL_LANGS:
        lang_js = (REPO_ROOT / f"docs/{lang}/javascripts/language-detector.js").read_text(encoding="utf-8")
        assert lang_js == en_js, f"language-detector.js differs for {lang}"

    res = _run_node(
        """
        const det = require('./docs/en/javascripts/language-detector.js');
        console.log(JSON.stringify({
          keys: Object.keys(det.SUPPORTED_LANGS),
          zh_tw: det.matchBrowserLocale('zh-TW'),
          zh_hk: det.matchBrowserLocale('zh-HK'),
          zh_hant: det.matchBrowserLocale('zh-Hant'),
          zh_cn: det.matchBrowserLocale('zh-CN'),
          ja_jp: det.matchBrowserLocale('ja-JP'),
          ko_kr: det.matchBrowserLocale('ko-KR'),
          de_at: det.matchBrowserLocale('de-AT'),
          es_mx: det.matchBrowserLocale('es-MX'),
          fr_ca: det.matchBrowserLocale('fr-CA'),
          it_ch: det.matchBrowserLocale('it-CH'),
          pt_br: det.matchBrowserLocale('pt-BR'),
          ru_ru: det.matchBrowserLocale('ru-RU'),
          en_us: det.matchBrowserLocale('en-US'),
          nl_nl: det.matchBrowserLocale('nl-NL'),
          detect_nl_sv: det.detectBrowserLanguage({ languages: ['nl-NL', 'sv-SE'] }),
          detect_zh_tw: det.detectBrowserLanguage({ languages: ['zh-Hant-TW'] }),
          page_en: det.getCurrentPageLang('/guide/en/01-getting-started/'),
          page_zh: det.getCurrentPageLang('/guide/zh/01-getting-started/'),
          page_zh_tw: det.getCurrentPageLang('/guide/zh-tw/01-getting-started/'),
          page_ja: det.getCurrentPageLang('/guide/ja/01-getting-started/'),
          page_nl: det.getCurrentPageLang('/guide/nl/01-getting-started/'),
          replaced: det.replaceLangInPath('/guide/zh-tw/03-ai-subtitles-and-learning/', 'zh-tw', 'ja')
        }));
        """
    )
    assert res["keys"] == ALL_LANGS
    assert res["zh_tw"] == "zh-tw"
    assert res["zh_hk"] == "zh-tw"
    assert res["zh_hant"] == "zh-tw"
    assert res["zh_cn"] == "zh"
    assert res["ja_jp"] == "ja"
    assert res["ko_kr"] == "ko"
    assert res["de_at"] == "de"
    assert res["es_mx"] == "es"
    assert res["fr_ca"] == "fr"
    assert res["it_ch"] == "it"
    assert res["pt_br"] == "pt"
    assert res["ru_ru"] == "ru"
    assert res["en_us"] == "en"
    assert res["nl_nl"] is None
    assert res["detect_nl_sv"] == "en"
    assert res["detect_zh_tw"] == "zh-tw"
    assert res["page_en"] == "en"
    assert res["page_zh"] == "zh"
    assert res["page_zh_tw"] == "zh-tw"
    assert res["page_ja"] == "ja"
    assert res["page_nl"] is None
    assert res["replaced"] == "/guide/ja/03-ai-subtitles-and-learning/"


def test_copyright_override_internal_vs_external_links():
    template_src = (REPO_ROOT / "overrides/partials/copyright.html").read_text(encoding="utf-8")
    rendered = Template(template_src).render(
        config={
            "copyright": "Copyright © 2026 ATBPlayer",
            "extra": {
                "footer_links": [
                    {"text": "Privacy Policy", "url": "/guide/en/privacy_policy/"},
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


def test_all_11_zensical_configs_mirrored_and_clean():
    for lang in ALL_LANGS:
        cfg_path = REPO_ROOT / f"zensical.{lang}.toml"
        assert cfg_path.is_file(), f"Missing {cfg_path}"
        cfg = tomllib.loads(cfg_path.read_text(encoding="utf-8"))["project"]

        assert cfg["site_name"] == "ATBPlayer"
        assert cfg["site_url"] == f"https://player.aitobox.com/guide/{lang}/"
        assert cfg["docs_dir"] == f"docs/{lang}"
        assert cfg["site_dir"] == f"site/guide/{lang}"
        assert cfg["copyright"] == "Copyright © 2026 ATBPlayer"
        assert cfg["theme"]["language"] == THEME_LANG_MAP[lang]
        assert "navigation.footer" in cfg["theme"]["features"]
        assert "javascripts/language-detector.js" not in cfg["extra_javascript"]
        assert not cfg.get("repo_url")
        assert not cfg.get("repo_name")
        assert cfg["extra"]["homepage"] == f"/{lang}/"
        assert cfg["extra"]["app_store_url"] == "https://apps.apple.com/app/id6840287334"
        assert cfg["extra"]["contact_email"] == "aitobox@outlook.com"
        assert cfg["extra"]["forum_url"] == "https://www.reddit.com/r/AIToBox/"
        assert "product_hunt_embed" not in cfg["extra"]
        assert [fl["url"] for fl in cfg["extra"]["footer_links"]] == [f"/guide/{lang}/privacy_policy/"]
        assert [alt["lang"] for alt in cfg["extra"]["alternate"]] == ALL_LANGS
        assert [alt["link"] for alt in cfg["extra"]["alternate"]] == [f"/guide/{alt}/" for alt in ALL_LANGS]
        nav_slugs = [list(item.values())[0] for item in cfg["nav"]]
        assert nav_slugs == EXPECTED_SLUGS


def test_test_sh_copies_cname_and_creates_nojekyll():
    content = (REPO_ROOT / "test.sh").read_text(encoding="utf-8")
    assert "npm --prefix landing run build" in content
    assert "cp CNAME site/CNAME" in content
    assert "touch site/.nojekyll" in content
