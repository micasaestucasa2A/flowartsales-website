# Ajouter ou supprimer un film / changer la bannière

Ce guide explique comment gérer soi-même le contenu du site, sans avoir besoin de savoir coder. Tout part d'un seul fichier, **`films.json`**, à la racine du projet : c'est la liste de tous les films du site. Le site (fiches films, les 4 grilles Catalog/Line Up/Shorts/In development, recherche) est ensuite généré automatiquement à partir de ce fichier.

Pour toutes les étapes ci-dessous, tu auras besoin :
- d'un éditeur de texte simple (le Bloc-notes Windows fonctionne, mais [Notepad++](https://notepad-plus-plus.org/) ou [VS Code](https://code.visualstudio.com/) affichent le texte en couleur et évitent des erreurs — recommandé) ;
- d'un terminal pour lancer deux commandes (voir étape "Régénère le site" plus bas).

---

## 1. Ajouter un nouveau film

### Étape 1 — prépare les images

Crée un nouveau dossier dans `images/`, nommé d'après le film (sans espaces ni accents, par exemple `images/montitre/`). Dépose-y au moins deux images :
- **l'affiche** du film (le poster), par exemple `montitre_affiche.jpg`
- **une photo d'illustration** (une image du film, utilisée en haut de sa fiche), par exemple `montitre_still.jpg`

Le format et la taille exacte n'ont pas d'importance particulière (JPG ou PNG, taille raisonnable pour le web — quelques centaines de Ko à 2-3 Mo).

### Étape 2 — ouvre `films.json`

C'est une liste `[ ... ]` où chaque film est un bloc entre accolades `{ ... }`, séparé du suivant par une virgule. Repère le tout dernier bloc du fichier (juste avant le `]` final) : c'est là qu'il faut ajouter le nouveau film, **juste après**.

### Étape 3 — copie-colle ce modèle

Colle ce bloc juste après le dernier film existant (n'oublie pas d'ajouter une virgule `,` après le `}` du film qui était précédemment le dernier, puisqu'il n'est plus le dernier de la liste) :

```json
  {
    "id": 23,
    "section": "Catalog",
    "titre": "Mon Titre",
    "realisateur": "Prénom Nom",
    "poster_image": "images/montitre/montitre_affiche.jpg",
    "illustration_image": "images/montitre/montitre_still.jpg",
    "resume": "Le synopsis du film, en anglais, en un ou deux paragraphes.",
    "director": "Prénom Nom",
    "production": "",
    "cast": "",
    "genre": "",
    "duration": "",
    "language": "",
    "year": null,
    "awards": [],
    "ou_voir": [],
    "photos": [],
    "technical_pdf": null,
    "slug": "montitre"
  }
```

**Champs à remplir obligatoirement :**

| Champ | Ce que c'est |
|---|---|
| `id` | Un numéro pas encore utilisé par un autre film (prends le plus grand numéro existant + 1 — actuellement le plus grand est 22, donc utilise 23) |
| `section` | La page où le film doit apparaître — voir juste en dessous comment choisir |
| `titre` | Le titre du film, tel qu'il doit s'afficher |
| `realisateur` et `director` | Le nom du/de la réalisateur(-ice) — remplis les deux avec la même valeur |
| `poster_image` | Le chemin exact vers l'affiche déposée à l'étape 1 |
| `illustration_image` | Le chemin exact vers la photo d'illustration déposée à l'étape 1 |
| `resume` | Le synopsis (texte du site en anglais) |
| `slug` | Une version courte du titre, en minuscules, sans espaces ni accents (sert à nommer la page du film, ex. `montitre` → `page_montitre.html`) |

**Comment choisir la `section`** — c'est exactement l'une de ces 4 valeurs (recopie-la bien telle quelle, avec les majuscules) :

| Valeur de `section` | Le film apparaît sur... |
|---|---|
| `"Catalog"` | Distribution → Catalog (la grille principale des films distribués) |
| `"Line Up"` | Distribution → Line Up |
| `"Shorts"` | Production → Shorts (la grille principale des films produits) |
| `"In Dev"` | Production → In development |

Un film "distribution" (les cas les plus courants) va dans `"Catalog"` ou `"Line Up"` ; un film "production" va dans `"Shorts"` ou `"In Dev"`. Dans le doute, utilise `"Catalog"` ou `"Shorts"` — c'est là que vont la plupart des films.

**Champs facultatifs** (laisse-les tels quels — `""`, `null` ou `[]` — si tu n'as pas l'info ; ils n'apparaîtront simplement pas sur la fiche du film) : `production`, `cast`, `genre`, `duration` (ex. `"20 min"`), `language`, `year` (ex. `2026`, sans guillemets), `awards` (une liste de textes, ex. `["Prix du jury - Festival X"]`), `technical_pdf`.

**Attention aux erreurs les plus fréquentes** dans ce type de fichier (format "JSON") :
- chaque `"clé"` et chaque texte doit être entre guillemets droits `"..."` (pas de guillemets typographiques `“…”`) ;
- une virgule `,` entre chaque champ, mais **pas de virgule après le tout dernier champ** d'un bloc ;
- une virgule `,` entre deux blocs de films, mais **pas de virgule après le tout dernier film de la liste** ;
- les accolades `{ }` et crochets `[ ]` doivent bien s'équilibrer (autant d'ouvrants que de fermants).

Si le site ne se régénère pas à l'étape suivante (erreur affichée dans le terminal), c'est presque toujours une virgule oubliée ou en trop à cet endroit.

### Étape 4 — régénère le site

Sauvegarde `films.json`, puis ouvre un terminal dans le dossier du projet et lance ces deux commandes, l'une après l'autre :

```bash
python generate_films.py
```
```bash
python generate_listings.py
```

La première crée la fiche du nouveau film (`pages_films/page_montitre.html`). La seconde met à jour les 4 grilles (Catalog, Line Up, Shorts, In development) et la recherche du site pour qu'il y apparaisse. **Les deux sont nécessaires** — la première seule ne suffit pas, le film resterait invisible dans les grilles et la recherche.

### Étape 5 — vérifie

Ouvre le site (localement ou en ligne une fois déployé) et vérifie que le film apparaît bien sur la page correspondant à la `section` choisie, que sa fiche s'affiche correctement, et que la recherche le trouve.

---

## 2. Supprimer un film

1. Ouvre `films.json`, repère le bloc `{ ... }` du film à supprimer, et supprime-le entièrement (de son `{` à son `}` inclus). Vérifie les virgules autour : si tu supprimes le dernier film de la liste, retire aussi la virgule qui suivait le film juste avant lui ; sinon, laisse une seule virgule entre les deux blocs restants.
2. Relance les deux commandes de l'étape 4 ci-dessus (`generate_films.py` puis `generate_listings.py`).
3. **Supprime aussi manuellement** le fichier `pages_films/page_<slug>.html` du film (le `<slug>` est la valeur qu'il avait dans `films.json`) : les deux scripts ne suppriment jamais de fichiers automatiquement, donc sans cette étape, la fiche du film resterait accessible par lien direct même si elle n'apparaît plus nulle part sur le site.
4. Tu peux aussi supprimer son dossier `images/<nom-du-film>/` si tu ne veux plus garder ses images — ce n'est pas obligatoire.

---

## 3. Déplacer un film d'une page à l'autre (ex. de Line Up vers Catalog)

Ouvre `films.json`, trouve le film concerné, change la valeur de son champ `section` (voir le tableau de l'étape 1) puis relance les deux commandes de l'étape 4 ci-dessus. Rien d'autre à faire — le film disparaît de son ancienne page et apparaît sur la nouvelle.

---

## 4. Changer (ou vider) la bannière d'actualité de l'accueil

La bannière noire tout en haut de la page d'accueil est pilotée par un seul fichier : **`page_accueil/banniere.js`**.

1. Ouvre ce fichier avec ton éditeur de texte.
2. Modifie le texte entre guillemets sur la dernière ligne :
   ```js
   window.FLOW_BANNER_TEXT = "Ton nouveau texte ici";
   ```
3. Pour faire disparaître complètement la bannière (elle n'occupera plus aucun espace sur la page), laisse les guillemets vides :
   ```js
   window.FLOW_BANNER_TEXT = "";
   ```
4. Sauvegarde le fichier et recharge la page d'accueil — aucune commande à relancer, le changement est immédiat.

---

## 5. À savoir : limite du formulaire de contact

Le formulaire de la page Contact n'envoie pas le message lui-même : le site étant "statique" (sans serveur derrière), il ouvre simplement le logiciel de messagerie du visiteur (Outlook, Mail, Gmail installé en application, etc.) avec un email déjà pré-rempli, que le visiteur n'a plus qu'à envoyer.

**Ça veut dire que si le visiteur n'a pas de logiciel de messagerie configuré sur son appareil** (assez courant sur ordinateur, notamment s'il utilise uniquement une messagerie web comme Gmail dans son navigateur), **rien de visible ne se passe** quand il clique sur "Send" : aucune fenêtre ne s'ouvre, aucun message d'erreur, silence total. Le visiteur peut avoir l'impression que le formulaire ne fonctionne pas, alors que c'est simplement qu'aucune messagerie n'est disponible pour prendre le relais.

Les adresses email (`juliette@flowartsales.com`, `floriane@flowartsales.com`, `contact@flowartsales.com`) restent aussi affichées en clair juste à côté du formulaire, sur la page Contact : c'est la solution de secours pour un visiteur dans ce cas, pense à les garder visibles.
