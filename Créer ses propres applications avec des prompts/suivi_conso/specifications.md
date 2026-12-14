# Cahier des charges – Application de suivi des consommations

## 1. Présentation du projet

### 1.1 Objectif

Développer une application web autonome permettant de suivre dans le temps les consommations de différentes ressources d'un logement ou d'un bâtiment.

L'application doit permettre de saisir, consulter, analyser et exporter les relevés de consommation suivants :

- Électricité
- Gaz
- Eau

L'application devra être évolutive afin de permettre l'ajout ultérieur de nouvelles catégories de consommation sans modification du code source.

L'objectif principal est de disposer d'un tableau de bord permettant de visualiser facilement l'évolution des consommations, de détecter les variations et de comparer différentes périodes.

### 1.2 Environnement technique

L'application devra respecter les contraintes suivantes :

- Application web développée en HTML, CSS et JavaScript.
- Fonctionnement entièrement local, sans serveur ni backend obligatoire.
- Aucune inscription ou authentification nécessaire.
- Stockage des données dans le navigateur avec IndexedDB ou une solution locale équivalente.
- Fonctionnement sans abonnement ni service externe.
- Interface responsive, adaptée aux ordinateurs, tablettes et smartphones.
- Possibilité de sauvegarder et restaurer l'intégralité des données au format JSON.

L'application devra pouvoir être hébergée simplement sur un serveur web personnel ou utilisée localement.

---

## 2. Gestion des catégories

### 2.1 Catégories initiales

À la première ouverture, trois catégories devront être créées automatiquement :

| Catégorie | Unité par défaut | Couleur |
|---|---|---|
| Électricité | kWh | Jaune / Orange |
| Gaz | kWh | Bleu |
| Eau | m³ | Cyan |

Les couleurs permettront de différencier visuellement les catégories dans les graphiques et les indicateurs.

### 2.2 Gestion dynamique des catégories

Créer une section permettant de gérer les catégories.

Fonctionnalités :

- Ajouter une nouvelle catégorie.
- Modifier le nom d'une catégorie.
- Définir son unité de mesure.
- Choisir sa couleur d'affichage.
- Activer ou désactiver une catégorie.
- Supprimer une catégorie si elle ne possède aucune donnée associée.

Une catégorie désactivée devra rester présente dans l'historique mais ne sera plus proposée lors de la saisie de nouveaux relevés.

La suppression d'une catégorie contenant des relevés devra nécessiter une confirmation explicite.

### 2.3 Unités de mesure

Chaque catégorie doit posséder sa propre unité.

Exemples :

- Électricité : kWh.
- Gaz : kWh ou m³.
- Eau : m³ ou litres.
- Autre ressource : unité personnalisable.

L'unité doit être affichée automatiquement dans les tableaux, métriques et graphiques.

---

## 3. Gestion des relevés

### 3.1 Création d'un relevé

L'application devra proposer un bouton principal « Ajouter un relevé ».

Un formulaire permettra de saisir :

- Catégorie : liste déroulante des catégories actives.
- Date du relevé : sélecteur de date.
- Valeur : champ numérique positif.
- Commentaire : champ facultatif.

Exemple :

| Catégorie | Date | Valeur | Unité |
|---|---|---:|---|
| Électricité | 01/12/2026 | 12 450 | kWh |
| Gaz | 01/12/2026 | 3 250 | kWh |
| Eau | 01/12/2026 | 185 | m³ |

### 3.2 Modification et suppression

Chaque relevé devra pouvoir être :

- Modifié.
- Supprimé après confirmation.
- Consulté dans une fiche détaillée.

### 3.3 Contrôles de saisie

Prévoir les validations suivantes :

- La catégorie est obligatoire.
- La date est obligatoire.
- La valeur doit être numérique et positive ou nulle.
- Une alerte doit apparaître si un relevé existe déjà pour la même catégorie et la même date.
- Les valeurs doivent accepter les décimales.

Il sera possible d'avoir plusieurs relevés à des dates différentes pour une même catégorie.

### 3.4 Nature des valeurs enregistrées

Les valeurs saisies correspondent à des index de compteur cumulés et non directement à des consommations sur une période.

Exemple :

| Date | Index électricité |
|---|---:|
| 01/01/2026 | 10 000 kWh |
| 01/02/2026 | 10 350 kWh |
| 01/03/2026 | 10 780 kWh |

La consommation entre deux relevés sera calculée automatiquement par différence.

Ainsi :

- Janvier : 350 kWh.
- Février : 430 kWh.

Cette distinction est essentielle pour obtenir des graphiques et des statistiques pertinents.

---

## 4. Tableau de bord principal

L'écran d'accueil devra afficher un tableau de bord synthétique.

### 4.1 Cartes de métriques

Afficher des cartes individuelles pour chaque catégorie.

Chaque carte devra présenter :

- Nom de la catégorie.
- Dernier index enregistré.
- Date du dernier relevé.
- Consommation depuis le relevé précédent.
- Évolution par rapport à la période précédente lorsque cela est calculable.

Exemple de présentation :

ÉLECTRICITÉ
- Dernier index : 12 450 kWh
- Dernière consommation : 350 kWh
- Évolution : +8,5 %

GAZ
- Dernier index : 3 250 kWh
- Dernière consommation : 120 kWh

EAU
- Dernier index : 185 m³
- Dernière consommation : 8 m³

Les indicateurs devront être recalculés automatiquement en fonction des filtres de dates actifs.

### 4.2 Indicateurs complémentaires

Prévoir également :

- Nombre total de relevés.
- Date du premier relevé.
- Date du dernier relevé.
- Consommation totale sur la période sélectionnée, par catégorie.

Ne jamais additionner directement des consommations exprimées dans des unités différentes.

---

## 5. Filtres globaux

Les filtres devront agir simultanément sur le tableau des relevés, les métriques et les graphiques.

### 5.1 Filtre par période

Prévoir :

- Date de début.
- Date de fin.
- Bouton « Toute la période ».
- Raccourcis : 7 derniers jours, 30 derniers jours, 3 derniers mois, 6 derniers mois, année en cours et année précédente.

Les filtres devront pouvoir être combinés avec les filtres de catégories.

### 5.2 Filtre par catégorie

Permettre de sélectionner une ou plusieurs catégories.

Prévoir :

- Sélection individuelle.
- Sélection multiple.
- Tout sélectionner.
- Tout désélectionner.

### 5.3 Comportement des filtres

Tous les éléments du tableau de bord doivent utiliser les mêmes filtres globaux.

Une modification de filtre doit actualiser instantanément :

- Les cartes de métriques.
- Le tableau des relevés.
- Les graphiques.
- Les statistiques.

Prévoir un bouton permettant de réinitialiser l'ensemble des filtres.

---

## 6. Graphiques et visualisations

Cette partie constitue un élément central de l'application.

Utiliser une bibliothèque JavaScript de graphiques moderne, par exemple Chart.js.

### 6.1 Graphique principal d'évolution

Créer un graphique permettant de visualiser l'évolution des index et des consommations dans le temps.

L'utilisateur doit pouvoir choisir les catégories affichées.

Chaque catégorie doit être représentée par une couleur distincte, définie dans sa configuration.

Prévoir une légende interactive permettant de masquer ou afficher une catégorie en cliquant sur son nom.

### 6.2 Choix du mode de représentation

Ajouter un sélecteur permettant de choisir la donnée représentée :

- **Courbe totale** : afficher les index cumulés enregistrés.
  - En granularité Jour, afficher chaque relevé à sa date réelle.
  - En granularité Mois ou Année, afficher le dernier index disponible dans la période.
  - Ne jamais inventer une valeur pour une période sans relevé.
- **Delta** : afficher la consommation entre deux relevés successifs.
  - En granularité Jour, afficher la différence entre deux index consécutifs.
  - En granularité Mois ou Année, répartir la consommation au prorata du nombre de jours.

La sélection du mode doit agir sur les courbes comme sur les barres.

### 6.3 Choix de la granularité temporelle

Ajouter un sélecteur permettant de choisir la dimension temporelle :

- Jour.
- Mois.
- Année.

Le comportement devra être le suivant :

**Mode Jour**
- Afficher les relevés selon leurs dates réelles.
- Visualiser les consommations entre deux relevés.
- Permettre d'observer les variations à court terme.

**Mode Mois**
- Regrouper les consommations par mois.
- Afficher la consommation totale de chaque mois.
- Permettre de comparer les différents mois.

**Mode Année**
- Regrouper les consommations par année.
- Afficher la consommation totale annuelle.
- Permettre de comparer les années.

### 6.4 Type de graphique

Prévoir un sélecteur de visualisation :

- Courbe : évolution des index ou des consommations.
- Barres : comparaison des consommations entre périodes.

Le graphique devra comporter :

- Une légende interactive.
- Des infobulles au survol.
- Les dates sur l'axe horizontal.
- Les valeurs et unités sur l'axe vertical.
- Les couleurs associées aux catégories.

Attention : les catégories possédant des unités différentes ne devront pas être additionnées dans un même indicateur.

Pour les comparaisons entre catégories, utiliser des séries distinctes et afficher les unités correspondantes.

### 6.5 Gestion des données manquantes

Les relevés ne seront pas nécessairement effectués à intervalles réguliers.

Le calcul devra donc tenir compte des dates réelles des relevés.

Pour les regroupements mensuels ou annuels, il faudra calculer les consommations à partir des intervalles entre deux index successifs.

Ne pas considérer une période sans relevé comme une période de consommation nulle.

---

## 7. Tableau des relevés

Créer une section présentant l'ensemble des relevés sous forme de tableau.

Colonnes :

| Date | Catégorie | Index | Unité | Consommation depuis le précédent | Actions |
|---|---|---:|---|---:|---|
| 01/12/2026 | Électricité | 12 450 | kWh | 350 kWh | Modifier / Supprimer |
| 01/12/2026 | Gaz | 3 250 | kWh | 120 kWh | Modifier / Supprimer |

Fonctionnalités :

- Tri par date.
- Tri par catégorie.
- Tri par valeur.
- Charger une fois toutes les données filtrées en mémoire, sans requête par page.
- Afficher la liste complète sans pagination.
- Créer progressivement les lignes du tableau au défilement grâce à un chargement paresseux (`IntersectionObserver`).
- Conserver les filtres, la recherche et le tri sur l'ensemble des données chargées.
- Afficher un indicateur indiquant que la liste complète est chargée en mémoire.
- Recherche.
- Application automatique des filtres globaux.
- Affichage des relevés les plus récents en premier.

La consommation depuis le précédent relevé devra être calculée pour chaque catégorie indépendamment.

---

## 8. Exportation et importation JSON

Créer une section dédiée à la sauvegarde et à la restauration des données.

### 8.1 Export JSON

Ajouter un bouton clairement identifiable :

« Exporter les données JSON »

Ce bouton devra générer un fichier téléchargeable contenant :

- Toutes les catégories.
- Tous les relevés.
- Les unités.
- Les couleurs.
- Les paramètres nécessaires à la restauration.

Exemple de structure :

```json
{
  "app": "SuiviConsommations",
  "version": 1,
  "categories": [
    {
      "id": "electricite",
      "name": "Électricité",
      "unit": "kWh",
      "color": "#FFB020",
      "active": true
    }
  ],
  "readings": [
    {
      "id": "reading-001",
      "categoryId": "electricite",
      "date": "2026-12-01",
      "value": 12450,
      "comment": ""
    }
  ]
}
```

### 8.2 Import JSON

Ajouter un bouton :

« Importer un fichier JSON »

Fonctionnement :

1. Ouvrir un sélecteur de fichier.
2. Lire le fichier JSON.
3. Vérifier sa structure.
4. Vérifier les catégories et les relevés.
5. Présenter un récapitulatif avant importation.
6. Demander confirmation.
7. Importer les données.

Prévoir deux modes :

- Remplacer les données existantes.
- Fusionner avec les données existantes.

En mode fusion, identifier les doublons afin d'éviter les entrées répétées.

L'importation devra être transactionnelle : en cas d'erreur, les données existantes ne devront pas être altérées.

### 8.3 Sécurité des sauvegardes

- Ne jamais écraser les données existantes sans confirmation.
- Vérifier la version du format JSON.
- Refuser les fichiers invalides.
- Afficher un message de succès ou d'erreur.
- Conserver les données existantes en cas d'échec.

---

## 9. Interface graphique et expérience utilisateur

### 9.1 Direction artistique

Créer une interface moderne, dynamique et légèrement flashy.

S'inspirer des tableaux de bord SaaS modernes et des interfaces de monitoring.

Caractéristiques :

- Fond sombre, anthracite ou bleu nuit.
- Cartes avec coins arrondis.
- Couleurs vives pour les catégories.
- Dégradés subtils.
- Effets de transparence.
- Ombres légères.
- Animations discrètes lors des interactions.
- Icônes modernes.
- Typographie lisible et contemporaine.

Palette suggérée :

- Fond principal : #10131F.
- Fond des cartes : #1B2032.
- Électricité : #FFB020.
- Gaz : #398BFF.
- Eau : #00D6D6.
- Texte principal : #FFFFFF.
- Texte secondaire : #9BA6BD.

### 9.2 Organisation de l'interface

Prévoir une navigation latérale sur ordinateur :

- Tableau de bord.
- Relevés.
- Catégories.
- Sauvegarde et restauration.
- Paramètres.

Sur mobile, remplacer cette navigation par un menu compact.

### 9.3 Ergonomie

- Bouton d'ajout de relevé toujours facilement accessible.
- Formulaires simples et rapides.
- Confirmation avant suppression.
- Notifications discrètes après chaque opération.
- Affichage de messages explicatifs lorsque les données sont absentes.
- Conservation des filtres pendant la navigation.
- Affichage des unités de mesure partout où une valeur est présentée.

---

## 10. Architecture technique

### 10.1 Organisation des données

Séparer les catégories des relevés.

Une catégorie devra posséder un identifiant unique.

Un relevé devra référencer sa catégorie par son identifiant et non par son nom.

Cela permettra de renommer une catégorie sans devoir modifier tous les relevés historiques.

### 10.2 Stockage

Utiliser IndexedDB pour le stockage local.

Prévoir des fonctions JavaScript centralisées :

- addReading()
- updateReading()
- deleteReading()
- getReadings()
- addCategory()
- updateCategory()
- deleteCategory()
- exportData()
- importData()

Les composants de l'interface ne devront pas accéder directement à IndexedDB.

### 10.3 Organisation des fichiers

Prévoir une architecture simple :

```text
suivi-consommations/
│
├── index.html
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── database.js
│   ├── readings.js
│   ├── categories.js
│   ├── filters.js
│   ├── statistics.js
│   ├── charts.js
│   └── backup.js
│
└── assets/
    └── icons/
```

### 10.4 Bibliothèques

Privilégier les bibliothèques légères et gratuites.

- Chart.js pour les graphiques.
- Lucide pour les icônes.
- IndexedDB pour le stockage.

Limiter les dépendances externes.

Prévoir si possible une distribution locale des bibliothèques afin de conserver le fonctionnement hors ligne.

---

## 11. Règles de calcul des consommations

Cette partie est particulièrement importante.

Les valeurs saisies représentent des index cumulés.

Pour calculer la consommation entre deux relevés :

Consommation = Index actuel - Index précédent.

Exemple :

| Date | Index | Consommation |
|---|---:|---:|
| 01/01 | 1 000 | — |
| 01/02 | 1 150 | 150 |
| 01/03 | 1 400 | 250 |

### 11.1 Regroupement mensuel

Pour calculer une consommation mensuelle, il faut répartir les consommations entre deux relevés en fonction du temps écoulé.

Exemple :

- Relevé le 15 janvier : 1 000.
- Relevé le 15 février : 1 310.

La consommation de 310 unités couvre une période de 31 jours.

Pour les statistiques mensuelles, répartir cette consommation au prorata du nombre de jours compris dans chaque mois.

Cette méthode permet de gérer correctement les relevés effectués à des dates irrégulières.

Indiquer clairement qu'il s'agit d'une estimation lorsque la consommation est répartie entre plusieurs périodes.

### 11.2 Anomalies

Prévoir les cas suivants :

- Index identique : consommation nulle.
- Index inférieur au précédent : signaler une anomalie ou une remise à zéro du compteur.
- Absence de relevé précédent : consommation non calculable.
- Période sans données : ne pas inventer de consommation.

Ne jamais présenter une consommation négative comme une consommation normale.

---

## 12. Fonctionnalités complémentaires souhaitées

Prévoir une architecture permettant d'ajouter ultérieurement :

- Des objectifs de consommation mensuels ou annuels.
- Des alertes en cas de dépassement.
- Des comparaisons entre années.
- Des estimations de consommation annuelle.
- Un historique des prix et des coûts.
- Un suivi des dépenses énergétiques.
- Des graphiques de comparaison entre périodes.
- Une gestion de plusieurs compteurs par catégorie.
- Une exportation CSV.
- Une installation comme application PWA.

Ces fonctionnalités ne sont pas obligatoires dans la première version, mais l'architecture devra permettre leur intégration sans refonte complète.

---

## 13. Critères de validation

L'application sera considérée comme fonctionnelle lorsque les tests suivants seront validés :

1. Ajouter un relevé électrique avec une date et un index.
2. Ajouter un relevé de gaz et un relevé d'eau.
3. Modifier et supprimer un relevé.
4. Créer une nouvelle catégorie avec une unité et une couleur personnalisées.
5. Afficher correctement les catégories dans les graphiques.
6. Filtrer les données par date.
7. Filtrer les données par catégorie.
8. Vérifier que les filtres s'appliquent simultanément aux métriques, graphiques et tableaux.
9. Afficher les données en granularité journalière, mensuelle et annuelle.
10. Calculer correctement les consommations entre deux index.
11. Gérer les relevés effectués à des intervalles irréguliers.
12. Exporter toutes les données au format JSON.
13. Réimporter un fichier JSON sans perte d'informations.
14. Fusionner deux sauvegardes en évitant les doublons.
15. Vérifier que les données persistent après fermeture et réouverture du navigateur.
16. Vérifier le fonctionnement sur ordinateur et smartphone.
17. Vérifier que la liste complète des relevés est chargée une seule fois en mémoire et ajoutée progressivement au défilement, sans pagination.

---

## 14. Priorités de développement

Développer l'application progressivement.

**Phase 1 – Fondations**
- Mise en place de l'interface.
- Création du stockage IndexedDB.
- Gestion des catégories.
- Ajout, modification et suppression des relevés.

**Phase 2 – Analyse**
- Tableau de bord.
- Métriques.
- Filtres globaux.
- Graphiques.
- Granularités journalière, mensuelle et annuelle.

**Phase 3 – Sauvegarde**
- Export JSON.
- Import JSON.
- Fusion et détection des doublons.

**Phase 4 – Finitions**
- Responsive design.
- Animations.
- Notifications.
- Gestion des erreurs.
- Tests complets.

## 15. Résultat attendu

Une application web personnelle, moderne et entièrement autonome permettant de suivre les index et les consommations d'électricité, de gaz, d'eau et de toute autre ressource ajoutée ultérieurement.

L'application devra être agréable à utiliser au quotidien, fournir des statistiques fiables malgré des relevés irréguliers et garantir la possibilité de sauvegarder et restaurer toutes les données sans dépendre d'un service externe.