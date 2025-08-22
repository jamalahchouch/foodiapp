# 🍕 FoodieApp

Une application moderne de commande de repas en ligne développée avec React, Redux Toolkit et React Router.

## 🚀 Fonctionnalités

### Pour les utilisateurs
- **Découverte de restaurants** : Parcourir une liste de restaurants avec photos, notes et informations
- **Consultation des menus** : Voir les plats disponibles avec descriptions et prix
- **Gestion du panier** : Ajouter/supprimer des plats, modifier les quantités
- **Interface responsive** : Optimisée pour mobile, tablette et desktop
- **Gestion d'erreurs** : Messages clairs en cas de problème

### Fonctionnalités techniques
- **État global** : Gestion avec Redux Toolkit
- **Routing** : Navigation fluide avec React Router
- **API externe** : Intégration avec Spoonacular API (configurable)
- **Optimisation** : React.memo, chargement conditionnel
- **Error Handling** : ErrorBoundary et gestion d'erreurs API

## 🛠️ Technologies utilisées

- **React 19** - Interface utilisateur
- **Redux Toolkit** - Gestion d'état global
- **React Router** - Navigation
- **CSS3** - Styles modernes et responsive
- **Fetch API** - Appels HTTP

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── CartItem.js     # Article du panier
│   ├── ErrorBoundary.js # Gestion d'erreurs React
│   ├── ErrorMessage.js  # Affichage d'erreurs
│   ├── Header.js       # Navigation principale
│   ├── LoadingSpinner.js # Indicateur de chargement
│   ├── MenuItem.js     # Élément du menu
│   └── RestaurantCard.js # Carte de restaurant
├── pages/              # Pages de l'application
│   ├── CartPage.js     # Page du panier
│   ├── HomePage.js     # Page d'accueil
│   └── RestaurantPage.js # Page détail restaurant
├── store/              # Configuration Redux
│   ├── index.js        # Store principal
│   └── slices/         # Slices Redux
│       ├── cartSlice.js # Gestion du panier
│       └── restaurantsSlice.js # Gestion des restaurants
├── App.js              # Composant principal
└── index.js            # Point d'entrée
```

## 🚀 Installation et démarrage

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Installation
```bash
# Cloner le repository
git clone <repository-url>
cd foodieapp

# Installer les dépendances
npm install

# Démarrer l'application
npm start
```

L'application sera accessible à l'adresse `http://localhost:3000`

## 🔧 Configuration API

### Spoonacular API (optionnel)
Pour utiliser l'API Spoonacular au lieu des données mockées :

1. Créez un compte sur [Spoonacular](https://spoonacular.com/food-api)
2. Obtenez votre clé API
3. Remplacez `YOUR_API_KEY` dans `src/store/slices/restaurantsSlice.js`

```javascript
const response = await fetch('https://api.spoonacular.com/food/restaurants/search?apiKey=VOTRE_CLE_API&query=restaurant&number=20');
```

### Données mockées
Par défaut, l'application utilise des données mockées pour :
- Liste des restaurants
- Menus des restaurants

## 📱 Utilisation

### Navigation
- **Accueil** : Liste des restaurants disponibles
- **Restaurant** : Détails et menu d'un restaurant
- **Panier** : Gestion des articles commandés

### Fonctionnalités du panier
- ✅ Ajouter des plats
- ✅ Modifier les quantités
- ✅ Supprimer des articles
- ✅ Vider le panier
- ✅ Calcul automatique du total

## 🎨 Design

### Interface utilisateur
- Design moderne avec dégradés et ombres
- Animations fluides et transitions
- Interface responsive (mobile-first)
- Palette de couleurs cohérente

### Composants optimisés
- `React.memo` pour éviter les re-renders inutiles
- Chargement conditionnel des données
- Gestion d'état locale et globale

## 🔍 Débogage

### Outils de développement
- **React DevTools** : Inspection des composants
- **Redux DevTools** : Suivi de l'état global
- **Console** : Logs de débogage

### Gestion d'erreurs
- ErrorBoundary pour les erreurs React
- Try/catch pour les appels API
- Messages d'erreur utilisateur-friendly

## 🚀 Déploiement

### Build de production
```bash
npm run build
```

### Déploiement sur Netlify/Vercel
1. Connectez votre repository
2. Configurez la commande de build : `npm run build`
3. Déployez automatiquement

## 📝 User Stories implémentées

✅ **En tant qu'utilisateur, je veux voir la liste des restaurants récupérée depuis une API**
- Page d'accueil avec grille de restaurants
- Données mockées ou API Spoonacular

✅ **En tant qu'utilisateur, je souhaite cliquer sur un restaurant pour voir son menu détaillé**
- Navigation vers la page restaurant
- Affichage du menu avec photos et descriptions

✅ **En tant qu'utilisateur, je veux ajouter des plats à mon panier et voir le panier mis à jour en temps réel**
- Boutons "Ajouter au panier"
- Mise à jour immédiate du compteur
- Gestion des quantités

✅ **En tant qu'utilisateur, je veux être informé en cas d'erreur**
- ErrorBoundary pour les erreurs React
- Messages d'erreur API
- Boutons de retry

✅ **En tant qu'utilisateur, je souhaite une application rapide et fluide**
- Optimisation avec React.memo
- Chargement conditionnel
- Interface responsive

## 🔮 Améliorations futures

- [ ] Authentification utilisateur
- [ ] Système de commande complet
- [ ] Filtres et recherche
- [ ] Système de notation
- [ ] Notifications push
- [ ] Mode hors ligne
- [ ] Tests unitaires et d'intégration

## 📄 Licence

Ce projet est sous licence MIT.

## 👥 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche feature
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

---

**FoodieApp** - Découvrez et commandez les meilleurs restaurants ! 🍕✨
