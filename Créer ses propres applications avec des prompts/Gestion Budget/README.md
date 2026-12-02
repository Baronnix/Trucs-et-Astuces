# 💰 Application de Gestion de Budget Familial

**Documentation à jour :** [guide utilisateur HTML](documentation/GUIDE_UTILISATEUR.html) · [spécification fonctionnelle et technique](specifications/SPECIFICATION_ACTUELLE.md). Les fonctionnalités incomplètes et leurs limites y sont signalées.

Une application web moderne et responsive pour gérer vos revenus, dépenses et prévoir votre budget familial.

## 🚀 Caractéristiques principales

### Version 1 implémentée
- ✅ **Gestion des comptes** : Créer et gérer plusieurs comptes bancaires
- ✅ **Opérations** : Enregistrer revenus, dépenses et virements
- ✅ **Catégories** : 25 catégories pré-définies (personnalisables)
- ✅ **Stockage local** : Toutes les données sauvegardées localement
- ✅ **Tableau de bord** : Vue d'ensemble financière
- ✅ **Interface responsive** : Compatible desktop, tablet et mobile
- ✅ **Thème sombre/clair** : Basculez entre les deux modes

## 📋 Fonctionnalités par écran

### 📊 Tableau de bord
- Solde total de tous les comptes
- Total des revenus du mois
- Total des dépenses du mois
- Épargne réalisée
- Résumé des comptes
- Top des dépenses et revenus

### 🏦 Gestion des comptes
- Créer nouveaux comptes
- Modifier les détails des comptes
- Voir le solde de chaque compte
- Archiver/désactiver des comptes
- Associer une couleur à chaque compte

### 📋 Opérations
- Enregistrer revenus et dépenses
- Effectuer des virements entre comptes
- Ajouter des détails (libellé, description, commentaire)
- Filtrer par compte, catégorie, type, date
- Opérations triées de la plus récente à la plus ancienne ; les trois derniers mois sont affichés par défaut. Effacez les dates pour consulter tout l'historique.
- Totaux des revenus et dépenses des opérations affichées, actualisés selon les filtres (hors virements)
- Modifier ou supprimer des opérations

### 🏷️ Catégories
- Catégories de dépenses (18 par défaut)
- Catégories de revenus (7 par défaut)
- Créer des catégories personnalisées
- Choisir la couleur de chaque catégorie et l'appliquer aux graphiques ; une palette pastel peut être appliquée à toutes les catégories après confirmation.

### 📈 Analyse
- Statistiques par période
- Tableau récapitulatif par catégorie
- Affichage des dépenses
- Graphique des dépenses par catégorie, mis à jour selon la période et les comptes sélectionnés
- Deux barres empilées par mois pour les revenus et les dépenses, avec une sélection multiple de catégories partagée avec le graphique circulaire. Cliquez sur les segments ou les légendes pour filtrer les graphiques ; le résumé et le tableau conservent les filtres de période et de comptes.

### 🔮 Prévisionnel
- Tableau des moyennes historiques
- Totaux des périodes prévues et des moyennes par catégorie, affichés en haut de chaque tableau
- Projections futures (à développer)

### 💾 Importation/Exportation
- Exporter toutes les données en JSON
- Importer un fichier JSON sauvegardé
- Restaurer complètement vos données

### ⚙️ Paramètres
- Choix de la devise
- Format des dates
- Thème clair/sombre
- Paramètres de prévision

## 🛠️ Installation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Pas de serveur ni d'installation requise

### Utilisation
1. Téléchargez ou clonez les fichiers
2. Ouvrez `index.html` dans votre navigateur
3. Commencez à ajouter vos comptes et opérations

**Remarque** : Les données sont stockées localement dans votre navigateur et n'accèdent jamais à Internet.

### Application Windows portable

Lancez `Budget Family.exe` dans le dossier `portable/Budget Family-win32-x64`. Aucune installation n'est nécessaire sur Windows 64 bits. Conservez et déplacez tout ce dossier : les données de l'application sont enregistrées dans son sous-dossier `data`. Le dossier doit être accessible en écriture.

L'application portable commence vide et ne partage pas automatiquement les données du navigateur. Pour les transférer, exportez-les en JSON depuis la version HTML, puis importez ce fichier dans l'application portable. Exportez régulièrement vos données pour les sauvegarder.

Pour réduire la taille du dossier sans installation, la version portable conserve les ressources de langue française et anglaise. L'exécutable lui-même contient toujours le moteur Electron.

Pour reconstruire la version portable après une modification, installez les dépendances dans `desktop` avec `npm install`, puis lancez `npm run build` depuis ce dossier. La construction refuse d'écraser une version portable existante afin de protéger ses données ; déplacez ou sauvegardez-la avant de reconstruire.

## 📁 Structure des fichiers

```
budget-app/
├── desktop             # contains the files used to build the Windows portable application
├── documentation       # User Guide
├── html                # The html application
├── portable            # The Windows portable application
├── specifications      # Specification
├── tests               # Tests data
└── README.md           # Ce fichier
```

## 🎨 Architecture de l'application

### Gestionnaires de données
- **StorageManager** : Gère la persistance des données (localStorage)
- **AccountManager** : Crée, modifie et calcule les soldes des comptes
- **OperationManager** : Gère les revenus, dépenses et virements
- **CategoryManager** : Gère les catégories d'opérations
- **UIManager** : Gère l'affichage et les interactions

### Stockage
Toutes les données sont stockées dans `localStorage` sous la clé `appState` :
- Comptes (accounts)
- Opérations (operations)
- Catégories (categories)
- Paramètres (settings)

## 📊 Données sauvegardées

La structure JSON exportée contient :
```json
{
  "accounts": [...],
  "operations": [...],
  "categories": [...],
  "recurring": [...],
  "settings": {...}
}
```

## 🔒 Sécurité et vie privée

- ✅ Toutes les données restent sur votre appareil
- ✅ Aucune transmission sur Internet
- ✅ Vous êtes propriétaire de vos données
- ✅ Export/Import en JSON standard

## 📱 Responsive Design

L'application est optimisée pour :
- 💻 Ordinateurs de bureau
- 📱 Smartphones
- 📱 Tablettes

Navigation automatiquement adaptée selon la taille de l'écran.

## 🎯 Évolutions futures

Appropriez-vous cette base et enrichissez comme vous le souhaitez.

## 🐛 Dépannage

### Les données ne se sauvegardent pas
- Vérifiez que localStorage est activé dans votre navigateur
- Vérifiez l'espace disponible (minimum 1 MB recommandé)
- Essayez d'exporter vos données régulièrement

### Le thème sombre ne persiste pas
- Vérifiez que localStorage est activé
- Le thème est sauvegardé après chaque changement

### Les modales ne se ferment pas
- Cliquez sur le X ou en dehors de la modale
- Rechargez la page si le problème persiste

## 💡 Conseils d'utilisation

1. **Sauvegarde régulière** : Exportez vos données mensuellement
2. **Catégories claires** : Utilisez des noms explicites
3. **Données cohérentes** : Enregistrez les opérations rapidement
4. **Vérification** : Confrontez régulièrement avec vos relevés

## 📞 Support

Pour tout bug ou suggestion, veuillez consulter la section issues.

## 📄 Licence

Libre d'utilisation, de modification et de diffusion.

---

**Développé avec ❤️ pour votre gestion financière**
