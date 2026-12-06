# Reliable Fire Services web scraping project

This project collects publicly linked pages from [Reliable Fire Services](https://thereliablefireservices.com/). It starts from the WordPress sitemap and follows same-site links in the returned HTML. The local site is a searchable page index with individual page views and links to the source.

## Open the included snapshot

Extract the ZIP and open a terminal in the folder containing `index.html`. Python 3.10 or newer is required. On Windows, use `py` if the `python` command is unavailable.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/> in your browser. The viewer reads local files, so use the server command even when you have no internet connection. Press Ctrl+C in the terminal to stop the server.

## Run a fresh scrape

```powershell
python -m pip install -r requirements.txt
python scrape.py
```

To extract paragraph and list text as well, run `python scrape.py --include-text`. Each run writes the following files in `output/`. Use `--output another-folder` to keep the bundled snapshot as a separate copy.

| File | Contents |
| --- | --- |
| `pages.json` | Page URLs, titles, heading text, image URLs, and internal links. The optional text field contains paragraphs and list text. |
| `pages.csv` | The same records in spreadsheet format. Multi-value fields contain JSON arrays. |
| `crawl-report.json` | Crawl time, sitemap coverage, skipped URLs, failed requests, and URLs left in the queue. |

The scraper follows robots.txt, waits at least one second between request starts by default, and stops on HTTP 429 or 503. Use `python scrape.py --help` for settings. It reads server-rendered public HTML. Images are listed as URLs. The local viewer has no WordPress backend, remote form submissions, or account features.
