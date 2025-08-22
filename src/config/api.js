// Configuration de l'API Spoonacular
export const SPOONACULAR_CONFIG = {
  API_KEY: '7474e431ca7847e88394a31fd3eb043c', // Clé API fonctionnelle
  BASE_URL: 'https://api.spoonacular.com',
  ENDPOINTS: {
    RESTAURANTS: '/food/restaurants/search',
    RECIPES: '/recipes/complexSearch',
    RECIPE_INFO: '/recipes/{id}/information'
  },
  DEFAULT_PARAMS: {
    number: '5',
    addRestaurantInformation: 'true',
    addRecipeInformation: 'true',
    fillIngredients: 'true',
    instructionsRequired: 'true',
    addRecipeNutrition: 'true' // Ajout du paramètre nutrition
  }
};

// Types de cuisine supportés
export const CUISINE_TYPES = {
  1: 'italian',
  2: 'japanese', 
  3: 'french',
  4: 'american',
  5: 'thai',
  6: 'italian'
};

// Fonction utilitaire pour construire les URLs de l'API
export const buildApiUrl = (endpoint, params = {}) => {
  const url = new URL(`${SPOONACULAR_CONFIG.BASE_URL}${endpoint}`);
  
  // Ajouter la clé API
  url.searchParams.append('apiKey', SPOONACULAR_CONFIG.API_KEY);
  
  // Ajouter les paramètres par défaut
  Object.entries(SPOONACULAR_CONFIG.DEFAULT_PARAMS).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });
  
  // Ajouter les paramètres personnalisés
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });
  
  return url.toString();
};

// Fonction pour gérer les erreurs de l'API
export const handleApiError = (response, context = 'API') => {
  if (!response.ok) {
    const errorMessages = {
      401: 'Clé API Spoonacular invalide',
      402: 'Quota API Spoonacular épuisé',
      429: 'Trop de requêtes vers l\'API Spoonacular',
      500: 'Erreur serveur Spoonacular',
      503: 'Service Spoonacular temporairement indisponible'
    };
    
    const errorMessage = errorMessages[response.status] || `Erreur ${context} (${response.status})`;
    throw new Error(errorMessage);
  }
  
  return response;
};
