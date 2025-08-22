# Configuration de l'API Spoonacular

## 🍕 Intégration de l'API Spoonacular dans FoodieApp

### 📋 Prérequis

1. **Compte Spoonacular** : Créez un compte gratuit sur [Spoonacular](https://spoonacular.com/food-api)
2. **Clé API** : Obtenez votre clé API depuis votre dashboard Spoonacular

### 🔧 Configuration

#### 1. Obtenir une clé API Spoonacular

1. Allez sur [https://spoonacular.com/food-api](https://spoonacular.com/food-api)
2. Cliquez sur "Get a Free API Key"
3. Créez un compte ou connectez-vous
4. Copiez votre clé API depuis le dashboard

#### 2. Mettre à jour la configuration

Modifiez le fichier `src/config/api.js` :

```javascript
export const SPOONACULAR_CONFIG = {
  API_KEY: 'VOTRE_CLE_API_ICI', // Remplacez par votre vraie clé API
  BASE_URL: 'https://api.spoonacular.com',
  // ... reste de la configuration
};
```

### 🚀 Fonctionnalités de l'API

#### ✅ Fonctionnalités implémentées

1. **Récupération des restaurants** via `/food/restaurants/search`
2. **Récupération des menus** via `/recipes/complexSearch`
3. **Gestion d'erreurs robuste** avec fallback vers les données mockées
4. **Indicateur de statut API** en temps réel
5. **Configuration centralisée** pour faciliter la maintenance

#### 📊 Endpoints utilisés

- **Restaurants** : `GET /food/restaurants/search`
  - Paramètres : `query`, `cuisine`, `number`, `addRestaurantInformation`
  
- **Recettes/Menus** : `GET /recipes/complexSearch`
  - Paramètres : `cuisine`, `number`, `addRecipeInformation`, `fillIngredients`

### 🛡️ Gestion d'erreurs

L'application gère automatiquement les erreurs suivantes :

- **401** : Clé API invalide → Utilisation des données mockées
- **402** : Quota épuisé → Utilisation des données mockées
- **429** : Trop de requêtes → Utilisation des données mockées
- **500/503** : Erreurs serveur → Utilisation des données mockées

### 📱 Interface utilisateur

#### Indicateur de statut API

Un indicateur en haut à droite de l'écran affiche :
- ✅ **Vert** : API fonctionnelle
- ⚠️ **Orange** : Quota épuisé ou clé invalide
- ❌ **Rouge** : Erreur de connexion

### 🔄 Fallback automatique

Si l'API Spoonacular n'est pas disponible, l'application utilise automatiquement :

1. **Restaurants mockés** : 6 restaurants avec des données réalistes
2. **Menus mockés** : Menus spécialisés par type de cuisine
3. **Images** : Images Unsplash de haute qualité

### 📈 Limites de l'API gratuite

- **150 requêtes par jour** pour le plan gratuit
- **Pas de données en temps réel** pour les restaurants
- **Limitation géographique** pour certains endpoints

### 🛠️ Développement

#### Tester l'API

```bash
# Vérifier le statut de l'API
curl "https://api.spoonacular.com/food/restaurants/search?apiKey=VOTRE_CLE&query=restaurant&number=1"
```

#### Debugging

Les logs de l'API sont affichés dans la console du navigateur :
- Tentatives de connexion
- Réponses de l'API
- Erreurs et fallbacks

### 🔐 Sécurité

⚠️ **Important** : Ne commitez jamais votre clé API dans le code source !

Pour la production, utilisez des variables d'environnement :

```javascript
// .env
REACT_APP_SPOONACULAR_API_KEY=votre_cle_api

// src/config/api.js
API_KEY: process.env.REACT_APP_SPOONACULAR_API_KEY || 'clé_par_défaut'
```

### 📚 Ressources

- [Documentation Spoonacular](https://spoonacular.com/food-api/docs)
- [Guide d'utilisation](https://spoonacular.com/food-api/docs#Restaurants)
- [Limites et quotas](https://spoonacular.com/food-api/pricing)

### 🎯 Prochaines étapes

1. **Obtenir une clé API** Spoonacular
2. **Mettre à jour la configuration** dans `src/config/api.js`
3. **Tester l'application** avec l'API réelle
4. **Configurer les variables d'environnement** pour la production

---

**Note** : L'application fonctionne parfaitement avec les données mockées même sans clé API Spoonacular !
