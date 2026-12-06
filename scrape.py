"""Crawl public pages on thereliablefireservices.com and export a local index."""

import argparse
import csv
import json
import re
import time
from collections import deque
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlsplit, urlunsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

from lxml import html

BASE = "https://thereliablefireservices.com/"
HOST = urlsplit(BASE).netloc
AGENT = "ReliableFireLearningCrawler/1.0"
MAX_BYTES = 8 * 1024 * 1024
EXCLUDED = (
    "/wp-admin", "/wp-login.php", "/wp-json", "/xmlrpc.php",
    "/wp-content", "/wp-includes", "/feed", "/comments/feed",
)


def normalize(value, base=BASE):
    parsed = urlsplit(urljoin(base, value))
    if parsed.netloc.lower() != HOST or parsed.scheme not in {"http", "https"}:
        return None
    path = parsed.path or "/"
    return urlunsplit(("https", HOST, path, "", ""))


def is_page(url):
    path = urlsplit(url).path
    return not (re.search(r"\.[a-z0-9]+/?$", path, re.I) or any(
        path == prefix or path.startswith(prefix + "/") for prefix in EXCLUDED
    ))


class CrawlStopped(Exception):
    """The server asked the crawler to slow down or stop."""


class Fetcher:
    def __init__(self, delay):
        self.delay = delay
        self.previous = 0
        self.robots = RobotFileParser()
        try:
            body, _, _ = self.fetch(urljoin(BASE, "robots.txt"), check_robots=False)
        except HTTPError as error:
            if error.code not in {404, 410}:
                raise
        else:
            self.robots.parse(body.decode("utf-8", errors="replace").splitlines())
            self.delay = max(
                self.delay, self.robots.crawl_delay(AGENT) or 0,
                self.robots.crawl_delay("*") or 0,
            )
        rate = self.robots.request_rate(AGENT) or self.robots.request_rate("*")
        if rate and rate.requests > 0:
            self.delay = max(self.delay, rate.seconds / rate.requests)

    def allowed(self, url):
        return not self.robots.mtime() or self.robots.can_fetch(AGENT, url)

    def fetch(self, url, check_robots=True):
        class NoRedirect(HTTPRedirectHandler):
            def redirect_request(self, req, fp, code, msg, headers, newurl):
                return None

        opener = build_opener(NoRedirect)
        for _ in range(6):
            if check_robots and not self.allowed(url):
                raise ValueError("Blocked by robots.txt")
            time.sleep(max(0, self.delay - (time.monotonic() - self.previous)))
            self.previous = time.monotonic()
            try:
                request = Request(url, headers={"User-Agent": AGENT})
                with opener.open(request, timeout=18) as response:
                    body = response.read(MAX_BYTES + 1)
                    if len(body) > MAX_BYTES:
                        raise ValueError("Response exceeds 8 MiB")
                    return body, response.headers.get_content_type(), url
            except HTTPError as error:
                with error:
                    if error.code in {429, 503}:
                        raise CrawlStopped(f"HTTP {error.code} at {url}") from error
                    if error.code not in {301, 302, 303, 307, 308}:
                        raise
                    target = normalize(error.headers.get("Location", ""), url)
                    if not target or target == url:
                        raise ValueError("Redirect leaves site or repeats URL") from error
                    url = target
        raise ValueError("Too many redirects")


def clean(value):
    return " ".join(value.split())


def parse_page(body, url, include_text):
    tree = html.fromstring(body, parser=html.HTMLParser(encoding="utf-8"))
    page_links = tree.xpath("//a/@href")
    content = tree.xpath("//main | //*[@id='main' or @id='primary' or @id='content']")
    if not content:
        content = tree.xpath("//body")
    root = content[0] if content else tree
    for element in root.xpath(
        ".//script | .//style | .//noscript | .//svg | .//header | .//footer | "
        ".//nav | .//form | .//aside | .//iframe"
    ):
        element.drop_tree()

    headings = []
    for element in root.xpath(".//h1 | .//h2 | .//h3 | .//h4 | .//h5 | .//h6"):
        title = clean(element.text_content())
        if title and not title.isdigit():
            headings.append(title)
    internal = []
    for target in page_links:
        if not target or target.startswith("#"):
            continue
        link = normalize(target, url)
        if link and link != url and is_page(link):
            internal.append(link)

    assets = []
    for image in root.xpath(".//img"):
        source = image.get("data-src") or image.get("src")
        if not source:
            continue
        target = urljoin(url, source)
        if urlsplit(target).scheme in {"http", "https"}:
            assets.append(target)

    title = clean(tree.xpath("string(//title)"))
    if not any(character.isalnum() for character in title):
        path = urlsplit(url).path
        title = "Home" if path == "/" else path.strip("/").split("/")[-1].replace("-", " ").title()
    result = {
        "url": url,
        "title": title,
        "headings": list(dict.fromkeys(headings)),
        "image_urls": list(dict.fromkeys(assets)),
        "internal_links": list(dict.fromkeys(internal)),
    }
    if include_text:
        blocks = root.xpath(".//p | .//li[not(.//p or .//li)] | .//blockquote[not(.//p)]")
        result["text"] = "\n\n".join(dict.fromkeys(
            value for element in blocks if (value := clean(element.text_content()))
        ))
    return result


def discover(fetcher, errors):
    pending = deque([urljoin(BASE, "sitemap.xml")])
    visited = set()
    discovered = []
    while pending and len(visited) < 30:
        sitemap = pending.popleft()
        if sitemap in visited:
            continue
        visited.add(sitemap)
        try:
            body, _, _ = fetcher.fetch(sitemap)
            root = ElementTree.fromstring(body)
        except (OSError, ValueError, ElementTree.ParseError) as error:
            errors.append({"url": sitemap, "reason": str(error)})
            continue
        locations = [
            normalize(element.text or "", sitemap)
            for element in root.findall("./*/{*}loc")
        ]
        if root.tag.split("}")[-1] == "sitemapindex":
            pending.extend(url for url in locations if url)
        else:
            discovered.extend(url for url in locations if url and is_page(url))
    return list(dict.fromkeys(discovered))


def export(output, pages, report):
    output.mkdir(parents=True, exist_ok=True)
    for name, data in (("pages.json", pages), ("crawl-report.json", report)):
        (output / name).write_text(
            json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
        )
    fields = ["url", "title", "headings", "image_urls", "internal_links"]
    if report["include_text"]:
        fields.append("text")
    with (output / "pages.csv").open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.DictWriter(file, fields)
        writer.writeheader()
        for page in pages:
            row = {key: json.dumps(value, ensure_ascii=False) if isinstance(value, list)
                   else value for key, value in page.items()}
            # Keep source strings literal when the CSV is opened in a spreadsheet.
            writer.writerow({
                key: "'" + value if value.lstrip().startswith(("=", "+", "-", "@"))
                else value for key, value in row.items()
            })


def crawl(args):
    pages = {}
    attempted = set()
    errors = []
    skipped = []
    listed = []
    pending = deque()
    stopped = None
    try:
        fetcher = Fetcher(args.delay)
        listed = discover(fetcher, errors)
        pending.extend(dict.fromkeys([BASE, *listed]))
        while pending and len(attempted) < args.max_pages:
            url = pending.popleft()
            if url in attempted or url in pages:
                continue
            if not fetcher.allowed(url):
                skipped.append(url)
                continue
            attempted.add(url)
            try:
                body, media, final_url = fetcher.fetch(url)
                if media not in {"text/html", "application/xhtml+xml"}:
                    skipped.append(url)
                    continue
                page = parse_page(body, final_url, args.include_text)
            except (OSError, ValueError) as error:
                errors.append({"url": url, "reason": str(error)})
                continue
            pages[final_url] = page
            pending.extend(link for link in page["internal_links"] if link not in attempted)
            print(f"{len(pages):>3}  {final_url}", flush=True)
    except (OSError, CrawlStopped) as error:
        stopped = str(error)
    report = {
        "source": BASE,
        "crawled_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "sitemap_urls": listed,
        "sitemap_urls_without_records": [url for url in listed if url not in pages],
        "pages_exported": len(pages),
        "attempted": len(attempted),
        "errors": errors,
        "skipped": sorted(set(skipped)),
        "remaining": sorted(set(pending) - attempted - pages.keys() - set(skipped)),
        "stopped": stopped,
        "include_text": args.include_text,
    }
    export(args.output, list(pages.values()), report)
    print(f"Exported {len(pages)} pages to {args.output}")
    if report["remaining"] or stopped or errors or report["sitemap_urls_without_records"]:
        print("See crawl-report.json for incomplete URLs or errors.")
        return 1
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path(__file__).parent / "output")
    parser.add_argument("--delay", type=float, default=1.0, help="Seconds between requests")
    parser.add_argument("--max-pages", type=int, default=100)
    parser.add_argument("--include-text", action="store_true", help="Export page paragraphs and lists")
    args = parser.parse_args()
    if not 0.5 <= args.delay < float("inf") or args.max_pages < 1:
        parser.error("--delay must be finite and at least 0.5, and --max-pages must be positive")
    return crawl(args)


if __name__ == "__main__":
    raise SystemExit(main())
