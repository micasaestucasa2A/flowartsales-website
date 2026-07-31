# FLØW WEB

## État de la session (2026-07-31) — à lire avant de reprendre

**Tout ce qui suit est committé, rien en attente côté code :**
- Header centralisé (`partials/header.js`) : variantes `both`/`distrib`/`prod` (liens statiques, pages about us/contact/fiches films) et `nav` (menus déroulants Distribution → Catalogue/Line Up, Production → Shorts/In Development, clic ou survol desktop, accordéon mobile, catégorie active surlignée en jaune). Recherche de films (icône loupe + panneau, filtre titre/réalisateur) injectée par ce même header sur toutes les pages, données dans `films_search_data.js` (généré par `generate_listings.py`, pas de `fetch()` pour rester compatible `file://`).
- `films.json` + `generate_films.py` (fiches films individuelles) + `generate_listings.py` (listings Catalogue/Shorts + grille 4/2/1 colonnes) : source de vérité unique, Supernova entièrement retiré (données, listings, carrousel accueil, orphelins `page_supernova.html`/`images/supernova/` supprimés).
- Accueil : fond décoratif restauré (`body.short-page`, motif masqué <768px), carrousel remplacé par un vrai teaser vidéo (`page_accueil/teaser.mp4` + poster), bannière noire (placeholder en attente du texte réel de la cliente).
- Contrastes texte/motif décoratif vérifiés et corrigés sur les listings.

**En cours** : contenu réel des pages About Us et Contact (texte de présentation, bios, coordonnées) — voir historique de conversation pour le détail exact demandé par la cliente.

**Connu, pas encore traité** :
- "La Passante" apparaît 2 fois dans le listing Catalogue (2022 et 2023) — confirmé attendu par la cliente, pas un bug.
- Photo de Juliette/Floriane (dossier Drive fourni par la cliente) : pas encore récupérée, placeholder circulaire en attendant.

---

Site statique (HTML/CSS/JS pur, aucun build tool) pour FLØW, société de production et distribution de courts métrages. Le site est ouvert directement en local (`file://`) et/ou déployé tel quel — toute solution technique doit fonctionner dans les deux cas.

## Structure du projet

```
/                           racine — styles globaux, PDF de line-up
├── page_accueil/           accueil : carrousel des films à la une
├── page_distrib/           catalogue distribution, paginé sur 3 pages
├── page_prod/               catalogue production (1 seul film actuellement)
├── page_infos/              "about us" (page volontairement quasi vide)
├── page_contact/            contact (mailto + réseaux sociaux)
├── pages_films/              ~20 fiches films individuelles + leur CSS dédié
├── partials/                header.js / footer.js centralisés (voir plus bas)
└── images/                   assets par film, un sous-dossier par titre
```

Toutes les pages (sauf l'accueil) sont à **un niveau de profondeur** depuis la racine (`page_xxx/fichier.html` ou `pages_films/fichier.html`) : les chemins relatifs vers la racine sont donc toujours `../`.

### Rôle des pages

- **Accueil** : carrousel Bootstrap 3 (5 films à la une), liens vers Distribution/Production.
- **Distribution / Production** : listing de films (affiche, titre, année, réalisateur, court synopsis) qui renvoie vers la fiche film individuelle.
- **Fiches films** (`pages_films/page_*.html`) : titre, réalisateur, image d'illustration, affiche, synopsis, bouton "Request Screening" (mailto). Les blocs "fiche technique PDF", "prix/sélections" et "trailer" existent en structure mais sont désactivés (commentés) sur la quasi-totalité des films — ne pas les réactiver sans consigne explicite.

### Anomalies connues (ne pas "corriger" sans demander)

- `pages_films/page_purse.html` et `pages_films/page_uniques.html` sont des copies non liées de la fiche "Merguez & Olive" (probablement des templates copiés-collés jamais remplis).
- Sur 3 fiches films (`page_la_passante`, `page_loulou`, `page_rumia`), les liens distribution/production du header sont enveloppés dans un `<h1>` au lieu d'un `<p>` — rendu légèrement différent des autres pages, préservé tel quel lors de la centralisation du header (voir ci-dessous).

## Mélange Bootstrap 3 / Bootstrap 5 — voulu, ne pas unifier

- **Accueil uniquement** : Bootstrap **3.4.1** (CDN maxcdn) + jQuery **3.7.1**, nécessaire pour le carrousel (`data-ride="carousel"`, glyphicons).
- **Toutes les autres pages** : Bootstrap **5.3.2** (CDN jsdelivr), sans jQuery, sans composant JS Bootstrap réellement utilisé — la mise en page repose sur du CSS custom (flex), pas sur la grille Bootstrap.

Cette coexistence est **assumée et ne doit pas être unifiée** sauf demande explicite. Ne pas mettre à jour l'un des deux CDN isolément.

## Système header/footer centralisé (`partials/`)

Avant : header et footer étaient copiés-collés à l'identique sur ~28 pages. Maintenant, chaque page inclut un script au lieu du bloc HTML brut.

**Mécanisme** : `<script src="../partials/header.js">` / `<script src="../partials/footer.js">`, chargés de façon synchrone (pas de `async`/`defer`), qui font un `document.write()` du HTML au moment exact où le script est rencontré dans le parsing. Choisi plutôt que `fetch()` car le site est souvent ouvert en `file://`, où `fetch()` d'un fichier local échoue (CORS) — `document.write()` n'a pas cette limitation et ne provoque pas de flash de contenu manquant.

### Footer
Identique partout, aucune variante :
```html
<script src="../partials/footer.js"></script>
```

### Header — 4 variantes selon la page, via `data-variant`
Le header n'était **pas** identique sur toutes les pages à l'origine ; ces différences ont été préservées :

| variant | usage | comportement |
|---|---|---|
| `both` | about us, contact, la majorité des fiches films | liens "distribution" + "production", texte dans `<p>` |
| `both_h1` | `page_la_passante`, `page_loulou`, `page_rumia` | identique à `both` mais liens dans `<h1>` (quirk préexistant, volontairement conservé) |
| `distrib` | les 3 pages de listing distribution | seul le lien "production" à gauche, colonne droite vide |
| `prod` | la page listing production | seul le lien "distribution" à gauche, colonne droite vide |

```html
<script src="../partials/header.js" data-variant="both"></script>
```

L'accueil garde son propre header inline (logo seul, structure différente) — il n'était pas dupliqué, donc non concerné par la centralisation.

**Pour toute nouvelle page** : reprendre l'un de ces 4 include selon la position de la page dans le site, plutôt que recopier le HTML du header/footer.

## Charte graphique — à respecter strictement

### Couleurs
- Bleu principal : **`#063084`** (texte, liens, header, boutons)
- Blanc : fond des listings/fiches, header
- Noir : fond de l'accueil (`body { background-color: #000000 }`)
- Accent hover lien : `#7196B0`
- Dégradé footer (pages hors accueil) : `linear-gradient(white, #B7D2E6)`
- Palette de référence historique (Coolors) : `#063084 - #ffffff - #f9e701 - #d2cecb - #7196b0`

### Typographie (Google Fonts, chargées par `<link>` sur chaque page)
- **Titres / logo / liens de nav** : `"Homemade Apple", cursive` (police manuscrite)
- **Corps de texte** : `'Inclusive Sans', sans-serif` puis `'Red Rose', serif` (déclarations en cascade, la 2e l'emporte en pratique)
- Pages distrib/prod/films utilisent aussi `Raleway` par endroits (`style_distrib_prod.css`)

### Logo
- `images/flow_logo_blanc.png` : version blanche, utilisée sur fond noir (accueil)
- `images/flow_logo_bleu.png` : version bleue, utilisée sur fond blanc (toutes les autres pages, dans le header centralisé)

Toute nouvelle page ou composant doit réutiliser ces couleurs/polices/logos existants plutôt qu'en introduire de nouveaux.

## Convention de travail

1. **Mobile-first** : penser layout mobile avant desktop pour tout nouveau CSS.
2. **Une fonctionnalité à la fois** : pas de changements groupés non liés dans une même passe.
3. **Ne jamais casser le rendu desktop existant sans le signaler d'abord** — avant toute modification visuelle, décrire le changement attendu et, si un risque de régression existe sur l'existant (desktop en particulier), le signaler avant d'agir plutôt qu'après.
