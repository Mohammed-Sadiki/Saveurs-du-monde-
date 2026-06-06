# Réponses aux questions du projet « Saveurs du Monde »

Ce document regroupe les réponses détaillées aux questions sur le projet **Saveurs du Monde** en s'appuyant directement sur le code source de l'application (React Native, Expo, Supabase et TheMealDB).

---

## PARTIE I — Questions

### 1) Qu’est-ce que l’application Saveurs du Monde ?
**Saveurs du Monde** est une application mobile cross-platform (iOS, Android et Web) conçue avec React Native et Expo. Elle sert d'assistant culinaire interactif et d'outil de découverte de la gastronomie internationale. 

Ses principales fonctionnalités sont :
*   **Découverte et Inspiration :** Une page d'accueil avec une suggestion du jour aléatoire (qui change à chaque rafraîchissement) et des sections pour explorer les régions et les plats tendances.
*   **Fiches Recettes Complètes :** Accès aux ingrédients, mesures précises et instructions détaillées pour chaque plat.
*   **Mode Cuisine Interactif (« Cooking Mode ») :** Guidage pas-à-pas pour préparer une recette, agrémenté de minuteurs intégrés pour suivre la cuisson en temps réel.
*   **Gestion des Favoris :** Possibilité de sauvegarder ses recettes préférées (synchronisées sur le cloud via Supabase si l'utilisateur est connecté, ou stockées localement en mode hors-ligne).
*   **Liste de Courses (« Shopping List ») :** Ajout des ingrédients manquants directement depuis la fiche d'une recette, avec possibilité de cocher/décocher et de persister la liste.
*   **Personnalisation :** Profil utilisateur modifiable, prise en charge du multilinguisme (Français/Anglais) et bascule de thème graphique (Mode Clair / Mode Sombre avec accents néons).

---

### 2) Quelle est la stack technique utilisée pour développer le projet (rôle de chaque outil) ?
Le projet s'appuie sur une stack moderne axée sur l'écosystème React Native :

| Outil / Bibliothèque | Rôle dans le projet |
| :--- | :--- |
| **React Native** (v0.81.5) | Framework principal permettant de développer une application mobile native à partir d'un unique code source écrit en JavaScript/React. |
| **Expo** (v54.0.34) | Plateforme d'outils (CLI, Expo SDK, Expo Go) facilitant la création, le test en direct sur téléphone, et la compilation sans avoir à gérer directement le code natif Android/iOS. |
| **React Navigation** (v7) | Système de routage gérant la navigation globale : navigation par onglets en bas de l'écran (`BottomTabNavigator`) et navigation en pile (`NativeStackNavigator`) pour les flux de détail. |
| **Supabase** (`@supabase/supabase-js`) | Backend-as-a-Service (BaaS) hébergeant une base de données PostgreSQL. Il est utilisé pour synchroniser et persister en temps réel la table des `favoris` des utilisateurs authentifiés. |
| **Google Sign-In via Expo Auth Session** | Gère le protocole de connexion sécurisé OAuth 2.0 avec Google pour récupérer les données de profil (nom, email, photo) de l'utilisateur. |
| **Expo Notifications** (`expo-notifications`) | Utilisé pour planifier des notifications quotidiennes locales et configurer la réception de jetons (tokens) pour les notifications push distantes. |
| **AsyncStorage** (`@react-native-async-storage/async-storage`) | Base de données locale clé-valeur asynchrone sur le téléphone. Sert à stocker localement le profil utilisateur, la liste de courses, le statut d'activation des notifications et les favoris hors-ligne. |
| **TheMealDB API** | API REST externe publique utilisée pour récupérer dynamiquement la base de données des plats, catégories et recettes du monde entier. |

---

### 3) Donner la structure de votre application
Voici l'arborescence des fichiers du répertoire source (`/src`), suivie d'un schéma d'architecture des composants et services :

```text
saveurs-du-monde (root)
├── App.js                   # Point d'entrée de l'application
├── app.json                 # Fichier de configuration Expo
├── package.json             # Dépendances et scripts de démarrage
└── src
    ├── components/          # Composants UI réutilisables
    ├── context/             # Gestion globale de l'état (Context API)
    │   ├── AuthContext.js   # État d'authentification Google/Profil
    │   ├── I18nContext.js   # État de traduction/langues (FR/EN)
    │   └── ThemeContext.js  # Thème visuel (Clair, Sombre/Néon)
    ├── data/                # Fichiers de données ou traductions statiques
    ├── locales/             # Dictionnaires JSON de traduction
    ├── navigation/          # Configuration des routes
    │   ├── AppNavigator.js  # BottomTabNavigator (Accueil, Découverte, Favoris, Profil)
    │   ├── DecouverteStack.js # Pile de navigation (Cuisines -> Plats -> Détails -> Cooking)
    │   ├── ProfilStack.js   # Pile de navigation (Profil -> Infos -> À propos -> ShoppingList)
    │   ├── RootNavigation.js # Conteneur de navigation et initialisation
    │   └── navigationRef.js # Référence globale pour naviguer en dehors des composants
    ├── screens/             # Écrans de l'application
    │   ├── AboutScreen.js, AboutScreen.js, CookingModeScreen.js, CuisinesScreen.js,
    │   ├── FavorisScreen.js, MealDetailScreen.js, MyInfoScreen.js, PlatsScreen.js,
    │   ├── ProfilScreen.js, ShoppingListScreen.js
    └── services/            # Logique métier et requêtes réseau
        ├── api.js           # Appels API TheMealDB
        ├── favoris.js       # Synchronisation des favoris Supabase/Local
        ├── notifications.js # Planification et écouteurs de notifications
        ├── shoppingList.js  # Enregistrement de la liste d'achats
        └── supabase.js      # Client d'initialisation de Supabase
```

#### Diagramme d'architecture et de flux de données
```mermaid
graph TD
    App[App.js (Entrée)] --> AuthProvider[AuthContext.js]
    App --> ThemeProvider[ThemeContext.js]
    App --> I18nProvider[I18nContext.js]
    
    AuthProvider --> RootNav[RootNavigation.js]
    ThemeProvider --> RootNav
    I18nProvider --> RootNav
    
    RootNav --> AppNavigator[AppNavigator (Tab.Navigator)]
    
    AppNavigator --> AccueilTab[AccueilScreen]
    AppNavigator --> DecouverteTab[DecouverteStack]
    AppNavigator --> FavorisTab[FavorisScreen]
    AppNavigator --> ProfilTab[ProfilStack]
    
    DecouverteTab --> CuisinesList[CuisinesScreen] --> Plats[PlatsScreen] --> MealDetail[MealDetailScreen] --> CookingMode[CookingModeScreen]
    ProfilStack --> Profil[ProfilScreen] --> MyInfo[MyInfoScreen]
    ProfilStack --> About[AboutScreen]
    ProfilStack --> ShoppingList[ShoppingListScreen]
    
    MealDetail -.-> |Ajoute ingrédients| ShoppingListService[shoppingList.js]
    MealDetail -.-> |Favoris| FavorisService[favoris.js] <--> Supabase[(Supabase DB)]
    MealDetailScreen --> |Récupère détails| MealDB[TheMealDB API]
```

---

### 4) Quel est le rôle du fichier `App.js` dans votre projet ?
Dans un projet React Native / Expo, `App.js` est le **composant racine (root component)** de l'application. Son rôle est multiple :
1.  **Initialisation de l'application :** Il exécute les scripts de démarrage indispensables comme `initNotificationsQuotidiennes()` dans un hook `useEffect` pour s'assurer que le service de notifications locales est configuré dès l'ouverture.
2.  **Mise en place des Providers globaux :** Il enveloppe toute l'arborescence dans les différents contextes nécessaires au bon fonctionnement de l'application :
    *   `GestureHandlerRootView` : Requis pour les interactions tactiles complexes.
    *   `SafeAreaProvider` : Assure une gestion correcte des bordures d'écran (encoches, barres système).
    *   `ThemeProvider` : Distribue le thème (Clair/Sombre) et les couleurs néons associées.
    *   `AuthProvider` : Distribue l'état de l'utilisateur connecté avec Google OAuth.
    *   `I18nProvider` : Permet la traduction de l'interface en temps réel.
3.  **Rendu de la navigation :** Il charge `RootNavigation` qui affiche le système d'écrans approprié une fois que les ressources nécessaires (thème, langues) sont prêtes.

---

### 5) Quelle est la différence entre ScrollView et FlatList ? Quel a été votre choix pour Saveurs du Monde ?
*   **ScrollView :** Rend tous ses composants enfants en une seule fois lors du chargement initial de la page. C'est simple et parfait pour les pages à contenu court ou hétérogène (comme un formulaire ou une page statique). Cependant, si la liste contient des centaines d'éléments, cela consomme beaucoup de mémoire et ralentit l'application car tout est dessiné en arrière-plan.
*   **FlatList :** Plus performante pour les listes volumineuses ou infinies. Elle utilise le concept de "lazy rendering" (rendu paresseux) : elle ne dessine à l'écran que les éléments actuellement visibles (ou proches de la zone visible) et recycle les conteneurs des éléments qui sortent de l'écran.
*   **Choix dans Saveurs du Monde :**
    *   **FlatList** a été privilégiée pour les listes dynamiques : les régions culinaires tendances de l'accueil, les grilles de recettes dans `PlatsScreen`, les favoris dans `FavorisScreen` et la liste de courses.
    *   **ScrollView** a été utilisée pour les écrans de présentation comme `MealDetailScreen` (le détail d'une recette unique) et `AboutScreen`, car le contenu y est structuré de façon fixe (image principale, titre, bloc d'ingrédients, étapes textuelles) et sa longueur reste gérable.

---

### 6) Quelle bibliothèque avez-vous utilisée pour la navigation ?
La bibliothèque utilisée est **React Navigation** (v7). Elle regroupe plusieurs sous-packages installés dans le projet :
*   `@react-navigation/native` : Le conteneur principal (`NavigationContainer`).
*   `@react-navigation/bottom-tabs` : Pour l'affichage de la barre d'onglets principale en bas de l'écran.
*   `@react-navigation/native-stack` : Pour gérer les piles de navigation d'écrans (transitions d'empilement et boutons de retour natifs pour Android et iOS).

---

### 7) Quelle est la différence entre les props et le state ? Donnez un exemple concret pour le contexte de l'application Saveurs du Monde.
*   **Les Props (propriétés) :** Ce sont des paramètres immuables (lecture seule) transmis par un composant parent à un composant enfant. Elles permettent de personnaliser et de rendre un composant réutilisable.
*   **Le State (état) :** C'est une mémoire interne locale et mutable propre à un composant. Il est déclaré par exemple avec le hook `useState`. Lorsqu'un state est modifié (via sa fonction de mise à jour), React redessine (re-render) le composant pour refléter ce changement à l'écran.

**Exemple concret dans Saveurs du Monde :**
*   **State :** Dans l'écran `AccueilScreen.js`, la saisie de texte dans la barre de recherche est stockée dans un state :
    ```javascript
    const [recherche, setRecherche] = useState('');
    ```
    Chaque fois que l'utilisateur tape un caractère, le state `recherche` est mis à jour et l'interface affiche instantanément la nouvelle lettre.
*   **Props :** Lorsque l'utilisateur clique sur une région, `AccueilScreen` navigue vers `PlatsScreen` en transmettant la zone sélectionnée sous forme de prop/paramètre de navigation :
    ```javascript
    navigation.navigate('Plats', { area: 'Japanese' });
    ```
    Le composant `PlatsScreen` reçoit le paramètre `route.params.area` (comme une prop en lecture seule) et s'en sert pour charger les recettes correspondantes sans pouvoir modifier directement cette valeur d'origine.

---

### 8) Donnez les principaux cas d’utilisation de useEffect.
Le hook `useEffect` permet d'exécuter des effets secondaires dans les composants fonctionnels. Ses principaux cas d'utilisation sont :
1.  **Le chargement de données depuis une API (Data Fetching) au montage :** Charger des données réseau au moment où l'écran apparaît (par exemple, appeler `fetchJson()` de TheMealDB pour charger les recettes d'une catégorie).
2.  **La souscription et l'écoute d'événements (Listeners) :** Écouter des changements système comme dans `RootNavigation.js` où `useEffect` enregistre les écouteurs de clics de notifications (`installerEcouteursNotifications`).
3.  **La synchronisation de données avec le stockage persistant :** Lire ou écrire des éléments dans `AsyncStorage` (comme charger la session utilisateur au démarrage).
4.  **Le nettoyage d'effets secondaires (Clean-up) :** Détruire des minuteurs (`clearInterval`) lors de la fermeture d'un écran pour éviter des fuites de mémoire (très utilisé dans le minuteur du `CookingModeScreen`).

---

### 9) Qu’est-ce que Supabase ? Quel était son rôle dans le projet Saveurs du Monde ?
*   **Supabase** est une suite de services backend (Backend-as-a-Service ou BaaS) open-source qui fournit une base de données PostgreSQL, un système d'authentification, des fonctions Edge, du stockage et des notifications temps réel.
*   **Son rôle dans Saveurs du Monde :** Il sert de **système de stockage distant sécurisé pour les favoris de l'utilisateur**. Lorsqu'un utilisateur se connecte, l'application synchronise ses favoris avec la table PostgreSQL `favoris` de Supabase (gérée par le script `src/services/favoris.js`). Les règles de sécurité RLS (Row Level Security) de Supabase permettent de s'assurer qu'un utilisateur ne puisse lire ou modifier que ses propres favoris (associés à son identifiant utilisateur `user_id`). Si l'utilisateur n'est pas connecté ou si l'API Supabase n'est pas disponible, l'application bascule sur une persistance locale (`AsyncStorage`).

---

### 10) Quel est le rôle du Client ID Google OAuth ? Quelles sont ses étapes de création ?
*   **Rôle du Client ID Google OAuth :** C'est une clé d'identification unique délivrée par Google. Elle permet à l'application de s'authentifier auprès du serveur OAuth de Google. Elle garantit la sécurité en vérifiant que la demande d'authentification provient bien d'une application approuvée par le développeur et redirige l'utilisateur vers une page de consentement de confiance pour récupérer son profil.
*   **Étapes de création :**
    1.  **Créer un projet** sur la [Google Cloud Console](https://console.cloud.google.com/).
    2.  **Configurer l'écran de consentement OAuth (OAuth Consent Screen) :** Renseigner les informations publiques de l'application (nom, e-mail d'assistance, domaines autorisés).
    3.  **Créer des Identifiants (Credentials) :**
        *   Cliquer sur « Créer des identifiants » puis sélectionner « ID client OAuth ».
        *   **Pour le Web (développement Expo) :** Choisir « Application Web » et ajouter l'URI de redirection générée par Expo (ex: `https://auth.expo.io/@votre_user/saveurs-du-monde`).
        *   **Pour Android :** Choisir « Android », renseigner le nom de package (ex: `com.saveurs.monde`) et obtenir l'empreinte SHA-1 de signature de l'application.
        *   **Pour iOS :** Choisir « iOS » et renseigner l'identifiant Bundle ID de l'application.
    4.  **Copier et configurer les IDs :** Coller les IDs générés dans les variables d'environnement locales (dans le fichier `.env` : `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`, `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID`, etc.).

---

### 11) Quelle API avez-vous utilisée dans le cas de votre projet ?
L'application utilise l'API publique et gratuite **TheMealDB** (`https://www.themealdb.com/api.php`). Elle fournit une base de données de recettes avec les routes suivantes utilisées dans le service `api.js` :
*   `/list.php?a=list` : Liste des zones/pays culinaires.
*   `/filter.php?a=...` : Filtrage des plats par pays (ex : Japon, France).
*   `/filter.php?c=...` : Filtrage des plats par catégorie (ex : Seafood, Beef).
*   `/lookup.php?i=...` : Détails d'un plat par son identifiant unique.
*   `/search.php?s=...` : Recherche de plats par mot-clé saisi dans la barre de recherche.
*   `/random.php` : Récupération d'un plat aléatoire (pour la suggestion du jour).

---

### 12) Quels sont les états que vous avez géré lors de l’appel de cette API ?
Pendant le cycle de vie d'un appel réseau à l'API TheMealDB, l'application gère 4 états principaux :
1.  **L'état de Chargement (Loading State) :** La requête réseau est en cours. On positionne un booléen `chargement` à `true` pour afficher un composant d'attente (comme `ActivityIndicator`) afin d'avertir l'utilisateur.
2.  **L'état de Succès / Données (Success State) :** La requête a réussi. On reçoit le tableau d'objets JSON, on le stocke dans le state (ex: `setTrendingMeals(meals)`) et on repasse `chargement` à `false` pour afficher la liste de recettes.
3.  **L'état d'Erreur (Error State) :** Le réseau est indisponible ou l'API renvoie un code d'erreur HTTP. On utilise un bloc `try { ... } catch (error) { ... }` pour intercepter l'échec, éviter que l'application ne plante, et afficher une alerte d'erreur à l'utilisateur (ex: `Alert.alert('Erreur', 'Impossible de récupérer un plat.')`).
4.  **L'état Vide (Empty State) :** L'appel a fonctionné mais l'API renvoie un tableau vide (par exemple, si une recherche ne donne aucun résultat). L'interface affiche alors un message convivial (ex : *"Aucune recette ne correspond à votre recherche"*).

---

### 13) Quelle est la différence entre une notification locale et une notification push ? Donner un exemple pour l’application Saveurs du Monde.

*   **Notification Locale :**
    *   *Principe :* Elle est planifiée et déclenchée par l'application directement sur le téléphone du client. Elle ne requiert pas de connexion internet active au moment de son déclenchement, ni de serveur externe.
    *   *Exemple dans le projet :* Le rappel de recette quotidien planifié chaque matin à 9h00 (via `Notifications.scheduleNotificationAsync` dans `notifications.js` avec un déclencheur `SchedulableTriggerInputTypes.DAILY`).
*   **Notification Push (Distante) :**
    *   *Principe :* Elle est envoyée depuis un serveur distant vers le service de messagerie d'Apple (APNs) ou de Google (FCM), qui la transmet ensuite au téléphone. Elle nécessite une connexion internet et l'enregistrement préalable de l'appareil (via un Token Expo Push) sur une base de données backend.
    *   *Exemple dans le projet :* L'administrateur de l'application envoie à 18h00 un push à tous les utilisateurs pour annoncer : *"Recette spéciale de Noël disponible ! Venez découvrir la bûche chocolat-framboise !"*.
