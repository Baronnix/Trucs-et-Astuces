📋 GUIDE - Importer les données JSON 2 ans
==========================================

## Générer un nouveau fichier de test

Depuis la racine du projet, avec Node.js installé :

```powershell
node .\generate-json-updated.js
```

Le script crée `tests\data\data-tests-generated.json` en UTF-8, avec des données
fictives du 1er janvier 2024 jusqu'au jour de l'exécution. Il ne modifie pas
`tests\data\data-tests.json` ni les données de l'application. Pour éviter tout
écrasement, il refuse de remplacer un fichier `data-tests-generated.json`
existant : déplacez ou renommez ce fichier avant de relancer le script.

Pour utiliser le nouveau fichier, ouvrez **Données**, sélectionnez-le avec
**Importer un fichier** et confirmez. L'import remplace les données de la
version utilisée : exportez-les d'abord. Les mouvements d'épargne simulés sont
représentés par une dépense et un revenu et entrent dans ces totaux.
Le bouton « Charger données de test » ne charge pas ce nouveau fichier.

Les données JSON sont maintenant entièrement intégrées à l'application !

✅ NOUVELLE FONCTIONNALITÉ :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Un bouton spécial a été ajouté dans l'onglet "Données" :

📊 "Charger données de test (2 ans)"

Cliquez simplement sur ce bouton pour :
- Charger automatiquement data-2years.json
- Importer 4 comptes avec soldes
- Charger 500+ opérations sur 24 mois
- Obtenir 25 catégories pré-configurées


🚀 COMMENT UTILISER :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ÉTAPE 1 : Ouvrir l'application
  → Ouvrez index.html dans votre navigateur

ÉTAPE 2 : Aller dans l'onglet "Données"
  → Cliquez sur "💾 Données" dans la navigation

ÉTAPE 3 : Charger les données
  → Cliquez sur le bouton vert "📊 Charger données de test (2 ans)"

ÉTAPE 4 : Confirmer
  → Une pop-up demande confirmation
  → Cliquez OK pour remplacer les données

ÉTAPE 5 : Explorer
  → Les données se chargent automatiquement
  → Explorez le tableau de bord avec 2 ans de données ! 🎉


📂 FICHIERS REQUIS (DOIVENT ÊTRE DANS LE MÊME DOSSIER) :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ index.html
✅ styles.css
✅ app.js
✅ test-data.js
✅ data-2years.json  ← FICHIER JSON PRINCIPAL

Tous ces fichiers doivent être dans le même dossier !


💡 ALTERNATIVE : Importer un fichier JSON personnalisé
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Si vous voulez importer un fichier JSON différent :

1. Allez dans l'onglet "Données"
2. Cliquez sur "Importer un fichier"
3. Sélectionnez votre fichier JSON
4. Vérifiez l'aperçu
5. Confirmez l'import

Vous pouvez importer :
- data-2years.json (données de test)
- Vos propres données sauvegardées
- N'importe quel fichier JSON compatible


📊 STATISTIQUES DES DONNÉES :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Comptes (4) :
  - Compte Courant (2 500 €)
  - Compte Épargne (15 000 €)
  - Livret A (8 500 €)
  - Compte Conjoint (5 000 €)

Opérations (500+) :
  - Revenus mensuels (Salaire, Allocations, Intérêts)
  - Dépenses fixes (Loyer, Charges, Abonnements)
  - Dépenses variables (Alimentation, Restaurants, etc.)
  - Virements mensuels

Catégories (25) :
  - 18 catégories de dépenses
  - 7 catégories de revenus


🔧 DÉPANNAGE :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Q: "Fichier non trouvé"
R: Assurez-vous que data-2years.json est dans le même dossier 
   que index.html

Q: Les données ne se chargent pas
R: Vérifiez la console (F12) pour les erreurs
   Rafraîchissez la page (F5)
   Vérifiez que le fichier JSON est valide

Q: Je veux réinitialiser
R: Ouvrez la console (F12) et tapez :
   localStorage.removeItem('appState');
   location.reload();


✨ APRÈS LE CHARGEMENT :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Explorez ces sections :

📊 Tableau de bord
  → Voir solde total, revenus/dépenses mensuels

🏦 Comptes
  → Voir les 4 comptes avec leurs soldes

📋 Opérations
  → Parcourir 500+ opérations sur 2 ans

🏷️ Catégories
  → Voir les 25 catégories (Dépenses/Revenus)

📈 Analyse
  → Statistiques par catégorie

💾 Données
  → Exporter vos données au format JSON


📞 INFORMATION :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ Données entièrement importables
✅ Bouton dédié dans l'onglet "Données"
✅ Chargement automatique et instantané
✅ Confirmation avant remplacement
✅ Statistiques affichées après import
✅ Pas de configuration supplémentaire

BON BUDGET ! 🎉
