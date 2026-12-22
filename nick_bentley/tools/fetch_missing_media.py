#!/usr/bin/env python3
"""Look for the blog's missing pictures and PDFs in the Wayback Machine.

Run it from anywhere:   python fetch_missing_media.py
It needs Python 3.8 or later and nothing else. Whatever it finds is saved in
the images folder, and the [image: ...] text in the post pages is replaced by
the picture. It can be stopped and started again: files already saved are kept.
"""
import html, json, os, re, sys, time, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARCHIVE = os.environ.get("WAYBACK", "https://web.archive.org")
PAUSE = float(os.environ.get("PAUSE", "1.5"))
MAGIC = (b"\xff\xd8", b"\x89PNG", b"GIF8", b"%PDF", b"BM", b"RIFF")


def get(url):
    """The archived file, or None when the archive has no usable copy."""
    for attempt in range(4):
        time.sleep(PAUSE)
        try:
            req = urllib.request.Request(f"{ARCHIVE}/web/2013id_/{url}", headers={"User-Agent": "blog-media-fetch"})
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            return data if data.startswith(MAGIC) else None
        except urllib.error.HTTPError as err:
            if err.code not in (429, 500, 502, 503, 504):
                return None
        except OSError:
            pass
        wait = 15 * (attempt + 1)
        print(f"    the archive is busy, waiting {wait} s")
        time.sleep(wait)
    raise ConnectionError(url)


def put_in_page(item, filename):
    key = html.escape(item["folder"] + "/" + item["name"])
    src = "../images/" + filename
    name = html.escape(item["name"])
    if item["kind"] == "image":
        new = f'<img src="{src}" alt="{name}" loading="lazy">'
    else:
        new = f'<a href="{src}">{name}</a>'
    pattern = re.compile(r'<span class="lost" data-media="' + re.escape(key) + r'">.*?</span>', re.S)
    for post in item["posts"]:
        path = os.path.join(ROOT, "posts", post)
        with open(path, encoding="utf-8", newline="") as f:
            text = f.read()
        changed = pattern.sub(lambda m: new, text)
        if changed != text:
            with open(path, "w", encoding="utf-8", newline="") as f:
                f.write(changed)


def main():
    with open(os.path.join(ROOT, "tools", "missing_media.json"), encoding="utf-8") as f:
        items = json.load(f)
    folder = os.path.join(ROOT, "images")
    os.makedirs(folder, exist_ok=True)
    found, missing, unreachable = 0, [], []
    for n, item in enumerate(items, 1):
        filename = item["folder"][-8:] + "_" + re.sub(r"[^\w.\-]", "_", item["name"])
        path = os.path.join(folder, filename)
        ok = os.path.exists(path)
        if not ok:
            try:
                for url in item["urls"]:
                    data = get(url)
                    if data:
                        with open(path, "wb") as f:
                            f.write(data)
                        ok = True
                        break
            except ConnectionError:
                unreachable.append(item["name"])
                print(f"[{n}/{len(items)}] {item['name']}: could not reach the archive")
                if len(unreachable) >= 3 and not found and not missing:
                    sys.exit("The Wayback Machine cannot be reached. Please try again later.")
                continue
        if ok:
            found += 1
            put_in_page(item, filename)
        else:
            missing.append(item["name"])
        print(f"[{n}/{len(items)}] {item['name']}: {'found' if ok else 'not in the archive'}")
    print(f"\nFound {found} of {len(items)}.")
    if missing:
        print("Not in the archive: " + ", ".join(missing))
    if unreachable:
        print("Not checked, run this again: " + ", ".join(unreachable))


if __name__ == "__main__":
    main()
