# Créer ses propres applications gratuitement avec l'IA et GitHub Copilot

## 1. Objectif du tutoriel

Pourquoi payer plusieurs abonnements pour des applications que l'on pourrait créer soi-même ?

Aujourd'hui, grâce à l'intelligence artificielle et notamment à **GitHub Copilot**, il est possible de développer ses propres applications sans nécessairement maîtriser la programmation.

Dans ce tutoriel, nous allons découvrir comment utiliser **Visual Studio Code et GitHub Copilot** pour créer nos propres interfaces graphiques adaptées à nos besoins.

L'objectif est de pouvoir remplacer certaines applications payantes par des solutions personnelles, développées sur mesure et utilisables directement depuis son navigateur Internet.

### 📺 Vidéo

Lien Youtube: [https://www.youtube.com/watch?v=OwqsR_-o-ag](https://www.youtube.com/watch?v=OwqsR_-o-ag)

### Quelques exemples d'applications réalisables

- **Gestion de budget familial :** suivre ses revenus, ses dépenses, ses comptes bancaires et ses catégories de dépenses.
- **Liste de tâches (To-Do List) :** organiser son quotidien, créer des tâches et définir des dates limites.
- **Gestion de projets :** suivre l'avancement de différents projets personnels.
- **Gestion de comptes :** centraliser différentes informations dans une interface personnalisée.
- **Suivi de consommation :** suivre sa consommation électrique, d'eau ou de chauffage.
- **Gestion de collections :** inventorier ses objets, ses équipements ou ses outils.

Le principe est simple : nous allons décrire à l'IA ce que nous souhaitons obtenir, puis lui demander de générer le code nécessaire pour construire notre application.

Nous pourrons ensuite lui demander de modifier, améliorer et faire évoluer notre application en fonction de nos besoins.

**À la fin de ce tutoriel, nous aurons créé une première application de gestion de tâches entièrement personnalisable.**

## 2. Matériel et logiciels nécessaires

Pas besoin d'un ordinateur particulièrement puissant ni d'investir dans des logiciels coûteux.

### Matériel

- Un ordinateur sous Windows, Linux ou macOS.
- Une connexion Internet.
- Un navigateur Internet (Chrome, Firefox, Edge...).

### Logiciels et services

| Logiciel / Service | Utilisation |
|---|---|
| Visual Studio Code | Éditeur de code |
| GitHub | Création et gestion du compte |
| GitHub Copilot | Assistant IA pour générer le code |
| Navigateur Internet | Tester notre application |

### Coût

Visual Studio Code est gratuit.

GitHub propose différentes formules pour Copilot, dont une formule gratuite avec des quotas d'utilisation. Les limites et fonctionnalités disponibles peuvent évoluer.

L'objectif est donc de commencer avec les outils gratuits et de vérifier si leurs limites sont suffisantes pour notre utilisation.

## 3. Installer Visual Studio Code

Visual Studio Code est un éditeur de code développé par Microsoft.

Il va nous permettre de créer, modifier et organiser les fichiers qui constitueront notre application.

### Étape 1 : Télécharger Visual Studio Code

Rendez-vous sur le site officiel :

https://code.visualstudio.com/

Téléchargez la version correspondant à votre système d'exploitation.

### Étape 2 : Installer le logiciel

Lancez l'installation et conservez les paramètres par défaut.

Sous Windows, vous pouvez notamment activer les options permettant :
- D'ajouter Visual Studio Code au PATH.
- D'ouvrir un dossier avec Visual Studio Code depuis l'explorateur Windows.
- D'associer les fichiers de code à Visual Studio Code.

### Étape 3 : Premier lancement

Lancez Visual Studio Code.

Vous arrivez sur l'écran d'accueil qui permet notamment :
- D'ouvrir un projet existant.
- De créer un nouveau projet.
- D'installer des extensions.
- De personnaliser l'environnement de développement.

Nous allons maintenant préparer notre compte GitHub pour utiliser Copilot.

## 4. Créer un compte GitHub

GitHub est une plateforme qui permet notamment d'héberger et de gérer du code informatique.

Nous allons l'utiliser pour connecter GitHub Copilot à Visual Studio Code.

Si vous possédez déjà un compte GitHub, vous pouvez passer directement à la section suivante.

### Étape 1 : Accéder à GitHub

Rendez-vous sur :

https://github.com/

Cliquez sur **Sign up** pour créer un compte.

### Étape 2 : Créer son compte

Suivez les différentes étapes :
- Saisissez votre adresse e-mail.
- Choisissez un identifiant.
- Définissez un mot de passe.
- Effectuez les éventuelles vérifications demandées.

Validez ensuite votre adresse e-mail si nécessaire.

### Étape 3 : Vérifier les offres GitHub Copilot

Rendez-vous sur :

https://github.com/features/copilot

Consultez les différentes formules disponibles.

Pour commencer, la formule gratuite peut suffire pour découvrir Copilot et réaliser quelques projets personnels.

Attention : 
* la formule gratuite comporte des limites d'utilisation. Si vous développez régulièrement, vous pourrez éventuellement envisager une formule payante.
* ici copilot est utilisez mais évaluez les différentes alternatives pour comparer prix et limitations en fonctions de vos besoins


## 5. Connecter GitHub à Visual Studio Code

Nous avons maintenant notre compte GitHub. Il faut le connecter à Visual Studio Code.

### Étape 1 : Ouvrir Visual Studio Code

Lancez Visual Studio Code.

En bas à gauche de la fenêtre, cliquez sur l'icône représentant un compte utilisateur.

### Étape 2 : Se connecter à GitHub

Sélectionnez l'option permettant de vous connecter avec GitHub.

Votre navigateur Internet va s'ouvrir et vous demander d'autoriser Visual Studio Code à accéder à votre compte.

Validez l'autorisation.

Revenez ensuite dans Visual Studio Code.

Votre compte GitHub doit maintenant être connecté.

### Étape 3 : Vérifier la connexion

Vous pouvez vérifier que votre compte apparaît bien dans l'interface de Visual Studio Code.

Nous allons maintenant installer et utiliser GitHub Copilot.

## 6. Installer et découvrir GitHub Copilot

GitHub Copilot est un assistant de programmation basé sur l'intelligence artificielle.

Il peut notamment :
- Générer du code à partir d'une simple description.
- Créer des fichiers et des dossiers.
- Corriger des erreurs.
- Modifier une interface graphique.
- Ajouter de nouvelles fonctionnalités.
- Expliquer le fonctionnement du code.

### Étape 1 : Installer l'extension

Dans Visual Studio Code :

1. Ouvrez l'onglet Extensions.
2. Recherchez **GitHub Copilot**.
3. Installez l'extension officielle.
4. Installez également GitHub Copilot Chat si celui-ci est proposé séparément.
5. Vérifiez que vous êtes bien connecté à votre compte GitHub.

### Étape 2 : Ouvrir Copilot Chat

Dans Visual Studio Code, ouvrez l'interface Copilot Chat.

Vous pouvez maintenant dialoguer avec l'intelligence artificielle.

Selon la version de Copilot et les fonctionnalités disponibles dans votre formule, vous pourrez choisir différents modèles ou modes de travail.

Pour notre tutoriel, nous allons utiliser le mode permettant à Copilot de travailler sur plusieurs fichiers du projet.

### Étape 3 : Créer un dossier pour notre application

Avant de commencer, créons un dossier qui accueillera notre projet.

Par exemple :

`C:\MesApplications\TodoList`

Dans Visual Studio Code :

1. Cliquez sur Fichier.
2. Sélectionnez Ouvrir un dossier.
3. Sélectionnez le dossier `TodoList`.
4. Validez.

Notre environnement est maintenant prêt.

## 7. Premier projet : créer une application de gestion de tâches

Nous allons maintenant passer à la partie intéressante : demander à Copilot de créer notre première application.

Le but est de réaliser une interface graphique de gestion de tâches (To-Do List).

Nous voulons une application simple, moderne et agréable à utiliser.

### Fonctionnalités souhaitées

Notre application devra permettre de :

- Ajouter une nouvelle tâche.
- Donner un titre à chaque tâche.
- Ajouter une description.
- Définir une date limite de réalisation.
- Modifier une tâche existante.
- Supprimer une tâche.
- Marquer une tâche comme terminée.
- Afficher les tâches en cours et les tâches terminées.
- Trier les tâches par date limite.
- Identifier visuellement les tâches en retard.
- Filtrer les tâches selon leur état.

Nous souhaitons également que les données soient conservées lorsque nous fermons le navigateur.

Pour cette première version, nous allons utiliser le stockage local du navigateur (`localStorage`). Cela permet de conserver les données sur l'ordinateur sans avoir besoin d'un serveur ou d'une base de données.

Attention : les données restent stockées dans le navigateur utilisé. Elles ne sont pas automatiquement synchronisées entre plusieurs appareils.

### 7.1. Le prompt à donner à GitHub Copilot

Copiez le prompt suivant dans Copilot Chat.

L'objectif est de lui donner un maximum d'informations pour obtenir une première version fonctionnelle sans devoir tout recommencer.

#### Prompt de génération de l'application

```text
Je souhaite créer une application web personnelle de gestion
de tâches (To-Do List).

Tu dois développer une véritable interface graphique moderne,
ergonomique et responsive.

OBJECTIF :
Créer une application permettant de gérer mes tâches
quotidiennes et de suivre leurs dates limites.

TECHNOLOGIES :
- HTML
- CSS
- JavaScript
- Aucun framework obligatoire.
- Pas de serveur nécessaire.
- Utiliser localStorage pour sauvegarder les données.

STRUCTURE :
Organise le projet avec des fichiers séparés :
- index.html
- style.css
- script.js

INTERFACE GRAPHIQUE :

Je souhaite une interface moderne, claire et agréable,
avec un tableau de bord présentant :

1. Un en-tête avec le nom de l'application.
2. Un bouton pour ajouter une tâche.
3. Un compteur du nombre total de tâches.
4. Un compteur des tâches terminées.
5. Un compteur des tâches restantes.
6. Un compteur des tâches en retard.

GESTION DES TÂCHES :

Chaque tâche doit contenir :
- Un identifiant unique.
- Un titre obligatoire.
- Une description facultative.
- Une date de création.
- Une date limite de réalisation.
- Un statut : à faire ou terminée.
- Une priorité : basse, normale ou haute.

FONCTIONNALITÉS :

Je dois pouvoir :
- Ajouter une tâche.
- Modifier une tâche existante.
- Supprimer une tâche.
- Marquer une tâche comme terminée.
- Réactiver une tâche terminée.
- Définir ou modifier sa date limite.
- Modifier sa priorité.

AFFICHAGE :

Les tâches doivent être présentées sous forme de cartes
ou de lignes dans une interface lisible.

Utilise des couleurs différentes pour identifier :
- Les tâches normales.
- Les tâches prioritaires.
- Les tâches terminées.
- Les tâches en retard.

Les tâches en retard doivent être facilement identifiables.

FILTRES :

Ajoute des filtres permettant d'afficher :
- Toutes les tâches.
- Les tâches à faire.
- Les tâches terminées.
- Les tâches en retard.
- Les tâches prioritaires.

Ajoute également un système de tri par date limite.

SAUVEGARDE :

Toutes les modifications doivent être automatiquement
sauvegardées dans localStorage.

Lorsque je ferme puis rouvre l'application,
je dois retrouver mes tâches.

DESIGN :

Je souhaite une interface :
- Moderne.
- Responsive pour ordinateur, tablette et smartphone.
- Avec une présentation soignée.
- Avec des boutons et des icônes facilement identifiables.
- Avec une navigation simple.

CONTRAINTES :

- Le code doit être propre et organisé.
- Évite les dépendances inutiles.
- Vérifie que toutes les fonctionnalités fonctionnent.
- Prévois une confirmation avant la suppression d'une tâche.
- Gère les erreurs éventuelles.
- Ne crée pas de fonctionnalités fictives.
- Ne laisse aucun bouton sans action.

IMPORTANT :

Commence par créer tous les fichiers nécessaires.
Ensuite, vérifie le fonctionnement général de l'application.
Corrige les erreurs que tu détectes.

Je souhaite pouvoir lancer l'application simplement
en ouvrant le fichier index.html dans mon navigateur.

Explique-moi ensuite comment utiliser l'application
et comment modifier son apparence ou ajouter
de nouvelles fonctionnalités.
```

### 7.2. Laisser Copilot générer l'application

Une fois le prompt envoyé, Copilot va analyser notre demande et commencer à générer les différents fichiers.

Selon le mode utilisé, il pourra proposer des modifications ou créer directement les fichiers dans notre projet.

Il faut prendre le temps de vérifier les modifications proposées et d'autoriser les actions nécessaires.

Nous devons notamment retrouver :
- `index.html`
- `style.css`
- `script.js`

Ces trois fichiers constituent la base de notre application.

### 7.3. Tester notre application

Une fois la génération terminée :

1. Ouvrez le dossier du projet.
2. Repérez le fichier `index.html`.
3. Ouvrez-le dans votre navigateur.
4. Testez les différentes fonctionnalités.

Vérifiez notamment :
- L'ajout d'une tâche.
- La modification d'une tâche.
- La suppression d'une tâche.
- La définition d'une date limite.
- Le passage d'une tâche en terminée.
- La sauvegarde des données après fermeture du navigateur.

Si quelque chose ne fonctionne pas, retournez dans Copilot Chat et décrivez précisément le problème.

Par exemple :

```text
Lorsque je coche une tâche comme terminée,
son statut change bien visuellement mais elle
réapparaît comme non terminée après avoir
rechargé la page.

Analyse le code et corrige le problème.

Vérifie également que toutes les modifications
sont correctement sauvegardées dans localStorage.
```

## 8. Faire évoluer son application avec Copilot

L'un des grands avantages de cette méthode est que nous ne sommes pas obligés de nous arrêter à la première version.

Nous pouvons demander à Copilot d'ajouter progressivement de nouvelles fonctionnalités.

Voici quelques exemples de demandes :

### Ajouter un système de catégories

```text
Ajoute un système de catégories pour mes tâches.

Je souhaite pouvoir créer mes propres catégories,
par exemple :
- Maison
- Travail
- Administratif
- Courses
- Loisirs

Chaque tâche doit pouvoir être associée à une catégorie.

Ajoute également un filtre permettant d'afficher
uniquement les tâches d'une catégorie.
```

### Ajouter un calendrier

```text
Ajoute une vue calendrier à mon application.

Je souhaite pouvoir visualiser mes tâches
en fonction de leurs dates limites.

Permets de naviguer entre les différents mois
et d'afficher les tâches directement dans le calendrier.
```

### Ajouter un système d'exportation

```text
Ajoute une fonctionnalité permettant d'exporter
toutes mes tâches dans un fichier JSON.

Ajoute également une fonction d'importation
pour pouvoir restaurer mes données à partir
d'un fichier JSON précédemment exporté.

Vérifie que l'importation ne détruit pas
mes données existantes sans confirmation.
```

### Améliorer le design

```text
Améliore le design général de mon application.

Je souhaite obtenir une interface plus moderne,
avec un tableau de bord, des cartes statistiques,
une meilleure organisation des tâches
et une navigation plus agréable.

Conserve toutes les fonctionnalités existantes.
Ne supprime aucune fonctionnalité.
```

Le principe est de procéder progressivement : une fonctionnalité à la fois, puis de tester le résultat avant de continuer.

## 9. Quelques précautions importantes

Créer ses propres applications est très intéressant, mais il faut garder quelques points à l'esprit.

### Sécurité des données

Une application utilisant uniquement HTML, CSS, JavaScript et localStorage est adaptée à des usages personnels simples.

En revanche :
- Ne stockez pas vos mots de passe bancaires.
- Ne stockez pas de données confidentielles sans protection adaptée.
- Les données du navigateur peuvent être supprimées.
- Les données ne sont pas automatiquement synchronisées entre plusieurs appareils.

### Sauvegarde

Prenez l'habitude de demander à Copilot d'ajouter des fonctions d'exportation et d'importation de données.

C'est particulièrement important pour une application de gestion de budget ou de comptes personnels.

### Vérification du code

Même si Copilot génère le code, il faut tester les fonctionnalités.

L'intelligence artificielle peut produire des erreurs, oublier certaines contraintes ou modifier une fonctionnalité qui fonctionnait auparavant.

N'hésitez pas à lui demander d'expliquer les modifications et de vérifier les fonctionnalités existantes après chaque évolution.

### Applications plus avancées

Pour aller plus loin, il sera possible d'utiliser :
- Une base de données pour conserver les informations.
- Un serveur pour accéder à l'application depuis plusieurs appareils.
- Une authentification pour protéger les accès.
- Une interface adaptée aux smartphones.
- Une solution d'hébergement personnel.

Cela permettrait notamment de transformer une petite application locale en véritable outil personnel accessible depuis plusieurs appareils.


## 10. Conclusion

Nous venons de découvrir comment utiliser l'intelligence artificielle pour créer notre propre application web, sans avoir besoin de développer chaque ligne de code manuellement.

Avec Visual Studio Code et GitHub Copilot, nous pouvons créer des outils adaptés à nos besoins et les faire évoluer au fur et à mesure.

L'intérêt est particulièrement important pour les petites applications du quotidien : pourquoi payer un abonnement pour une fonctionnalité simple lorsqu'il est possible de créer son propre outil ?

Et ce n'est qu'un début !

On pourrait très bien reprendre exactement la même méthode pour développer :
- Un gestionnaire de budget familial.
- Un outil de suivi des dépenses.
- Un gestionnaire de projets.
- Un inventaire de matériel.
- Un tableau de bord domotique.
- Un gestionnaire de documents personnels.

**La seule limite est finalement notre imagination... et notre capacité à expliquer à l'IA ce que nous souhaitons créer !**