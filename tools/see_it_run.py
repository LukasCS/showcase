"""Opens the built site in Chrome, uses it like a visitor, and takes the pictures in docs/.

    python tools/see_it_run.py                                      builds for /showcase and serves out/ itself
    python tools/see_it_run.py https://lukascs.github.io/showcase/  checks the published site

Needs Python with Playwright and an installed Chrome. Exit code 1 when a check fails.
"""
import functools
import http.server
import os
import pathlib
import re
import subprocess
import sys
import threading
import urllib.request

from playwright.sync_api import expect, sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "/showcase"
COUNT = 76
NO_PICTURES = (ROOT / "content" / "projects.ts").read_text(encoding="utf-8").count("shots: [],")  # cards without a picture
# The translated languages, each with the note its pages must show and the words of its card counter.
LANGS = {
    "fr": ("Traduction assistée par machine.", f"Tous les {COUNT} projets"),
    "de": ("Maschinell unterstützte Übersetzung.", f"Alle {COUNT} Projekte"),
    "pt": ("Tradução assistida por máquina.", f"Todos os {COUNT} projetos"),
}
results = []


def check(name, good, detail=""):
    results.append(bool(good))
    print(("ok   " if good else "FAIL ") + name, detail)


class Pages(http.server.SimpleHTTPRequestHandler):
    """Serves out/ under /showcase the way GitHub Pages does: unknown addresses get 404.html."""

    def translate_path(self, path):
        path = path.split("?", 1)[0]
        inside = path[len(BASE):] if path.startswith(BASE + "/") or path == BASE else "/__outside__"
        found = super().translate_path(inside)
        # Next 16.5.1 on Windows writes the prefetch file "__next.projects.$d$slug.__PAGE__.txt" as
        # "__next.projects/$d$slug/__PAGE__.txt". On Linux, where the published site is built, the name is
        # right. A build made on Windows is served here under the name the browser asks for.
        folder, name = os.path.split(found)
        parts = name[:-4].split(".") if name.startswith("__next.") and name.endswith(".txt") else []
        if len(parts) > 2 and not os.path.exists(found):
            nested = os.path.join(folder, ".".join(parts[:2]), *parts[2:]) + ".txt"
            if os.path.exists(nested):
                return nested
        return found

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        body = (ROOT / "out" / "404.html").read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


def visit(url, live):
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        context = browser.new_context(viewport={"width": 1240, "height": 900})
        page = context.new_page()
        problems = []
        page.on("pageerror", lambda e: problems.append(str(e)))
        page.on("console", lambda m: problems.append(f"console: {m.text}") if m.type == "error" and "nothing-here" not in (m.location or {}).get("url", "") and "404" not in m.text else None)
        page.on("response", lambda r: problems.append(f"{r.status} {r.url}") if r.status >= 400 and r.url.startswith(url) and "nothing-here" not in r.url else None)

        page.goto(url)
        expect(page.locator(".filters")).to_be_visible()  # the browser has taken over
        check("the first page lists every project", page.locator(".card").count() == COUNT and page.inner_text(".count") == f"All {COUNT} projects")
        check("the HTML file itself holds every card, before any script", urllib.request.urlopen(url).read().decode().count('class="card"') == COUNT)
        # Lazy pictures load as they come into view, so the page is walked down in steps.
        for y in range(0, page.evaluate("document.body.scrollHeight") + 900, 900):
            page.evaluate(f"window.scrollTo(0, {y})")
            page.wait_for_timeout(50)
        try:
            page.wait_for_function("[...document.images].every((i) => i.complete && i.naturalWidth > 0)")
        except Exception:
            print("     not loaded:", page.evaluate("[...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc || i.src)"))
            raise
        sources = page.evaluate("[...document.images].map((i) => i.currentSrc)")
        check("every picture loads as WebP in a prepared width", len(sources) == COUNT - NO_PICTURES and all(re.search(r"/shots/[a-z0-9-]+-(240|480|960|1280)\.webp$", s) for s in sources), sources[0][-40:])
        widest = max(int(re.search(r"-(\d+)\.webp$", s).group(1)) for s in sources)
        check("a card does not load the largest file", widest <= 960, f"widest {widest}")
        page.evaluate("window.scrollTo(0, 0)")
        if not live:
            page.screenshot(path=ROOT / "docs" / "home.png")

        page.get_by_role("button", name="Games").click()
        expect(page).to_have_url(re.compile(r"\?kind=game$"))
        games = page.locator(".card").count()
        check("a filter narrows the list and says so", 0 < games < COUNT and page.inner_text(".count") == f"{games} of {COUNT} projects", f"{games} games")
        page.get_by_label("Only what runs in the browser").check()
        expect(page).to_have_url(re.compile(r"kind=game&live=1$"))
        both = page.locator(".card").count()
        page.reload()
        expect(page.locator(".filters")).to_be_visible()
        expect(page.locator(".card")).to_have_count(both)
        check("the filter is in the address and survives a reload", both < games and page.get_by_role("button", name="Games").get_attribute("aria-pressed") == "true", f"{both} of them live")
        page.get_by_role("button", name="All").click()
        page.get_by_label("Only what runs in the browser").uncheck()
        expect(page.locator(".card")).to_have_count(COUNT)

        page.evaluate("window.stayed = true")
        page.get_by_role("link", name="Arena de Sal").click()
        expect(page.locator("h1")).to_have_text("Arena de Sal")
        check("a card opens its project without loading a new document", page.evaluate("window.stayed === true") and page.url.endswith("/projects/arena-de-sal/"))
        check("the project page has its own title", page.title() == "Arena de Sal (Rust) · Found Skills", page.title())
        check("nothing runs before the visitor asks", page.locator("iframe").count() == 0)
        page.get_by_role("button", name="Start Arena de Sal on this page").click()
        frame = page.frame_locator("iframe")
        expect(frame.locator("canvas").first).to_be_visible(timeout=20000)
        check("the live project runs inside the page", page.locator("iframe").get_attribute("src") == "https://lukascs.github.io/arena-de-sal/")
        if not live:
            page.wait_for_timeout(1500)
            page.screenshot(path=ROOT / "docs" / "project.png")
        page.get_by_role("button", name="Stop it").click()
        check("and stops when asked", page.locator("iframe").count() == 0)

        page.locator(".turn a[rel=next]").click()
        expect(page.locator("h1")).to_have_text("Jam Board")
        page.goto(url + "projects/party-finder/")
        text = page.inner_text("main")
        # Since 2026-12-15 every project has a page to open (run in the tab, or a recorded run) and pictures.
        check("a recorded run is called one, on its page and on its card", "Watch the recorded run" in text and "Try it here" in text)
        page.goto(url + "projects/one-query-world/")
        check("a project that runs in the tab has its pictures and its neighbours", page.locator("#pictures").count() == 1 and page.locator(".turn a[rel=prev]").count() == 1)

        missing = page.goto(url + "projects/nothing-here/")
        check("an unknown address gets the site's own 404 page", missing.status == 404 and "There is no page at this address." in page.inner_text("main"))
        sitemap = urllib.request.urlopen(url + "sitemap.xml").read().decode()
        check("the sitemap lists every page in every language", sitemap.count("<loc>") == 4 * (COUNT + 1) and all(f"https://lukascs.github.io/showcase/{p}projects/beat-grid/" in sitemap for p in ("", "fr/", "de/", "pt/")))

        # The translations: each language at /<lang>/, its own <html lang>, a visible note that the translation is
        # machine-assisted, a language switch whose links all open, and its project pages.
        page.goto(url + "projects/beat-grid/")
        check("an English page has no translation note and links to the three translations", page.locator(".translated").count() == 0 and page.locator("html").get_attribute("lang") == "en" and page.locator(".langs a").count() == 3)
        for lang, (note, counter) in LANGS.items():
            page.goto(url + f"{lang}/")
            expect(page.locator(".filters")).to_be_visible()
            alternates = page.locator('link[rel="alternate"][hreflang]').count()
            check(f"/{lang}/: <html lang>, note, all cards, its own words, hreflang links",
                  page.locator("html").get_attribute("lang") == lang and page.inner_text(".translated") == note
                  and page.locator(".card").count() == COUNT and page.inner_text(".count") == counter and alternates == 5,
                  f"{page.inner_text('.count')}, {alternates} hreflang")
            links = page.locator(".langs a").evaluate_all("(as) => as.map((a) => a.href)")
            statuses = [page.request.get(link).status for link in links]
            check(f"/{lang}/: the language switch links resolve", len(links) == 3 and statuses == [200, 200, 200], str(list(zip(links, statuses))))
            page.evaluate("window.stayed = true")
            page.get_by_role("link", name="Arena de Sal").click()
            expect(page.locator("h1")).to_have_text("Arena de Sal")
            check(f"/{lang}/: a card opens its translated project page in place", page.evaluate("window.stayed === true") and page.url.endswith(f"/{lang}/projects/arena-de-sal/") and page.locator("html").get_attribute("lang") == lang)
            for slug in ("arena-de-sal", "tiny-corp"):
                answer = page.goto(url + f"{lang}/projects/{slug}/")
                links = page.locator(".langs a").evaluate_all("(as) => as.map((a) => a.href)")
                check(f"/{lang}/projects/{slug}/: builds, says it is translated, switch points at the same project",
                      answer.status == 200 and page.locator("html").get_attribute("lang") == lang and page.inner_text(".translated") == note
                      and len(links) == 3 and all(link.endswith(f"/projects/{slug}/") for link in links)
                      and all(page.request.get(link).status == 200 for link in links))

        phone = browser.new_context(viewport={"width": 390, "height": 800}, device_scale_factor=1, color_scheme="dark").new_page()
        phone.goto(url)
        expect(phone.locator(".filters")).to_be_visible()
        first = phone.locator(".card img").first
        phone.wait_for_function("document.images[0].complete && document.images[0].naturalWidth > 0")
        check("a phone gets the small file and no sideways scrolling", first.evaluate("i => i.currentSrc").endswith("-480.webp") and phone.evaluate("document.documentElement.scrollWidth <= innerWidth"), first.evaluate("i => i.currentSrc")[-32:])
        check("the dark colours follow the system setting", phone.evaluate("getComputedStyle(document.body).backgroundColor") == "rgb(20, 19, 15)")
        if not live:
            phone.screenshot(path=ROOT / "docs" / "phone.png")
        check("no script errors and no failed requests", not problems, str(problems[:3]))
        browser.close()


def main():
    if len(sys.argv) > 1:
        visit(sys.argv[1].rstrip("/") + "/", live=True)
    else:
        env = {**os.environ, "SHOWCASE_BASE": BASE, "NEXT_TELEMETRY_DISABLED": "1"}
        built = subprocess.run("npm run build", cwd=ROOT, env=env, shell=True, capture_output=True, text=True, encoding="utf-8", timeout=600)
        if built.returncode != 0:
            print(built.stdout[-1500:], built.stderr[-1500:])
            return 1
        slugs = re.findall(r"^    slug: '([a-z0-9-]+)',$", (ROOT / "content" / "projects.ts").read_text(encoding="utf-8"), re.M)
        pages = [ROOT / "out" / lang / "index.html" for lang in ("", "fr", "de", "pt")] + [ROOT / "out" / lang / "projects" / slug / "index.html" for lang in ("", "fr", "de", "pt") for slug in slugs]
        check("the build wrote every page in every language", len(slugs) == COUNT and all(p.exists() for p in pages), f"{sum(p.exists() for p in pages)} of {len(pages)}")
        (ROOT / "docs").mkdir(exist_ok=True)
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Pages, directory=str(ROOT / "out")))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            visit(f"http://127.0.0.1:{server.server_port}{BASE}/", live=False)
        finally:
            server.shutdown()
    print(sum(results), "of", len(results))
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
