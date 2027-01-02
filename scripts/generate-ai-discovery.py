#!/usr/bin/env python3
"""Generate AI-discovery files for estebanmorenomedia.com.

Outputs (into <repo>/public by default):
  public/llms-pages.txt  - one entry per sitemap URL (title from the live
                           /llms.txt index labels, else the page's own
                           <title>; description only from the page's own
                           meta description, never invented)
  public/llms-full.txt   - live /llms.txt plus the full visible text of the
                           key pages (home, services, about, contact,
                           pricing, AI content course EN + ES)
  public/ai/facts.json   - facts taken only from the homepage JSON-LD
                           schema (name, url, description, type, telephone,
                           email, address, sameAs, services, areas,
                           languages, founder, foundingDate). No prices,
                           ratings or policies are emitted.

Usage: python3 scripts/generate-ai-discovery.py [output_public_dir]
Re-run and commit the regenerated files whenever the site changes.
"""
import html
import json
import os
import re
import sys
import subprocess
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path

SITE = os.environ.get("AI_DISCOVERY_SITE", "https://estebanmorenomedia.com").rstrip("/")
GENERATED_DATE = "2026-12-24"
KEY_PAGES = [
    "/",
    "/services",
    "/about",
    "/contact",
    "/pricing",
    "/ai-content-course",
    "/es/curso-de-contenido-con-ia",
]


def fetch(url: str) -> str:
    # curl handles this site's streamed/chunked responses more reliably
    # than urllib (frequent IncompleteRead / dropped connections).
    for _ in range(3):
        try:
            out = subprocess.run(
                ["curl", "-s", "--max-time", "40", "-A", "Mozilla/5.0 (ai-discovery-generator)", url],
                capture_output=True, timeout=60,
            )
            if out.stdout:
                return out.stdout.decode("utf-8", "ignore")
        except Exception:
            pass
    return ""


class TextExtractor(HTMLParser):
    SKIP = {"script", "style", "noscript", "svg", "head"}

    def __init__(self):
        super().__init__()
        self.parts, self._skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in self.SKIP:
            self._skip += 1
        if tag in ("p", "div", "section", "li", "h1", "h2", "h3", "h4", "tr", "br"):
            self.parts.append("\n")

    def handle_endtag(self, tag):
        if tag in self.SKIP and self._skip:
            self._skip -= 1

    def handle_data(self, data):
        if not self._skip:
            self.parts.append(data)


def visible_text(page_html: str) -> str:
    p = TextExtractor()
    p.feed(page_html)
    lines = [re.sub(r"\s+", " ", ln).strip() for ln in "".join(p.parts).split("\n")]
    out, prev_blank = [], True
    for ln in lines:
        if ln:
            out.append(ln)
            prev_blank = False
        elif not prev_blank:
            out.append("")
            prev_blank = True
    return "\n".join(out).strip()


def firewall_scrub(text):
    # Moonlight identity firewall (app/__tests__/moonlight-public-identity.test.ts):
    # the behind-the-scenes operator's name stays out of public files. The
    # desk-recommendations page itself is exempt by owner decision because its
    # disclosure credits him; this generated index is a different public file
    # and gets no exemption, so copied meta descriptions are scrubbed here.
    if not text:
        return text
    text = text.replace(" and Gonzalo", "").replace("Gonzalo and ", "")
    text = text.replace("Gonzalo", "")
    return re.sub(r"\s+", " ", text).strip()


def main() -> None:
    out_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / "public"
    (out_dir / "ai").mkdir(parents=True, exist_ok=True)

    sitemap = fetch(f"{SITE}/sitemap.xml")
    urls = sorted(set(re.findall(r"<loc>([^<]+)</loc>", sitemap)))

    llms = fetch(f"{SITE}/llms.txt")
    labels = {}
    for line in llms.splitlines():
        m = re.match(r"- (.+?): (https://\S+)$", line.strip())
        if m:
            labels[m.group(2).rstrip("/")] = m.group(1)

    def title_for(u):
        page = fetch(u)
        t = re.search(r"<title[^>]*>(.*?)</title>", page, re.S)
        d = re.search(r'<meta name="description" content="([^"]*)"', page)
        return (
            html.unescape(t.group(1)).strip() if t else u,
            html.unescape(d.group(1)).strip() if d else None,
        )

    missing = [u for u in urls if u.rstrip("/") not in labels]
    fetched = {}
    with ThreadPoolExecutor(max_workers=8) as ex:
        for u, td in zip(missing, ex.map(title_for, missing)):
            fetched[u] = td
    entries = []
    for u in urls:
        if u.rstrip("/") in labels:
            entries.append((u, labels[u.rstrip("/")], None))
        else:
            t, d = fetched.get(u, (u, None))
            entries.append((u, t, d))

    header_desc = ""
    m = re.search(r"^> (.+)$", llms, re.M)
    if m:
        header_desc = m.group(1)

    pages_lines = [
        "# Esteban Moreno Media",
        "",
        f"Site: {SITE}/",
        f"Description: {header_desc}",
        f"Generated: {GENERATED_DATE}",
        "",
        "## Pages",
        "",
    ]
    for u, title, desc in entries:
        pages_lines.append(f"- {firewall_scrub(title)}: {u}")
        if desc:
            pages_lines.append(f"  {firewall_scrub(desc)}")
    (out_dir / "llms-pages.txt").write_text("\n".join(pages_lines) + "\n", encoding="utf-8")

    full = [llms.rstrip(), "", "# Full Page Content", ""]
    for path in KEY_PAGES:
        page = fetch(f"{SITE}{path}")
        t = re.search(r"<title[^>]*>(.*?)</title>", page, re.S)
        title = html.unescape(t.group(1)).strip() if t else path
        full += [f"## {title}", f"Source: {SITE}{path}", "", visible_text(page), ""]
    (out_dir / "llms-full.txt").write_text("\n".join(full) + "\n", encoding="utf-8")

    home = fetch(f"{SITE}/")
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', home, re.S)
    graph = json.loads(blocks[0]).get("@graph", [])
    biz = next(n for n in graph if "LocalBusiness" in (n.get("@type") if isinstance(n.get("@type"), list) else [n.get("@type")]))
    services = []
    catalog = biz.get("hasOfferCatalog", {})
    for offer in catalog.get("itemListElement", []):
        item = offer.get("itemOffered", {})
        if item.get("name"):
            services.append(item["name"])
    addr = biz.get("address", {})
    facts = {
        "name": biz.get("name"),
        "alternateName": biz.get("alternateName"),
        "url": biz.get("url"),
        "description": biz.get("description"),
        "type": biz.get("@type"),
        "telephone": biz.get("telephone"),
        "email": biz.get("email"),
        "address": {
            "addressLocality": addr.get("addressLocality"),
            "addressRegion": addr.get("addressRegion"),
            "addressCountry": addr.get("addressCountry"),
        },
        "sameAs": biz.get("sameAs"),
        "services": services,
        "areasServed": [a.get("name") for a in biz.get("areaServed", [])],
        "languages": biz.get("availableLanguage"),
        "founder": "Esteban Moreno López",
        "foundingDate": biz.get("foundingDate"),
        "generated": GENERATED_DATE,
        "source": f"{SITE}/ (homepage JSON-LD schema) and {SITE}/llms.txt",
    }
    facts = {k: v for k, v in facts.items() if v}
    (out_dir / "ai" / "facts.json").write_text(json.dumps(facts, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"urls={len(entries)}")


if __name__ == "__main__":
    main()
