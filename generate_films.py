"""Generates pages_films/page_<slug>.html for every film in films.json.

Usage: python generate_films.py

Reads films.json (one object per film) and renders each one through
template_film_distribution.html or template_film_production.html
(pages_films/), depending on the film's "type". Entries with
type == "external" (no page hosted on this site, e.g. a film whose only
link is an external site) are skipped -- there is nothing to generate.

Re-run this any time films.json changes; it always overwrites the
previously generated pages, so hand-edits to a generated page_*.html
file will be lost on the next run -- edit films.json instead.
"""
import json
import pathlib

import jinja2

ROOT = pathlib.Path(__file__).resolve().parent
FILMS_JSON = ROOT / "films.json"
TEMPLATES_DIR = ROOT / "pages_films"
OUTPUT_DIR = ROOT / "pages_films"

TEMPLATE_BY_TYPE = {
    "distribution": "template_film_distribution.html",
    "production": "template_film_production.html",
}


def main():
    with open(FILMS_JSON, encoding="utf-8") as f:
        films = json.load(f)

    env = jinja2.Environment(
        loader=jinja2.FileSystemLoader(str(TEMPLATES_DIR)),
        autoescape=False,
        trim_blocks=False,
        lstrip_blocks=False,
    )

    generated = []
    skipped = []

    for film in films:
        film_type = film.get("type", "distribution")

        if film_type == "external":
            skipped.append((film["titre"], "type=external, no local page"))
            continue

        template_name = TEMPLATE_BY_TYPE.get(film_type)
        if template_name is None:
            skipped.append((film["titre"], f"unknown type={film_type!r}"))
            continue

        slug = film.get("slug")
        if not slug:
            skipped.append((film["titre"], "no slug"))
            continue

        template = env.get_template(template_name)
        html = template.render(**film)

        out_path = OUTPUT_DIR / f"page_{slug}.html"
        out_path.write_text(html, encoding="utf-8", newline="\n")
        generated.append((film["titre"], out_path.relative_to(ROOT)))

    print(f"Generated {len(generated)} page(s):")
    for titre, path in generated:
        print(f"  {path}  <-  {titre}")

    if skipped:
        print(f"\nSkipped {len(skipped)} entry(ies):")
        for titre, reason in skipped:
            print(f"  {titre}: {reason}")


if __name__ == "__main__":
    main()
