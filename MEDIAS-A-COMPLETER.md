# Médias à compléter

Ce document liste ce qui est encore affiché en "placeholder" (contenu provisoire) sur le site, et explique comment le remplacer par le vrai contenu.

**Pour les 2 éléments ci-dessous, il suffit de déposer un fichier au bon endroit, avec le bon nom : le site l'affichera automatiquement, sans rien modifier d'autre**, sauf mention contraire.

Tous les chemins ci-dessous partent de la racine du projet (le dossier `flowartsales-website`).

*(Le PDF "Line up" et les photos de l'équipe sur la page About Us sont déjà réglés définitivement — plus rien à faire sur ces deux points. Leur fonctionnement est rappelé plus bas pour référence si un remplacement est nécessaire un jour.)*

---

## 1. Bannière noire de la page d'accueil

**Où déposer l'image :** `images/banniere_accueil.jpg`

**Comment faire :** dépose une image nommée exactement `banniere_accueil.jpg` dans le dossier `images` à la racine du projet.

**Format attendu :** JPG, une image large et peu haute (forme "bannière", par exemple 1600 x 100 px ou proche). L'image remplira automatiquement tout le bandeau et sera recadrée/centrée si ses proportions ne correspondent pas exactement — pas besoin d'un cadrage parfait.

**Résultat :** dès que le fichier existe à cet emplacement avec ce nom exact, il apparaît automatiquement en fond du bandeau noir, sans rien modifier au code.

**Remarque :** le texte "Banner placeholder — replace with real content" restera affiché par-dessus l'image tant que tu ne l'auras pas retiré. Pour le retirer une fois l'image en place, ouvre le fichier `page_accueil/page_accueil.html` dans un éditeur de texte, trouve cette ligne :
```html
<p>Banner placeholder &mdash; replace with real content</p>
```
et remplace-la par ton propre texte (ou une ligne vide `<p></p>` si tu ne veux aucun texte par-dessus l'image).

---

## 2. Mentions légales (page Contact)

**Où éditer :** ouvre le fichier `page_contact/page_contact.html` dans un éditeur de texte.

**Comment faire :** trouve cette ligne (tout en bas du fichier, section "Legal notice") :
```html
<p>Mentions légales à venir.</p>
```
et remplace le texte entre `<p>` et `</p>` par le texte réel des mentions légales fourni par la cliente. Si le texte fait plusieurs paragraphes, répète la balise pour chacun, par exemple :
```html
<p>Premier paragraphe des mentions légales.</p>
<p>Deuxième paragraphe des mentions légales.</p>
```

**Résultat :** visible immédiatement en rechargeant la page, aucune autre manipulation nécessaire.

---

## Pour référence : comment marche le PDF "Line up"

Le PDF affiché sur la page Line Up (`images/line-up-flow-art-sales.pdf`) fonctionne sur le même principe "plug and play" **pour un simple remplacement par une nouvelle version** : dépose le nouveau fichier dans le dossier `images` à la racine du projet en le renommant exactement `line-up-flow-art-sales.pdf` (copie-colle ce nom pour être sûr de ne pas te tromper), à la place de l'ancien. Le lien sur la page Line Up pointe déjà vers ce nom de fichier, donc rien d'autre à faire. Évite les fichiers de plus de 20-30 Mo pour que la consultation reste rapide pour les visiteurs.

**Cas particulier :** si le PDF n'existe pas du tout (aucun fichier à cet emplacement) ou si tu le supprimes, le lien de téléchargement disparaît automatiquement de la page Line Up — mais seulement après avoir relancé la commande `python generate_listings.py` (voir `AJOUTER-UN-FILM.md`) dans un terminal, à la racine du projet. Autrement dit : remplacer un PDF existant par un autre = automatique ; faire apparaître ou disparaître complètement le lien (parce qu'il n'y avait pas de PDF avant, ou parce que tu viens de le supprimer) = il faut relancer cette commande une fois.

## Pour référence : comment marche les photos de l'équipe (About Us)

Chaque bio a sa propre photo, remplaçable indépendamment sur le même principe : `images/photo_juliette.jpg` pour la photo de Juliette, `images/photo_floriane.jpg` pour celle de Floriane. Dépose une nouvelle image carrée (500 x 500 px minimum, visage centré) sous le nom exact correspondant, dans le dossier `images` à la racine du projet, à la place de l'ancienne — elle apparaît automatiquement, recadrée en cercle, sans rien modifier au code.

---

## Besoin d'aide ?

Si un fichier ne s'affiche pas après l'avoir déposé au bon endroit avec le bon nom, vérifie que :
- le nom du fichier est exactement celui indiqué ci-dessus (attention aux majuscules/minuscules, et à ne pas laisser d'espace en trop) ;
- le fichier est bien au format indiqué (JPG pour les images, PDF pour le line-up) ;
- la page a bien été rechargée dans le navigateur après le dépôt du fichier (parfois le navigateur garde une ancienne version en mémoire — un rechargement forcé, ou vider le cache, résout ça).
