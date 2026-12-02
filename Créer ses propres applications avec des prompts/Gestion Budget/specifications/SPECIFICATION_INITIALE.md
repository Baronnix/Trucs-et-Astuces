
# Application de gestion de budget familial

> Document historique de besoins et d'intentions : certaines fonctionnalités décrites ne sont pas implémentées. Pour l'état actuel et les limites, consulter [SPECIFICATION_ACTUELLE.md](SPECIFICATION_ACTUELLE.md).

## 0. État du projet - 25 novembre 2026

### ✅ Statut : VERSION 1 COMPLÈTE + AMÉLIORATIONS

L'application est **entièrement fonctionnelle** avec tous les fichiers créés et testés.

#### Fichiers créés :
1. **index.html** (33 KB) - Interface complète avec 9 écrans
2. **styles.css** (16 KB) - Design responsive + thème sombre/clair
3. **app.js** (21 KB) - Logique JavaScript modulaire avec managers
4. **test-data.js** (16 KB) - Générateur de données de test (4 comptes, 2 ans d'historique)
5. **README.md** (5,6 KB) - Documentation complète
6. **CHANGELOG.md** - Historique des modifications
7. **spec.md** (ce fichier) - Spécifications techniques

#### ✅ Fonctionnalités implémentées :
- ✅ Gestion complète des comptes
- ✅ CRUD pour les opérations (revenus, dépenses, virements)
- ✅ Gestion des catégories (25 par défaut)
- ✅ Navigation avec 9 écrans distincts
- ✅ Thème sombre/clair
- ✅ Stockage local persistant (localStorage)
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Confirmation de suppression de compte
- ✅ Navigation des onglets (Dépenses/Revenus)
- ✅ Mémorisation du dernier compte utilisé
- ✅ Données de test avec 2 ans d'historique

#### 📊 Données de test incluses :
- 4 comptes avec soldes variés
- 500+ opérations sur 24 mois
- 25 catégories (18 dépenses + 7 revenus)
- Revenus mensuels récurrents
- Dépenses réalistes et variées
- Virements entre comptes

### Comment utiliser les données de test :
```javascript
// Dans la console du navigateur :
TestDataGenerator.loadTestData();  // Charge les données
location.reload();                 // Rafraîchir la page
```

---

## 1. Présentation du projet

### 1.1 Objectif

Développer une application de gestion de budget familial permettant de suivre les revenus et les dépenses d'un foyer, de gérer plusieurs comptes bancaires, d'analyser les dépenses par catégorie et d'anticiper l'évolution financière du foyer.

L'application doit permettre de remplacer les fonctionnalités essentielles des logiciels de gestion de budget payants.

### 1.2 Technologies souhaitées

- HTML5 pour la structure.
- CSS3 pour l'interface graphique.
- JavaScript pour les fonctionnalités et les calculs.
- Stockage local avec IndexedDB ou LocalStorage.
- Importation et exportation des données au format JSON.
- Bibliothèque de graphiques interactive permettant le cross-filtering.
- Application utilisable sur ordinateur, tablette et smartphone.

Aucun serveur ni abonnement ne doit être nécessaire.

### 1.3 Principes de fonctionnement

- Toutes les données sont conservées localement sur l'appareil.
- L'utilisateur reste propriétaire de ses données.
- Les données peuvent être sauvegardées et restaurées par fichier JSON.
- L'interface doit être simple, moderne et intuitive.
- Les calculs et prévisions doivent être automatiques.

---

# 2. Organisation générale de l'application

L'application doit comporter les écrans suivants :

1. Tableau de bord général.
2. Gestion des comptes et des opérations.
3. Gestion des catégories.
4. Gestion des opérations récurrentes.
5. Analyse et statistiques.
6. Prévisionnel budgétaire.
7. Importation et exportation des données.
8. Paramètres.

Une navigation latérale sur ordinateur et une navigation adaptée aux smartphones devront être proposées.

---

# 3. Gestion des comptes

## 3.1 Création des comptes

L'utilisateur doit pouvoir créer plusieurs comptes.

Exemples :
- Compte courant.
- Compte joint.
- Livret A.
- Compte épargne.
- Espèces.
- Autres comptes personnalisés.

Pour chaque compte :
- Nom du compte.
- Description facultative.
- Type de compte.
- Solde initial.
- Date du solde initial.
- Couleur ou icône permettant de l'identifier.
- État actif ou archivé.

## 3.2 Tableau récapitulatif des comptes

Afficher un tableau présentant :

| Compte | Revenus | Dépenses | Solde |
|---|---:|---:|---:|
| Compte courant | 2 500 € | 1 850 € | 1 650 € |
| Compte joint | 1 800 € | 1 200 € | 1 600 € |
| Livret A | 0 € | 0 € | 5 000 € |

Les valeurs ci-dessus sont des exemples.

Fonctionnalités :
- Afficher le solde actuel de chaque compte.
- Afficher les revenus et dépenses sur une période sélectionnée.
- Afficher le solde global du foyer.
- Filtrer les comptes.
- Accéder directement au détail d'un compte.
- Modifier ou archiver un compte.

Les soldes doivent être recalculés automatiquement à partir du solde initial et des opérations enregistrées.

---

# 4. Gestion des opérations

## 4.1 Ajout d'une opération

Chaque opération doit être associée à un compte.

Champs obligatoires :

- Date de l'opération.
- Compte concerné.
- Type d'opération : revenu ou dépense.
- Montant.
- Catégorie.

Champs complémentaires :

- Libellé.
- Description.
- Commentaire.
- Indication facultative de récurrence.

## 4.2 Présentation des opérations

Afficher les opérations dans un tableau avec les colonnes suivantes :

| Date | Libellé | Catégorie | Dépense | Revenu |
|---|---|---|---:|---:|
| 01/11/2026 | Salaire | Salaire | | 2 500 € |
| 03/11/2026 | Courses | Alimentation | 120 € | |
| 05/11/2026 | Électricité | Énergie | 85 € | |

Règles :
- Une opération ne peut être simultanément une dépense et un revenu.
- Le montant doit être strictement positif.
- Le type détermine automatiquement la colonne dans laquelle le montant apparaît.
- Les opérations doivent pouvoir être modifiées et supprimées.
- Tri par date, montant, compte et catégorie.
- Recherche par libellé.
- Filtres combinables.

## 4.3 Virements entre comptes

Prévoir une fonctionnalité spécifique permettant de transférer de l'argent d'un compte vers un autre.

Un virement ne doit pas être comptabilisé comme un revenu ou une dépense dans les statistiques globales du foyer.

Il doit néanmoins être visible dans l'historique de chacun des deux comptes.

---

# 5. Gestion des catégories

## 5.1 Deux types de catégories

L'application doit distinguer :

- Catégories de revenus.
- Catégories de dépenses.

## 5.2 Catégories de dépenses proposées par défaut

- Logement.
- Électricité.
- Eau.
- Gaz.
- Internet et téléphone.
- Assurances.
- Alimentation.
- Restaurants.
- Transport.
- Carburant.
- Santé.
- Loisirs.
- Abonnements.
- Impôts.
- Animaux.
- Shopping.
- Vacances.
- Divers.

## 5.3 Catégories de revenus proposées par défaut

- Salaire.
- Allocations.
- Revenus complémentaires.
- Remboursements.
- Revenus locatifs.
- Intérêts.
- Autres revenus.

## 5.4 Gestion des catégories

L'utilisateur doit pouvoir :

- Ajouter une catégorie.
- Modifier son nom.
- Choisir sa couleur.
- Choisir une icône.
- Supprimer une catégorie si elle n'est pas utilisée.
- Archiver une catégorie déjà utilisée.
- Créer des sous-catégories si nécessaire.

Chaque catégorie doit conserver son type : revenu ou dépense.

---

# 6. Gestion des opérations récurrentes

## 6.1 Objectif

Permettre d'enregistrer les revenus et dépenses qui se répètent automatiquement.

Exemples :
- Salaire.
- Loyer.
- Crédit immobilier.
- Électricité.
- Assurance.
- Abonnements.
- Internet.
- Téléphone.
- Impôts mensualisés.

## 6.2 Fréquences disponibles

- Journalière.
- Hebdomadaire.
- Mensuelle.
- Annuelle.

Prévoir également une date de début et une date de fin facultative.

## 6.3 Paramètres d'une opération récurrente

- Nom de l'opération.
- Compte associé.
- Type : revenu ou dépense.
- Montant.
- Catégorie.
- Fréquence.
- Date de première occurrence.
- Date de fin facultative.
- État actif ou suspendu.

## 6.4 Fonctionnement

L'application doit générer les occurrences correspondantes sans créer de doublons.

Il faut distinguer :

- Les opérations réellement réalisées.
- Les opérations prévues mais non encore réalisées.

Les occurrences prévues ne doivent pas modifier le solde réel du compte.

L'utilisateur doit pouvoir confirmer qu'une opération prévue a été réalisée, ce qui la transforme en opération réelle.

Une opération récurrente doit pouvoir être modifiée, suspendue ou supprimée sans supprimer l'historique des opérations déjà réalisées.

---

# 7. Analyse des comptes et des catégories

## 7.1 Objectif

Créer un écran permettant d'analyser les revenus et dépenses sur une période personnalisée.

## 7.2 Sélection de la période

Proposer :

- Date de début.
- Date de fin.
- Raccourcis : mois actuel, mois précédent, trimestre, année actuelle, année précédente.
- Sélection d'un ou plusieurs comptes.
- Sélection des types d'opérations.

## 7.3 Tableau récapitulatif

Présenter les résultats par compte et par catégorie.

Exemple :

| Catégorie | Janvier | Février | Mars | Total |
|---|---:|---:|---:|---:|
| Alimentation | 450 € | 420 € | 480 € | 1 350 € |
| Énergie | 120 € | 110 € | 130 € | 360 € |
| Transport | 180 € | 160 € | 190 € | 530 € |

Prévoir :
- Total des revenus.
- Total des dépenses.
- Différence entre revenus et dépenses.
- Moyenne mensuelle.
- Comparaison entre périodes.
- Détail des opérations pour chaque catégorie.

Un clic sur une catégorie doit permettre d'afficher toutes les opérations correspondantes.

---

# 8. Graphiques interactifs et cross-filtering

## 8.1 Objectif

Créer un écran de statistiques avec plusieurs graphiques interactifs.

Les graphiques doivent être liés entre eux par un système de cross-filtering.

Lorsqu'un utilisateur sélectionne un élément dans un graphique, les autres graphiques doivent automatiquement se mettre à jour pour tenir compte de cette sélection.

## 8.2 Graphiques souhaités

### Graphique 1 : évolution du budget

Graphique en courbes présentant :
- Revenus.
- Dépenses.
- Solde net.

Possibilité de choisir une période et une granularité : jour, semaine, mois ou année.

### Graphique 2 : dépenses par catégorie

Diagramme circulaire présentant la répartition des dépenses.

Chaque catégorie doit avoir une couleur distincte.

### Graphique 3 : revenus par catégorie

Diagramme circulaire présentant la répartition des revenus.

### Graphique 4 : évolution des dépenses par catégorie

Graphique en barres permettant de comparer les dépenses par catégorie sur plusieurs mois.

### Graphique 5 : comparaison des comptes

Graphique permettant de comparer les soldes et les flux financiers des différents comptes.

## 8.3 Cross-filtering

Exemples de fonctionnement :

- Cliquer sur la catégorie Alimentation dans le diagramme circulaire filtre les autres graphiques sur cette catégorie.
- Cliquer sur un mois dans le graphique d'évolution filtre les autres graphiques sur ce mois.
- Cliquer sur un compte limite les données aux opérations de ce compte.
- Plusieurs filtres peuvent être combinés.
- Une action permet de réinitialiser tous les filtres.

## 8.4 Tableau détaillé sous les graphiques

Lorsqu'un utilisateur clique sur un graphique ou sélectionne une portion de celui-ci, afficher sous les graphiques un tableau contenant les opérations correspondantes.

Ce tableau doit présenter :
- Date.
- Compte.
- Libellé.
- Catégorie.
- Montant.
- Type d'opération.

Le tableau doit respecter l'ensemble des filtres actifs.

---

# 9. Prévisionnel budgétaire

## 9.1 Objectif

Créer un module permettant d'anticiper les revenus et dépenses futurs du foyer.

Le prévisionnel doit s'appuyer sur deux sources :

1. Les opérations récurrentes enregistrées.
2. Les moyennes historiques calculées automatiquement.

## 9.2 Prévisions basées sur les opérations récurrentes

L'application doit calculer automatiquement les futures occurrences des opérations récurrentes.

Exemple :

| Date prévue | Libellé | Catégorie | Dépense | Revenu |
|---|---|---|---:|---:|
| 01/12/2026 | Salaire | Salaire | | 2 500 € |
| 02/12/2026 | Loyer | Logement | 850 € | |
| 05/12/2026 | Assurance | Assurance | 65 € | |
| 10/12/2026 | Internet | Abonnements | 35 € | |

## 9.3 Prévisions basées sur les moyennes historiques

Pour les catégories qui ne possèdent pas de récurrence définie, l'application doit calculer une moyenne automatique.

Exemples :
- Alimentation.
- Carburant.
- Restaurants.
- Loisirs.
- Shopping.

Calculer pour chaque catégorie :

- Moyenne hebdomadaire.
- Moyenne mensuelle.
- Moyenne annuelle.

L'utilisateur doit pouvoir choisir la période historique servant au calcul.

Par exemple :
- 3 derniers mois.
- 6 derniers mois.
- 12 derniers mois.
- Toute l'historique disponible.

## 9.4 Méthode de calcul des moyennes

La moyenne doit être calculée automatiquement à partir des opérations réellement enregistrées.

Moyenne mensuelle :

Total des dépenses de la catégorie sur la période / nombre de mois couverts.

Moyenne hebdomadaire :

Total des dépenses de la catégorie sur la période / nombre de semaines couvertes.

Les périodes sans opération doivent également être prises en compte afin de ne pas surestimer les moyennes.

Les opérations récurrentes et les opérations exceptionnelles doivent être distinguées pour éviter les doubles comptages.

## 9.5 Prévisions futures

À partir des moyennes historiques, l'application doit anticiper les dépenses des prochaines semaines et des prochains mois.

Exemple :

| Catégorie | Prévision mensuelle |
|---|---:|
| Alimentation | 450 € |
| Carburant | 160 € |
| Restaurants | 90 € |
| Loisirs | 120 € |

Ces valeurs sont des exemples.

Les prévisions doivent pouvoir être modifiées manuellement si nécessaire.

## 9.6 Tableau prévisionnel

Afficher une vue chronologique des entrées et sorties futures.

Pour chaque période :
- Revenus prévus.
- Dépenses récurrentes prévues.
- Dépenses estimées par moyenne historique.
- Total des sorties.
- Solde prévisionnel.

Afficher également une courbe représentant l'évolution prévisionnelle du solde.

Il doit être possible de consulter les prévisions :
- Par semaine.
- Par mois.
- Par année.
- Sur une période personnalisée.

## 9.7 Distinction visuelle

Les opérations réelles et les opérations prévisionnelles doivent être clairement distinguées.

Par exemple :
- Valeurs réelles : couleur normale.
- Valeurs prévisionnelles : couleur atténuée ou pointillés.
- Moyennes estimées : indicateur spécifique.

---

# 10. Importation et exportation des données JSON

## 10.1 Objectif

Permettre à l'utilisateur de sauvegarder l'intégralité de ses données et de les restaurer ultérieurement.

Cette fonctionnalité est essentielle puisque l'application fonctionne sans serveur.

## 10.2 Exportation

Créer un bouton permettant d'exporter l'ensemble des données dans un fichier JSON.

Le fichier doit contenir :
- Informations générales.
- Comptes.
- Soldes initiaux.
- Catégories.
- Opérations.
- Virements.
- Opérations récurrentes.
- Paramètres de prévision.
- Paramètres de l'application.

Le fichier doit être structuré et versionné afin de permettre une évolution future du format.

## 10.3 Importation

Créer un bouton permettant de sélectionner un fichier JSON.

Lors de l'importation :
- Vérifier la validité du fichier.
- Vérifier la structure des données.
- Vérifier la version du format.
- Présenter un récapitulatif des données détectées.
- Demander confirmation avant toute modification.

Prévoir deux modes :

1. Remplacement complet des données existantes.
2. Fusion avec les données existantes.

En mode fusion, détecter les doublons à partir des identifiants uniques des éléments.

Une sauvegarde préalable doit être proposée avant le remplacement.

## 10.4 Sécurité des données

L'importation ne doit jamais écraser les données existantes sans confirmation.

Les erreurs d'importation doivent être expliquées clairement.

---

# 11. Tableau de bord général

Créer un écran d'accueil présentant une synthèse immédiate de la situation financière du foyer.

Éléments à afficher :

- Solde total des comptes.
- Total des revenus du mois.
- Total des dépenses du mois.
- Épargne réalisée.
- Solde disponible.
- Dépenses à venir.
- Revenus à venir.
- Prévision de fin de mois.

Ajouter des graphiques simplifiés et des raccourcis vers les autres écrans.

Prévoir un sélecteur de période.

---

# 12. Paramètres et ergonomie

## 12.1 Paramètres

- Devise : euro par défaut.
- Format des dates : français.
- Premier jour de la semaine : lundi.
- Gestion des couleurs.
- Paramètres des moyennes historiques.
- Durée de projection du prévisionnel.
- Gestion des sauvegardes.

## 12.2 Ergonomie

L'application doit proposer :
- Une interface moderne et professionnelle.
- Une navigation simple.
- Un affichage responsive.
- Des tableaux lisibles.
- Des graphiques interactifs.
- Des formulaires faciles à utiliser.
- Des confirmations avant suppression.
- Des messages d'erreur compréhensibles.

Prévoir un thème clair et un thème sombre.

---

# 13. Règles de gestion importantes

1. Une dépense diminue le solde d'un compte.
2. Un revenu augmente le solde d'un compte.
3. Un virement diminue un compte et augmente l'autre sans modifier le total global du foyer.
4. Une opération prévisionnelle ne modifie jamais le solde réel.
5. Une opération récurrente génère des occurrences prévisionnelles.
6. Les occurrences déjà réalisées ne doivent pas être générées une seconde fois.
7. Les moyennes historiques sont calculées à partir des opérations réelles.
8. Les prévisions par catégorie doivent éviter de compter deux fois les dépenses déjà prévues par récurrence.
9. Les filtres des graphiques doivent être synchronisés.
10. Toutes les modifications doivent être sauvegardées automatiquement.

---

# 13bis. Données de test - test-data.js

## 13bis.1 Objectif

Le fichier `test-data.js` fournit un **générateur de données complètes** pour tester l'application avec des données réalistes.

## 13bis.2 Contenu généré

### Comptes (4 au total)
1. **Compte Courant** (3 014 € initial) - Compte principal
2. **Compte Épargne** (15 000 € initial) - Épargne à long terme
3. **Livret A** (8 500 € initial) - Livret d'épargne réglementaire
4. **Compte Conjoint** (5 000 € initial) - Compte partagé

### Opérations (500+ sur 24 mois)
- **Revenus mensuels** : Salaire (2 800 €), Allocations (150 €)
- **Dépenses récurrentes** : Loyer (1 200 €), Charges (eau, électricité)
- **Dépenses variables** : 
  - Courses alimentaires (4x/mois)
  - Restaurants (1-2x/mois)
  - Carburant (1-2x/mois)
  - Shopping (1-2x/mois)
  - Loisirs (occasionnel)
- **Abonnements mensuels** : Netflix (15 €), Spotify (9,99 €)
- **Assurances trimestrielles** : Auto (180-230 €)
- **Virements mensuels** : Vers compte épargne (500 €)
- **Intérêts** : Sur Livret A (trimestriels)

### Catégories (25 total)
- **18 catégories de dépenses** avec icônes emoji
- **7 catégories de revenus** avec icônes emoji

## 13bis.3 Utilisation

### Charger les données de test
```javascript
// Ouvrir la console du navigateur (F12 ou Ctrl+Shift+I)
TestDataGenerator.loadTestData();

// Ou alias court :
TestData.loadTestData();
```

La console affichera :
```
✅ Données de test chargées!
📊 Statistiques:
   - Comptes: 4
   - Opérations: 500+
   - Catégories: 25
```

### Réinitialiser les données
```javascript
TestDataGenerator.clearData();
```

### Exporter les données au format JSON
```javascript
const json = TestDataGenerator.exportAsJSON();
console.log(json);
```

## 13bis.4 Structure des données générées

```json
{
  "accounts": [...],
  "operations": [...],
  "categories": [...],
  "recurring": [],
  "lastAccountId": "acc_001",
  "settings": {
    "currency": "€",
    "dateFormat": "fr",
    "theme": "light",
    "historyPeriod": "6",
    "forecastDuration": "3"
  }
}
```

## 13bis.5 Cas de test couverts

Les données générées permettent de tester :

- ✅ Affichage du tableau de bord avec données réelles
- ✅ Calcul des soldes par compte
- ✅ Totaux de revenus et dépenses mensuels
- ✅ Filtrage par période
- ✅ Filtrage par catégorie
- ✅ Filtrage par compte
- ✅ Affichage des tendances mensuelles
- ✅ Comparaison des périodes
- ✅ Visualisation des virements
- ✅ Gestion des opérations par compte

---

# 14. Critères de validation

L'application sera considérée comme fonctionnelle lorsque les tests suivants seront réussis :

- Création de plusieurs comptes.
- Ajout de revenus et dépenses.
- Modification et suppression d'opérations.
- Création de catégories personnalisées.
- Gestion des virements entre comptes.
- Création de dépenses et revenus récurrents.
- Génération correcte des occurrences futures.
- Calcul automatique des moyennes par catégorie.
- Affichage des prévisions hebdomadaires et mensuelles.
- Consultation des statistiques par période.
- Fonctionnement du cross-filtering.
- Affichage du détail des opérations après sélection d'un graphique.
- Exportation complète des données JSON.
- Importation et restauration des données JSON.
- Conservation des données après fermeture et réouverture du navigateur.
- Absence de doublons après plusieurs importations.
- Utilisation correcte sur ordinateur et smartphone.

---

# 15. Évolutions possibles

Ces fonctionnalités ne sont pas obligatoires pour la première version, mais pourront être ajoutées ultérieurement :

- Gestion de plusieurs foyers.
- Gestion des budgets maximums par catégorie.
- Alertes lorsque les dépenses dépassent un seuil.
- Objectifs d'épargne.
- Simulation de projets et de crédits.
- Comparaison annuelle.
- Export CSV et Excel.
- Impression de rapports PDF.
- Synchronisation entre plusieurs appareils.
- Installation en application PWA.

---

# 16. Priorité de développement

Le développement doit être effectué progressivement.

### Version 1 : gestion des données
- Comptes.
- Catégories.
- Opérations.
- Virements.
- Stockage local.
- Importation et exportation JSON.

### Version 2 : gestion récurrente
- Dépenses récurrentes.
- Revenus récurrents.
- Génération des occurrences.
- Gestion des opérations réalisées.

### Version 3 : analyse
- Tableau de bord.
- Analyse par compte.
- Analyse par catégorie.
- Sélection des périodes.
- Graphiques interactifs.
- Cross-filtering.

### Version 4 : prévisionnel
- Calcul automatique des moyennes.
- Prévisions hebdomadaires.
- Prévisions mensuelles.
- Projection des soldes.
- Comparaison entre réel et prévisionnel.

### Version 5 : finalisation
- Optimisation mobile.
- Thème sombre.
- Amélioration ergonomique.
- Tests complets.
- Corrections et validation.
