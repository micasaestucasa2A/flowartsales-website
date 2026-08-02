# FLØW WEB

## État de la session (2026-08-01) — à lire avant de reprendre

**Tout ce qui suit est committé, rien en attente côté code :**
- Header centralisé (`partials/header.js`) : variantes `both`/`distrib`/`prod` (liens statiques, pages about us/contact/fiches films) et `nav` (menus déroulants Distribution → Catalogue/Line Up, Production → Shorts/In Development, clic ou survol desktop, accordéon mobile, catégorie active surlignée en jaune). Recherche de films (icône loupe + panneau, filtre titre/réalisateur) injectée par ce même header sur toutes les pages, données dans `films_search_data.js` (généré par `generate_listings.py`, pas de `fetch()` pour rester compatible `file://`).
- `films.json` + `generate_films.py` (fiches films individuelles) + `generate_listings.py` (listings Catalogue/Shorts + grille 4/2/1 colonnes) : source de vérité unique, 22 films actuellement. Supernova entièrement retiré. Voir `AJOUTER-UN-FILM.md` (racine) pour la marche à suivre non-technique (ajout/suppression d'un film, bannière d'accueil).
- Accueil, About Us, Contact : contenu réel en place (vrai teaser vidéo, bios Juliette/Floriane avec photos définitives, formulaire de contact fonctionnel avec validation). Les 3 pages tiennent dans un seul écran sans scroll de page (header/footer toujours visibles) sur desktop et mobile ; sur About Us et Contact, si le contenu ne rentre pas, c'est la zone de contenu qui scrolle en interne, pas la page (testé sur téléphone).
- Bannière d'actualité de l'accueil : conditionnelle, pilotée par `page_accueil/banniere.js` (texte vide = bannière et son espace disparaissent entièrement).
- Line Up : vrai PDF (compressé 266 Mo → 16 Mo), lien surligné en jaune `#F9E701`. Catalogue/Shorts : info-bulle synopsis au survol souris sur chaque affiche (désactivée sur tactile).
- `MEDIAS-A-COMPLETER.md` (racine) : ce qui reste en placeholder pour la cliente (bannière, mentions légales) et comment le remplacer, en langage non-technique.
- Contrastes texte/motif décoratif vérifiés et corrigés sur les listings.

**Connu, pas encore traité** :
- "La Passante" apparaît 2 fois dans le listing Catalogue (2022 et 2023) — confirmé attendu par la cliente, pas un bug.
- Mentions légales (page Contact) et bannière noire de l'accueil : texte définitif pas encore fourni par la cliente, voir `MEDIAS-A-COMPLETER.md`.
- Aucun film `type: "production"` actuellement dans `films.json` — Shorts et une éventuelle fiche film production n'ont donc pas pu être vérifiés avec du contenu réel lors du dernier audit.

---

Site statique (HTML/CSS/JS pur, aucun build tool) pour FLØW, société de production et distribution de courts métrages. Le site est ouvert directement en local (`file://`) et/ou déployé tel quel — toute solution technique doit fonctionner dans les deux cas.

## Structure du projet

```
/                           racine — styles globaux, films.json, scripts de generation
├── page_accueil/           accueil : teaser video, banniere d'actualite conditionnelle
├── page_distrib/           catalogue distribution (paginé sur 3 pages) + Line Up (PDF)
├── page_prod/               catalogue production (Shorts, In Development)
├── page_infos/              "about us" (texte + bios Juliette/Floriane)
├── page_contact/            contact (formulaire mailto + réseaux sociaux)
├── pages_films/              fiches films individuelles (générées) + leur CSS dédié
├── partials/                header.js / footer.js centralisés (voir plus bas)
└── images/                   assets par film (un sous-dossier par titre) + PDF Line Up
```

Toutes les pages (sauf l'accueil) sont à **un niveau de profondeur** depuis la racine (`page_xxx/fichier.html` ou `pages_films/fichier.html`) : les chemins relatifs vers la racine sont donc toujours `../`.

### Rôle des pages

- **Accueil** : teaser vidéo, bannière d'actualité conditionnelle, liens vers Distribution/Production.
- **Distribution / Production** : listing de films (affiche, titre, réalisateur, info-bulle synopsis au survol) qui renvoie vers la fiche film individuelle ; Line Up (PDF téléchargeable) et In Development (placeholder) à part.
- **Fiches films** (`pages_films/page_*.html`) : titre, réalisateur, image d'illustration, affiche, synopsis, bouton "Request Screening" (mailto). Les blocs "fiche technique PDF", "prix/sélections" et "trailer" existent en structure mais sont désactivés (commentés) sur la quasi-totalité des films — ne pas les réactiver sans consigne explicite.

### Anomalies historiques, désormais résolues

Les deux anomalies suivantes étaient documentées ici avant la migration vers `films.json`/`generate_films.py` et ne s'appliquent plus (vérifié lors de l'audit du 2026-08-01) — laissé en note au cas où une régression réapparaîtrait :
- ~~`page_purse.html` copie non liée de "Merguez & Olive"~~ : c'est maintenant la vraie fiche générée du film "La Pursé" (`slug: "purse"`), correctement liée depuis le Catalogue.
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

### Header — 5 variantes selon la page, via `data-variant`
Le header n'était **pas** identique sur toutes les pages à l'origine ; ces différences ont été préservées :

| variant | usage | comportement |
|---|---|---|
| `both` | toutes les fiches films | liens "distribution" + "production" statiques, texte dans `<p>` |
| `nav` | accueil, Catalogue/Line Up, Shorts/In Development, about us, contact | menus déroulants (Catalogue/Line Up, Shorts/In Development au survol desktop ou accordéon mobile), catégorie active surlignée en jaune via `data-active` |
| `distrib` | les 3 pages de listing distribution | seul le lien "production" à gauche, colonne droite vide |
| `prod` | la page listing production | seul le lien "distribution" à gauche, colonne droite vide |

(`both_h1` existe encore dans `header.js`, alias vers `both`, mais plus aucune page ne l'utilise — voir "Anomalies historiques" ci-dessus. About us et contact utilisaient `both` à l'origine -- passées à `nav` pour la cohérence avec le reste du site, sans `data-active` puisqu'elles n'appartiennent ni à distribution ni à production.)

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
