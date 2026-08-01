"""Generates the distribution/production listing pages from films.json.

Usage: python generate_listings.py

Splits films.json's distribution entries (type == "distribution", the
default when a film has no "type" key) into 3 pages -- page_distrib.html,
page_distrib2.html, page_distrib3.html -- and collects any production
entries (type == "production") onto page_prod.html, rendering all four
through template_listing.html. Entries with type == "external" (e.g. Les
Eveillees) are included in the distribution grid using their external_url
directly as the card's link, since they have no local pages_films/ page.

Also writes films_search_data.js (every film, same shape), which backs
the site-wide search field injected on every page by partials/header.js.

Re-run this any time films.json changes; it always overwrites the
previously generated listing pages, so hand-edits to page_distrib*.html
or page_prod.html will be lost on the next run -- edit films.json instead.
"""
import json
import math
import pathlib

import jinja2

ROOT = pathlib.Path(__file__).resolve().parent
FILMS_JSON = ROOT / "films.json"
DISTRIB_PAGES = ["page_distrib.html", "page_distrib2.html", "page_distrib3.html"]


def truncate_resume(text, max_len=180):
    """First ~max_len chars of a film's synopsis, cut at a word boundary,
    for the poster hover tooltip -- not a new field, just a shortened
    view of films.json's existing "resume" text."""
    if not text:
        return ""
    text = text.strip()
    if len(text) <= max_len:
        return text
    return text[:max_len].rsplit(" ", 1)[0] + " (...)"


def build_card(film):
    is_external = film.get("type") == "external"
    return {
        "titre": film["titre"],
        "director_display": film.get("realisateur") or film.get("director") or "",
        "poster_image": film["poster_image"],
        "link": film["external_url"] if is_external else f"../pages_films/page_{film['slug']}.html",
        "external": is_external,
        "resume_short": truncate_resume(film.get("resume")),
    }


def chunk_into(seq, n):
    """Split seq into n consecutive chunks, as evenly sized as possible."""
    size = math.ceil(len(seq) / n) if seq else 0
    chunks = [seq[i:i + size] for i in range(0, len(seq), size)] if size else []
    while len(chunks) < n:
        chunks.append([])
    return chunks


def main():
    with open(FILMS_JSON, encoding="utf-8") as f:
        films = json.load(f)

    distribution = [f for f in films if f.get("type", "distribution") in ("distribution", "external")]
    production = [f for f in films if f.get("type") == "production"]

    env = jinja2.Environment(
        loader=jinja2.FileSystemLoader(str(ROOT)),
        autoescape=False,
        trim_blocks=False,
        lstrip_blocks=False,
    )
    template = env.get_template("template_listing.html")

    distrib_chunks = chunk_into(distribution, 3)

    for i, page_name in enumerate(DISTRIB_PAGES):
        pagination = [
            {"num": j + 1, "href": f"../page_distrib/{DISTRIB_PAGES[j]}", "current": j == i}
            for j in range(3)
        ]
        html = template.render(
            page_type="distribution",
            page_title="Catalogue",
            active_side="distribution",
            hero_id="distribution",
            intro_text="here are all movies distributed by Flow",
            show_contact_link=False,
            pagination=pagination,
            films=[build_card(f) for f in distrib_chunks[i]],
        )
        out_path = ROOT / "page_distrib" / page_name
        out_path.write_text(html, encoding="utf-8", newline="\n")
        print(f"Wrote {out_path.relative_to(ROOT)} ({len(distrib_chunks[i])} films)")

    html = template.render(
        page_type="production",
        page_title="Shorts",
        active_side="production",
        hero_id="production",
        intro_text="here are all movies produced by Flow",
        show_contact_link=False,
        pagination=None,
        films=[build_card(f) for f in production],
    )
    out_path = ROOT / "page_prod" / "page_prod.html"
    out_path.write_text(html, encoding="utf-8", newline="\n")
    print(f"Wrote {out_path.relative_to(ROOT)} ({len(production)} films)")

    # Search data for the site-wide search field (partials/header.js):
    # every film in films.json, embedded as a JS variable rather than
    # fetched -- fetch() of a local films.json fails under file://, the
    # same CORS reason header.js/footer.js use document.write() instead of
    # fetch for the site's partials.
    search_cards = [build_card(f) for f in films]
    search_js = "window.FLOW_FILMS = " + json.dumps(search_cards, ensure_ascii=False, indent=2) + ";\n"
    out_path = ROOT / "films_search_data.js"
    out_path.write_text(search_js, encoding="utf-8", newline="\n")
    print(f"Wrote {out_path.relative_to(ROOT)} ({len(search_cards)} films)")


if __name__ == "__main__":
    main()
