# FLØW WEB

## État de la session (2026-08-02) — à lire avant de reprendre

**Tout ce qui suit est committé, rien en attente côté code :**
- Header centralisé (`partials/header.js`) : variante `both` (liens statiques, fiches films) et `nav` (menus déroulants, accordéon mobile, catégorie active surlignée en jaune) — Distribution : Line Up puis Catalog (dans cet ordre) ; Production : Shorts puis In development. Recherche de films (icône loupe + panneau, filtre titre/réalisateur) injectée par ce même header sur toutes les pages, données dans `films_search_data.js` (généré par `generate_listings.py`, pas de `fetch()` pour rester compatible `file://`).
- `films.json` + `generate_films.py` (fiches films individuelles) + `generate_listings.py` : source de vérité unique, 22 films actuellement. Chaque film a un champ `section` (`"Catalog"` / `"Line Up"` / `"Shorts"` / `"In Dev"`) qui dit sur quelle grille il apparaît — les 4 pages (Catalog paginé sur 3, Line Up/Shorts/In development sur 1 seule chacune) sont générées par le même mécanisme (`template_listing.html`). Line Up affiche en plus un lien PDF surligné en jaune, conditionnel : visible seulement si `images/line-up-flow-art-sales.pdf` existe au moment où `generate_listings.py` tourne. Voir `AJOUTER-UN-FILM.md` (racine) pour la marche à suivre non-technique (ajout/suppression/déplacement d'un film, bannière d'accueil).
- Accueil, About Us, Contact : contenu réel en place (vrai teaser vidéo, bios Juliette/Floriane avec photos définitives, formulaire de contact fonctionnel avec validation). Les 3 pages tiennent dans un seul écran sans scroll de page (header/footer toujours visibles) sur desktop et mobile ; sur About Us et Contact, si le contenu ne rentre pas, c'est la zone de contenu qui scrolle en interne, pas la page (testé sur téléphone).
- Bannière d'actualité de l'accueil : conditionnelle, pilotée par `page_accueil/banniere.js` (texte vide = bannière et son espace disparaissent entièrement). Texte actuel : "New look, same Fløw."
- Catalog/Shorts (et Line Up/In Dev une fois peuplées) : info-bulle synopsis au survol souris sur chaque affiche (désactivée sur tactile).
- `MEDIAS-A-COMPLETER.md` (racine) : ce qui reste en placeholder pour la cliente (bannière, mentions légales) et comment le remplacer, en langage non-technique.
- Contrastes texte/motif décoratif vérifiés et corrigés sur les listings.

**Connu, pas encore traité** :
- "La Passante" apparaît 2 fois dans le catalogue (2022 et 2023) — confirmé attendu par la cliente, pas un bug.
- Mentions légales (page Contact) et bannière noire de l'accueil (l'image de fond, pas le texte) : pas encore fournies par la cliente, voir `MEDIAS-A-COMPLETER.md`.
- Aucun film `type: "production"` actuellement dans `films.json` — Shorts/In Dev et une éventuelle fiche film production n'ont donc pas pu être vérifiés avec du contenu réel lors du dernier audit.
- Line Up et In Dev sont vides pour l'instant (aucun film avec `section: "Line Up"` ou `"In Dev"`) — comportement volontaire, pas un bug.

---

Site statique (HTML/CSS/JS pur, aucun build tool) pour FLØW, société de production et distribution de courts métrages. Le site est ouvert directement en local (`file://`) et/ou déployé tel quel — toute solution technique doit fonctionner dans les deux cas.

## Structure du projet

```
/                           racine — styles globaux, films.json, scripts de generation
├── page_accueil/           accueil : teaser video, banniere d'actualite conditionnelle
├── page_distrib/           Catalog (grille, paginée sur 3 pages) + Line Up (grille + PDF conditionnel)
├── page_prod/               Shorts (grille) + In development (grille)
├── page_infos/              "about us" (texte + bios Juliette/Floriane)
├── page_contact/            contact (formulaire mailto + réseaux sociaux)
├── pages_films/              fiches films individuelles (générées) + leur CSS dédié
├── partials/                header.js / footer.js centralisés (voir plus bas)
└── images/                   assets par film (un sous-dossier par titre) + PDF Line Up
```

Toutes les pages (sauf l'accueil) sont à **un niveau de profondeur** depuis la racine (`page_xxx/fichier.html` ou `pages_films/fichier.html`) : les chemins relatifs vers la racine sont donc toujours `../`.

### Rôle des pages

- **Accueil** : teaser vidéo, bannière d'actualité conditionnelle, liens vers Distribution/Production.
- **Distribution / Production** : 4 grilles de films (Catalog, Line Up, Shorts, In development — affiche, titre, réalisateur, info-bulle synopsis au survol) qui renvoient vers la fiche film individuelle, toutes générées depuis `films.json` selon le champ `section` de chaque film. Line Up affiche en plus, conditionnellement, un lien vers le PDF téléchargeable.
- **Fiches films** (`pages_films/page_*.html`) : titre, réalisateur, image d'illustration, affiche, synopsis, bouton "Request Screening" (mailto). Les blocs "fiche technique PDF", "prix/sélections" et "trailer" existent en structure mais sont désactivés (commentés) sur la quasi-totalité des films — ne pas les réactiver sans consigne explicite.

### Anomalies historiques, désormais résolues

Les deux anomalies suivantes étaient documentées ici avant la migration vers `films.json`/`generate_films.py` et ne s'appliquent plus (vérifié lors de l'audit du 2026-08-01) — laissé en note au cas où une régression réapparaîtrait :
- ~~`page_purse.html` copie non liée de "Merguez & Olive"~~ : c'est maintenant la vraie fiche générée du film "La Pursé" (`slug: "purse"`), correctement liée depuis Catalog.
- ~~liens header dans un `<h1>` sur 3 fiches films (`both_h1`)~~ : ces 3 pages utilisent maintenant `data-variant="both"` comme les autres ; `header.js` alias encore `both_h1` vers `both` par sécurité mais plus aucune page ne s'en sert.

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

### Header — 2 variantes réellement utilisées, via `data-variant`

| variant | usage | comportement |
|---|---|---|
| `both` | toutes les fiches films | liens "distribution" + "production" statiques, texte dans `<p>` |
| `nav` | accueil, les 4 grilles (Catalog/Line Up/Shorts/In development), about us, contact | menus déroulants (Distribution : Line Up puis Catalog ; Production : Shorts puis In development), au survol desktop ou accordéon mobile, catégorie active surlignée en jaune via `data-active` |

`header.js` définit aussi `both_h1`, `distrib` et `prod`, mais **plus aucune page ne s'en sert** (vérifié par grep) — laissés en place par sécurité/rétrocompatibilité, pas à réactiver sans consigne explicite. `both_h1` était un alias vers `both` pour 3 fiches films ; `distrib`/`prod` affichaient un seul lien statique + colonne vide, utilisés par les listings avant leur passage à `nav`.

```html
<script src="../partials/header.js" data-variant="both"></script>
```

L'accueil garde son propre header inline (logo seul, structure différente) — il n'était pas dupliqué, donc non concerné par la centralisation.

**Pour toute nouvelle page** : reprendre `both` ou `nav` selon la position de la page dans le site, plutôt que recopier le HTML du header/footer.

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
