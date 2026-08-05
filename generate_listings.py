"""Generates the 4 film-grid listing pages from films.json.

Usage: python generate_listings.py

Each film in films.json has a "section" field ("Catalog", "Line Up",
"Shorts", or "In Dev") saying which of the 4 grid pages it belongs on --
see SECTIONS below for the exact page each one maps to. Entries with
type == "external" (e.g. Les Eveillees) use their external_url directly
as the card's link, since they have no local pages_films/ page.

Catalog is the only section split across multiple pages (3, to match
its existing pagination); the other three are always a single page,
even once they have films.

Line Up also gets one extra, independent thing: a highlighted link to
the downloadable line-up PDF, shown only if that file actually exists
at PDF_PATH. Delete/replace that file and re-run this script to update
the page -- see MEDIAS-A-COMPLETER.md.

Also writes films_search_data.js (every film, same shape), which backs
the site-wide search field injected on every page by partials/header.js.

Re-run this any time films.json changes; it always overwrites the
previously generated listing pages, so hand-edits to page_distrib*.html,
page_lineup.html, page_prod.html or page_indevelopment.html will be
lost on the next run -- edit films.json instead.
"""
import json
import math
import pathlib

import jinja2

ROOT = pathlib.Path(__file__).resolve().parent
FILMS_JSON = ROOT / "films.json"
PDF_PATH = ROOT / "images" / "line-up-flow-art-sales.pdf"
PDF_HREF = "../images/line-up-flow-art-sales.pdf"

SECTIONS = [
    {
        "key": "Catalog",
        "page_type": "distribution",
        "page_title": "Catalog",
        "active_side": "distribution",
        "hero_id": "distribution",
        "intro_text": "here are all movies distributed by Flow",
        "out_dir": "page_distrib",
        "pages": ["page_distrib.html", "page_distrib2.html", "page_distrib3.html"],
        "pdf": False,
    },
    {
        "key": "Line Up",
        "page_type": "distribution",
        "page_title": "Line Up",
        "active_side": "distribution",
        "hero_id": "distribution",
        "intro_text": "here is our full line-up",
        "out_dir": "page_distrib",
        "pages": ["page_lineup.html"],
        "pdf": True,
    },
    {
        "key": "Shorts",
        "page_type": "production",
        "page_title": "Shorts",
        "active_side": "production",
        "hero_id": "production",
        "intro_text": "here are all movies produced by Flow",
        "out_dir": "page_prod",
        "pages": ["page_prod.html"],
        "pdf": False,
    },
    {
        "key": "In Dev",
        "page_type": "production",
        "page_title": "In development",
        "active_side": "production",
        "hero_id": "production",
        "intro_text": "here are the films currently in development",
        "out_dir": "page_prod",
        "pages": ["page_indevelopment.html"],
        "pdf": False,
    },
]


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

    env = jinja2.Environment(
        loader=jinja2.FileSystemLoader(str(ROOT)),
        autoescape=False,
        trim_blocks=False,
        lstrip_blocks=False,
    )
    template = env.get_template("template_listing.html")

    pdf_exists = PDF_PATH.exists()
    pdf_card = {"href": PDF_HREF, "label": "Fløw — Line Up 2026"} if pdf_exists else None

    for section in SECTIONS:
        section_films = [f for f in films if f.get("section") == section["key"]]
        pages = section["pages"]
        n = len(pages)
        chunks = chunk_into(section_films, n) if n > 1 else [section_films]

        for i, page_name in enumerate(pages):
            pagination = None
            if n > 1:
                pagination = [
                    {"num": j + 1, "href": f"../{section['out_dir']}/{pages[j]}", "current": j == i}
                    for j in range(n)
                ]
            html = template.render(
                page_type=section["page_type"],
                page_title=section["page_title"],
                active_side=section["active_side"],
                hero_id=section["hero_id"],
                intro_text=section["intro_text"],
                show_contact_link=len(section_films) == 0,
                pagination=pagination,
                pdf=pdf_card if section["pdf"] else None,
                films=[build_card(f) for f in chunks[i]],
            )
            out_path = ROOT / section["out_dir"] / page_name
            out_path.write_text(html, encoding="utf-8", newline="\n")
            print(f"Wrote {out_path.relative_to(ROOT)} ({len(chunks[i])} films)")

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
