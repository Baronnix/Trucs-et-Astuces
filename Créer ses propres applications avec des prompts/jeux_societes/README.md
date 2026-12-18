# La Ludothèque

Application web statique en français pour gérer une bibliothèque personnelle de jeux de société.

## Utilisation

Ouvrir `index.html` dans un navigateur moderne. Aucun serveur, installation ou accès réseau n'est nécessaire. Pour Home Assistant, copier les fichiers de l'application dans un sous-dossier de `www` puis ouvrir le chemin statique correspondant.

Les données sont enregistrées dans le `LocalStorage` du navigateur. Les sauvegardes JSON permettent de les déplacer ou de les restaurer. Pensez à exporter régulièrement une copie : vider les données du navigateur efface également la bibliothèque locale.

Le fichier `bibliotheque-jeux-2026-12-17.json` est une sauvegarde préremplie avec 49 jeux. Pour la charger, utilisez « Importer un JSON » dans l'application puis choisissez le mode de fusion ou de remplacement. Les âges maximum à 99 ans signifient qu'aucune limite supérieure n'est indiquée; les fourchettes de durée sont des estimations usuelles et peuvent varier selon l'édition. Les noms « Anabi », « Carcasse », « Cold Express » et « Duel » ont été interprétés comme Hanabi, Carcassonne, Colt Express et 7 Wonders Duel.

Les catégories dans les filtres et dans les formulaires d'ajout/modification sont des menus déroulants à cases : cliquez sur les choix pour les activer ou les désactiver, sans touche Ctrl. Chaque menu propose aussi « Tout sélectionner » et « Tout désélectionner ».

## Fichiers

- `index.html` : structure et formulaires.
- `style.css` : thème sombre, responsive et animations.
- `app.js` : bibliothèque, filtres, catégories, import/export et persistance.
- `data.js` : configuration du stockage, version du format et catégories initiales.

## Sauvegarde JSON

Le format d'export utilise `version: 1`, une liste `games` et les trois référentiels sous `categories` (`genres`, `mechanics`, `themes`). Les champs numériques inconnus sont représentés par `null`. L'import valide l'ensemble du fichier avant de modifier les données et propose le remplacement ou la fusion par identifiant.
