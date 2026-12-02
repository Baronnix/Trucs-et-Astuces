# Budget Family — spécification fonctionnelle et technique

**Référence :** état du code au 25 novembre 2026. Ce document décrit l'existant, ses règles de calcul et ses limites ; il ne promet pas que les fonctions incomplètes sont opérationnelles. [spec.md](spec.md) conserve les besoins et intentions historiques. Le [guide utilisateur](GUIDE_UTILISATEUR.html) explique les manipulations.

## 1. Objectif et périmètre

Application personnelle de suivi de budget : comptes, revenus et dépenses, catégories, analyses graphiques, estimation prévisionnelle et transfert de données JSON. Deux présentations utilisent les mêmes ressources applicatives :

- **HTML** : `index.html`, `styles.css`, `app.js`, ouverts dans un navigateur moderne.
- **Windows portable** : application Electron x64 distribuée dans `portable/Budget Family-win32-x64`, avec son exécutable et ses fichiers de support. Le dossier entier doit être conservé, accessible en écriture et déplacé avec `data`.

Pas de serveur applicatif, de compte utilisateur, de synchronisation automatique ou de connexion bancaire dans le code examiné. Le fonctionnement de base est local ; les stockages HTML et portable sont distincts. L'interface est en français et s'adapte aux petits écrans.

### Statut des domaines

| Domaine | État observé |
|---|---|
| Comptes | Création, modification, archivage par indicateur, suppression et calcul des soldes. |
| Opérations | Ajout, filtres, tri, totaux et suppression ; édition et virements incomplets. |
| Catégories | Création, choix des couleurs individuelles ou de la palette ; pas d'édition du nom ou du type depuis l'écran. |
| Tableau de bord | Indicateurs du mois et soldes ; plusieurs commandes ou indicateurs sont incomplets. |
| Analyse | Résumé, tableau et graphiques interactifs avec sélection partagée. |
| Prévisionnel | Trois mois estimés et moyennes ; formules limitées et plusieurs commandes incomplètes. |
| Récurrentes | Écran et formulaire seulement : enregistrement et génération non implémentés. |
| Données | Import JSON remplaçant les données, export JSON et chargement de données de test. |
| Paramètres | Commandes affichées mais non connectées ; seul le bouton de thème de l'en-tête fonctionne. |

## 2. Parcours et règles fonctionnelles

### 2.1 Navigation et thème

L'écran initial est le tableau de bord. Le menu donne accès à Comptes, Opérations, Catégories, Récurrentes, Analyse, Prévisionnel, Données et Paramètres. Le bouton menu ouvre la navigation sur petit écran. Le bouton lune bascule la classe sombre et enregistre le choix sous la clé `theme` du stockage local.

### 2.2 Comptes

- Création : nom, type, solde initial et date obligatoires ; description, couleur et indicateur actif. Les types proposés sont compte courant, compte joint, livret A, compte épargne, espèces et autre.
- Un identifiant et une date de création sont ajoutés. L'édition met à jour le même compte et conserve son identifiant ; un type ancien non présent dans la liste reste proposé pendant l'édition.
- L'indicateur actif détermine le libellé « Actif » ou « Archivé », mais n'exclut pas le compte des listes, filtres ou calculs.
- La suppression demande une confirmation, supprime le compte mais ne supprime ni ne réaffecte ses opérations. Une opération orpheline peut apparaître sans compte et ne contribue plus au solde total.
- Solde calculé : solde initial + somme des revenus associés − somme des dépenses associées ; le code comporte également un traitement de `transfer`, mais les virements saisis par l'interface ne fournissent pas les champs nécessaires. Toutes les dates sont prises en compte, y compris avant la date du solde initial ou après aujourd'hui. La date initiale est enregistrée mais ne sert pas de borne.
- Solde total : somme des soldes de tous les comptes, actifs ou archivés.

### 2.3 Opérations

- Formulaire : date, compte, type, montant et catégorie obligatoires ; libellé et description facultatifs. `income`, `expense` et `transfer` sont proposés. Les catégories ne sont pas filtrées selon le type. Le champ commentaire est affiché mais non enregistré. Le montant accepte les nombres négatifs ; aucun contrôle métier n'impose un montant strictement positif.
- À l'enregistrement, l'application crée toujours une opération avec identifiant et date de création. Le dernier compte utilisé est mémorisé.
- **Édition non fonctionnelle :** le crayon ouvre un formulaire vierge ; l'enregistrement ajoute une opération au lieu de modifier celle sélectionnée.
- **Virement non fonctionnel :** la destination reste masquée et n'est pas enregistrée. Un virement saisi ne réalise donc pas de transfert fiable entre comptes.
- La corbeille supprime l'opération immédiatement, sans confirmation.
- Filtres cumulatifs : texte insensible à la casse dans le libellé, la description ou le nom du compte ; compte ; catégorie ; type revenu ou dépense ; dates de début et fin inclusives. Les virements sont visibles sans filtre de type, mais n'ont pas de colonne de montant dédiée.
- Au démarrage, dates allant d'aujourd'hui moins trois mois calendaires à aujourd'hui inclus. Si le jour n'existe pas dans le mois de départ, utiliser son dernier jour. « Réinitialiser » efface les autres filtres et rétablit ces dates. Deux bornes vides permettent tout l'historique, y compris les dates futures.
- Tri par date d'opération décroissante, puis date de création décroissante pour les dates identiques ; les dates invalides retenues par les filtres sont placées en fin de liste.
- Ligne de total en tête : somme des montants des dépenses et somme des montants des revenus filtrés ; virements exclus. Une liste sans résultat présente un message et des totaux nuls.

### 2.4 Catégories

Une liste vide à l'initialisation est remplie par 18 catégories de dépenses et 7 de revenus, chacune avec identifiant, icône, couleur pastel et état actif. Les catégories actives sont réparties dans deux onglets. La création demande nom et type, avec couleur et icône optionnelle.

Le sélecteur de couleur d'une carte enregistre directement la couleur. « Appliquer la palette pastel » demande confirmation puis remplace les couleurs de toutes les catégories. Les graphiques utilisent la couleur de la catégorie ou une couleur de secours de la palette si elle est absente ou invalide. L'interface ne permet pas de modifier le nom, le type ou l'icône d'une catégorie existante ni de la supprimer.

### 2.5 Tableau de bord

- Solde total selon § 2.2 ; revenus et dépenses du mois actuel ; épargne = revenus − dépenses.
- La table des comptes affiche le solde calculé de chaque compte. **Limite :** ses colonnes revenus et dépenses répètent les totaux globaux du mois pour chaque compte, au lieu de les calculer par compte.
- Le sélecteur de période n'a pas d'effet ; les cartes à venir et les listes « Top » ne sont pas alimentées. Les calculs mensuels utilisent les dates JavaScript, avec des limites de fin de mois susceptibles d'exclure certains horodatages du dernier jour.

### 2.6 Analyse

- Périodes : mois actuel jusqu'à aujourd'hui, mois précédent, trimestre civil actuel, année civile actuelle ou bornes personnalisées. Pour une période personnalisée sans début, le filtrage commence à l'époque Unix ; sans fin, il s'arrête à aujourd'hui. Les bornes de fin sont étendues jusqu'à la fin du jour.
- La sélection multiple de comptes est initialement remplie avec tous les comptes ; aucune sélection signifie aucune opération. Filtrage par `accountId` et date, sans conversion de virements en revenus ou dépenses.
- Résumé : revenus, dépenses, différence et moyenne mensuelle **des revenus**. Cette dernière vaut `revenus / max(1, durée en millisecondes / (30 jours))`.
- Tableau : sommes des dépenses regroupées par nom de catégorie, triées par montant décroissant, et pourcentage de la dépense totale si celle-ci est positive. Une catégorie absente est regroupée sous « Autre ».
- Graphique circulaire : dépenses par catégorie. Les parts internes affichent les catégories sélectionnées ; la couronne extérieure conserve l'ensemble des dépenses positives et permet d'ajouter des catégories. Les totaux négatifs ne sont pas représentables dans le cercle et déclenchent un avertissement.
- Graphique mensuel : pour chaque mois de la période, deux barres empilées, `R` pour revenus et `D` pour dépenses, ventilées par catégorie. Les valeurs négatives sont sous l'axe zéro. Les mois sans opération sont conservés dans la période. Une période supérieure à 2 400 mois n'est pas dessinée et un message invite à la réduire.
- Cliquer sur une portion, un segment ou une légende bascule une catégorie dans un ensemble de sélection multiple partagé entre les deux graphiques. Sans sélection, toutes les catégories sont visibles. La sélection n'affecte pas le résumé ni le tableau. « Effacer la sélection des catégories » vide cet ensemble. Les segments de barres et les légendes sont utilisables au clavier.
- Les données sans catégorie reconnue sont associées à des catégories de secours distinctes pour les revenus et dépenses. Les dates historiques au format date seule sont interprétées par `Date` dans l'analyse ; le fuseau horaire peut influencer leur classement, contrairement au filtre des opérations qui interprète les dates seules localement.

### 2.7 Prévisionnel

L'historique proposé est de 3, 6 ou 12 mois, approximés chacun à 30 jours. Les opérations prises en compte sont celles dont l'écart à l'instant courant est compris entre zéro et `historique × 30 jours`. Le tableau affiche toujours le mois actuel et les deux mois suivants, avec une ligne de total ; le choix de vue mensuelle/hebdomadaire/annuelle ne change pas la sortie.

Pour chaque catégorie, `total` est la somme des dépenses de l'historique :

| Valeur | Formule effective |
|---|---|
| Moyenne journalière | `total / (historique × 30)` |
| Hebdomadaire | moyenne journalière × 7 |
| Mensuelle | `total / historique` |
| Annuelle | moyenne journalière × 365 |

Seules les catégories à moyenne mensuelle positive figurent dans le tableau des moyennes ; leur ligne de total additionne les lignes affichées. Le bouton modifier affiche seulement un message.

Pour chaque période prévue :

- revenus = somme de **tous** les revenus enregistrés / `max(1, nombre d'opérations historiques / 10)` ;
- dépenses estimées = somme des moyennes mensuelles de toutes les catégories ;
- récurrences = somme brute des montants de `recurring`, sans filtrage sur fréquence, type, dates ou état ;
- sorties = dépenses estimées + récurrences ; solde prévisionnel = revenus − sorties.

Ces mêmes montants sont répétés sur les trois mois puis additionnés dans les totaux. Ce calcul ne projette pas le solde bancaire initial et ne constitue pas une prévision financière fiable. Les récurrences ne peuvent pas être enregistrées depuis le formulaire actuel.

### 2.8 Données et sauvegardes

- Export : sérialisation JSON indentée de l'état courant, téléchargée sous `budget-data-AAAA-MM-JJ.json` (date UTC). Le thème stocké sous la clé séparée `theme` n'est pas compris dans cet export.
- Import : choix d'un fichier JSON, lecture et analyse syntaxique, aperçu des nombres de comptes/opérations/catégories, confirmation de remplacement, enregistrement et rechargement. **Pas de fusion ni de validation complète du schéma ou des références.** Un JSON syntaxiquement valide peut être incompatible ; n'utiliser que des fichiers fiables et sauvegarder avant import.
- Le bouton de données de test charge `data-2years.json`, puis demande confirmation avant remplacement. L'accès à ce fichier par `fetch` peut être refusé par un navigateur lorsque la page est ouverte en `file://`.
- Le bouton de suppression des données dans Paramètres n'est pas connecté. Effacer le stockage du navigateur peut supprimer les données ; conserver des exports indépendants.
- Le JSON contient des données financières non chiffrées : l'utilisateur doit protéger et sauvegarder le fichier.

## 3. Modèle de données

L'état sérialisé sous la clé `appState` est un objet JavaScript. Les structures ci-dessous décrivent les champs utilisés par l'application ; elles ne constituent pas une validation imposée à l'import.

| Entité | Champs utilisés |
|---|---|
| État | `accounts[]`, `operations[]`, `categories[]`, `recurring[]`, `lastAccountId`, `settings` |
| Compte | `id`, `name`, `type`, `balance` numérique initial, `date`, `description`, `color`, `active`, `createdAt` |
| Opération | `id`, `date`, `accountId`, `type`, `amount` numérique, `categoryId`, `label`, `description`, `createdAt` ; le calcul de virements recherche aussi `fromAccountId` et `toAccountId`, absents de la saisie actuelle |
| Catégorie | `id`, `name`, `type` (`income` ou `expense`), `icon`, `color`, `active` |
| Récurrence | Tableau persisté ; seul `amount` est exploité dans le prévisionnel. Le formulaire ne crée actuellement aucun objet. |
| Settings | Valeurs initiales `currency`, `dateFormat`, `theme`, `historyPeriod`, `forecastDuration` ; les contrôles de paramètres ne les mettent pas à jour. Le thème réellement utilisé est une clé séparée. |

Les nouveaux identifiants sont produits à partir de l'heure courante et d'une composante aléatoire ; les montants utilisent des nombres JavaScript et sont affichés au format français avec deux décimales. L'interface affiche généralement le symbole euro ; les paramètres de devise et de date ne sont pas connectés.

Exemple minimal illustratif, sans données personnelles :

```json
{
  "accounts": [{"id":"a1","name":"Courant","type":"Compte courant","balance":1000,"date":"2026-01-01","description":"","color":"#3498db","active":true,"createdAt":"2026-01-01T12:00:00.000Z"}],
  "operations": [{"id":"o1","date":"2026-01-02","accountId":"a1","type":"expense","amount":25,"categoryId":"c1","label":"Courses","description":"","createdAt":"2026-01-02T12:00:00.000Z"}],
  "categories": [{"id":"c1","name":"Alimentation","type":"expense","icon":"🍔","color":"#f48fb1","active":true}],
  "recurring": [],
  "lastAccountId": "a1",
  "settings": {"currency":"€","dateFormat":"fr","theme":"light","historyPeriod":"6","forecastDuration":"3"}
}
```

Le solde calculé de cet exemple est de 975. Les identifiants de référence doivent correspondre aux comptes et catégories présents. Les imports ne contrôlent pas cette cohérence.

## 4. Architecture et distribution

- `index.html` : écrans, formulaires, canevas et SVG ; `styles.css` : mise en forme ; `app.js` : état, persistance, gestionnaires métier et interface ; `test-data.js` et `data-2years.json` : données de démonstration.
- `StorageManager` lit et écrit `appState` dans `localStorage` ; `AccountManager`, `OperationManager` et `CategoryManager` manipulent les entités ; `UIManager` gère écrans, filtres, tableaux et graphiques.
- L'application portable Electron charge les ressources par le protocole local `budget://app`, restreint aux fichiers autorisés. En version packagée, `userData` est fixé au sous-dossier `data` à côté de l'exécutable. La fenêtre active l'isolation du contexte et le bac à sable, désactive l'intégration Node, interdit les nouvelles fenêtres et limite la navigation.
- Construction : `desktop/build.js` copie les ressources dans `desktop/app`, puis utilise Electron 35.7.5 et `@electron/packager` 18.3.6 pour Windows x64, avec archive ASAR et ressources linguistiques française et anglaise. Depuis `desktop`, `npm run build` utilise le Node local déclaré. La construction refuse d'écraser la sortie existante ; sauvegarder et déplacer le dossier portable existant avant toute reconstruction, en préservant son dossier `data`.
- Les deux stockages sont indépendants : le transfert est explicite par export puis import JSON. La suppression des données de site, un changement de profil ou la perte du dossier `data` peut rendre les données indisponibles.

## 5. Sécurité, confidentialité et contraintes

- Pas d'authentification, de chiffrement applicatif des sauvegardes, de sauvegarde automatique externe ni de contrôle d'accès distinct pour plusieurs utilisateurs.
- La protection des fichiers et du poste relève du système d'exploitation et de l'utilisateur ; un export JSON doit être stocké et partagé avec précaution.
- Certains affichages utilisent du HTML construit à partir des données. Ne pas importer de JSON non fiable ; la validation syntaxique ne constitue ni une validation métier ni une protection contre les contenus malveillants.
- L'espace disponible et les règles de stockage du navigateur ou du dossier portable limitent la persistance. Le logiciel n'offre pas de garantie de récupération après effacement du stockage ; tester régulièrement les restaurations avec des copies.
- Les calculs ne gèrent ni rapprochement bancaire, ni arrondi comptable dédié, ni conversion de devise. Ils ne doivent pas être considérés comme un conseil financier.

## 6. Vérifications de référence

À effectuer sur des données de test isolées, sans écraser les données réelles :

1. Créer un compte, le modifier et vérifier qu'il n'est pas dupliqué et que ses opérations restent liées.
2. Saisir un revenu et une dépense, vérifier leurs soldes, le filtre et les totaux affichés ; tester les bornes, le changement de mois, l'effacement des dates et la réinitialisation.
3. Vérifier le tri décroissant, y compris deux opérations de même date avec dates de création différentes.
4. Changer une couleur, recharger et vérifier sa persistance ; refuser puis accepter l'application de la palette.
5. Dans Analyse, vérifier les périodes, comptes, deux barres par mois, la sélection multiple depuis les deux graphiques et la légende, et l'absence d'effet de cette sélection sur le résumé et le tableau.
6. Vérifier les totaux et les formules réellement décrites en § 2.7 ; ne pas assimiler ces résultats à une projection fiable.
7. Exporter, importer dans un profil ou dossier de test séparé, puis vérifier le remplacement et le contenu. Annuler un import et confirmer que les données restent inchangées.
8. Reproduire les limites listées en § 7 ou vérifier leur correction avant de les retirer de cette spécification.

## 7. Écarts connus et besoins restant à définir ou implémenter

1. Modification d'une opération existante, transfert entre comptes et enregistrement du commentaire.
2. Confirmation de suppression d'opération, gestion des références orphelines et définition de l'effet de l'archivage.
3. Calcul des soldes à une date choisie, prise en compte de la date du solde initial et règles des opérations futures.
4. Récurrences complètes : création, édition, affichage, échéances, fréquences et génération des opérations.
5. Prévisions : méthodes de calcul validées, distinction revenus/dépenses récurrents, prise en compte des dates, durées et vues réellement sélectionnées, solde initial et modification des moyennes.
6. Tableau de bord : période fonctionnelle, statistiques par compte, listes « Top » et indicateurs à venir.
7. Paramètres effectifs, import validé et transactionnel, gestion explicite des erreurs et protection renforcée contre les contenus non fiables.
8. Cohérence des dates et fuseaux horaires dans toutes les vues, affichage des devises et précision financière.

Ces points sont des limites observées ou des pistes, pas des fonctionnalités livrées. Le contenu de [spec.md](spec.md) détaille les objectifs historiques et peut nécessiter une nouvelle validation produit avant développement.
