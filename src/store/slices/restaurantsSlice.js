import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { CUISINE_TYPES, SPOONACULAR_CONFIG } from '../../config/api';

// Action async pour récupérer les restaurants
export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetchRestaurants',
  async (_, { rejectWithValue }) => {
    try {
      console.log('Utilisation de données mockées de qualité pour les restaurants...');
      
      // Utiliser directement les données mockées car l'endpoint restaurants n'est pas disponible
      // dans la version gratuite de Spoonacular
      const mockRestaurants = [
        {
          id: 1,
          name: "Pizzeria Bella Italia",
          cuisine: "Italien",
          rating: 4.5,
          deliveryTime: "25-35 min",
          image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
          address: "123 Rue de la Paix, Paris",
          priceRange: "€€",
          phone: "+33 1 23 45 67 89"
        },
        {
          id: 2,
          name: "Sushi Master",
          cuisine: "Japonais",
          rating: 4.8,
          deliveryTime: "20-30 min",
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
          address: "456 Avenue des Champs, Paris",
          priceRange: "€€€",
          phone: "+33 1 98 76 54 32"
        },
        {
          id: 3,
          name: "Le Bistrot Français",
          cuisine: "Français",
          rating: 4.3,
          deliveryTime: "30-45 min",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400",
          address: "789 Boulevard Saint-Germain, Paris",
          priceRange: "€€",
          phone: "+33 1 45 67 89 12"
        },
        {
          id: 4,
          name: "Burger House",
          cuisine: "Américain",
          rating: 4.1,
          deliveryTime: "15-25 min",
          image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400",
          address: "321 Rue de Rivoli, Paris",
          priceRange: "€",
          phone: "+33 1 34 56 78 90"
        },
        {
          id: 5,
          name: "Thai Delight",
          cuisine: "Thaïlandais",
          rating: 4.6,
          deliveryTime: "25-40 min",
          image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400",
          address: "654 Rue du Faubourg, Paris",
          priceRange: "€€",
          phone: "+33 1 56 78 90 12"
        },
        {
          id: 6,
          name: "Pasta & Co",
          cuisine: "Italien",
          rating: 4.4,
          deliveryTime: "20-35 min",
          image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400",
          address: "987 Place de la République, Paris",
          priceRange: "€€",
          phone: "+33 1 67 89 01 23"
        }
      ];
      
      // Simuler un délai réseau
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return mockRestaurants;
      
    } catch (error) {
      console.error('Erreur lors du chargement des restaurants:', error);
      
      // En cas d'erreur API, utiliser les données mockées
      if (error.message.includes('API') || error.message.includes('Spoonacular')) {
        console.log('Utilisation des données mockées en raison d\'une erreur API');
        
        const mockRestaurants = [
          {
            id: 1,
            name: "Pizzeria Bella Italia",
            cuisine: "Italien",
            rating: 4.5,
            deliveryTime: "25-35 min",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
            address: "123 Rue de la Paix, Paris",
            priceRange: "€€",
            phone: "+33 1 23 45 67 89"
          },
          {
            id: 2,
            name: "Sushi Master",
            cuisine: "Japonais",
            rating: 4.8,
            deliveryTime: "20-30 min",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
            address: "456 Avenue des Champs, Paris",
            priceRange: "€€€",
            phone: "+33 1 98 76 54 32"
          },
          {
            id: 3,
            name: "Le Bistrot Français",
            cuisine: "Français",
            rating: 4.3,
            deliveryTime: "30-45 min",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400",
            address: "789 Boulevard Saint-Germain, Paris",
            priceRange: "€€",
            phone: "+33 1 45 67 89 12"
          },
          {
            id: 4,
            name: "Burger House",
            cuisine: "Américain",
            rating: 4.1,
            deliveryTime: "15-25 min",
            image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400",
            address: "321 Rue de Rivoli, Paris",
            priceRange: "€",
            phone: "+33 1 34 56 78 90"
          },
          {
            id: 5,
            name: "Thai Delight",
            cuisine: "Thaïlandais",
            rating: 4.6,
            deliveryTime: "25-40 min",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400",
            address: "654 Rue du Faubourg, Paris",
            priceRange: "€€",
            phone: "+33 1 56 78 90 12"
          },
          {
            id: 6,
            name: "Pasta & Co",
            cuisine: "Italien",
            rating: 4.4,
            deliveryTime: "20-35 min",
            image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400",
            address: "987 Place de la République, Paris",
            priceRange: "€€",
            phone: "+33 1 67 89 01 23"
          }
        ];
        
        // Simuler un délai réseau
        await new Promise(resolve => setTimeout(resolve, 500));
        return mockRestaurants;
      }
      
      return rejectWithValue(error.message);
    }
  }
);

// Action async pour récupérer le menu d'un restaurant
export const fetchRestaurantMenu = createAsyncThunk(
  'restaurants/fetchRestaurantMenu',
  async (restaurantId, { rejectWithValue }) => {
    try {
      const cuisine = CUISINE_TYPES[restaurantId] || 'italian';
      
      console.log(`Tentative de récupération du menu pour restaurant ${restaurantId} (cuisine: ${cuisine})...`);
      
      // Construire l'URL manuellement pour être sûr que ça fonctionne
      const apiUrl = `${SPOONACULAR_CONFIG.BASE_URL}${SPOONACULAR_CONFIG.ENDPOINTS.RECIPES}?apiKey=${SPOONACULAR_CONFIG.API_KEY}&query=${cuisine}&number=5&addRecipeNutrition=true`;
      
      console.log('URL de l\'API:', apiUrl);
      
      const response = await fetch(apiUrl);
      
      console.log('Statut de la réponse:', response.status, response.statusText);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Erreur API:', response.status, errorText);
        throw new Error(`Erreur API (${response.status}): ${errorText}`);
      }
      
      const data = await response.json();
      console.log('Données de menu reçues de Spoonacular:', data);
      
      if (!data.results || data.results.length === 0) {
        throw new Error('Aucune recette trouvée dans la réponse API');
      }
      
      // Transformer les données de l'API Spoonacular en menu
      const menu = data.results.map((recipe, index) => ({
        id: recipe.id || index + 1,
        name: recipe.title || `Plat ${index + 1}`,
        price: (Math.random() * 15 + 8).toFixed(2), // Prix aléatoire entre 8€ et 23€
        description: recipe.summary?.replace(/<[^>]*>/g, '') || 'Délicieux plat préparé avec soin',
        category: recipe.cuisines?.[0] || cuisine.charAt(0).toUpperCase() + cuisine.slice(1),
        image: recipe.image || `https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&v=${index}`,
        readyInMinutes: recipe.readyInMinutes || 30,
        servings: recipe.servings || 2,
        nutrition: recipe.nutrition, // Ajouter les informations nutritionnelles
        healthScore: recipe.healthScore,
        spoonacularScore: recipe.spoonacularScore
      }));
      
      return { restaurantId, menu };
      
    } catch (error) {
      console.error('Erreur lors du chargement du menu:', error);
      
      // En cas d'erreur API, utiliser les menus mockés
      if (error.message.includes('API') || error.message.includes('Spoonacular')) {
        console.log('Utilisation du menu mocké en raison d\'une erreur API');
        
        // Menus différents selon le restaurant
        const menus = {
          1: [ // Pizzeria Bella Italia
            { id: 1, name: 'Pizza Margherita', price: 12.99, description: 'Pizza traditionnelle avec mozzarella et basilic', category: 'Pizza' },
            { id: 2, name: 'Pizza Quattro Stagioni', price: 15.99, description: 'Pizza avec artichauts, jambon, champignons et olives', category: 'Pizza' },
            { id: 3, name: 'Pizza Diavola', price: 14.99, description: 'Pizza piquante avec salami et piments', category: 'Pizza' },
            { id: 4, name: 'Lasagne alla Bolognese', price: 16.99, description: 'Lasagne à la bolognaise traditionnelle', category: 'Plats principaux' },
            { id: 5, name: 'Tiramisu', price: 6.99, description: 'Dessert italien classique', category: 'Desserts' },
            { id: 6, name: 'Panna Cotta', price: 5.99, description: 'Crème dessert à la vanille', category: 'Desserts' },
          ],
          2: [ // Sushi Master
            { id: 7, name: 'Sushi Saumon', price: 8.99, description: '6 pièces de sushi au saumon frais', category: 'Sushi' },
            { id: 8, name: 'Maki California', price: 9.99, description: '8 maki au crabe et avocat', category: 'Maki' },
            { id: 9, name: 'Sashimi Mix', price: 12.99, description: 'Assortiment de sashimi frais', category: 'Sashimi' },
            { id: 10, name: 'Ramen Tonkotsu', price: 14.99, description: 'Ramen au bouillon de porc', category: 'Ramen' },
            { id: 11, name: 'Gyoza', price: 6.99, description: '6 raviolis japonais frits', category: 'Entrées' },
            { id: 12, name: 'Mochi', price: 4.99, description: '3 mochi aux saveurs variées', category: 'Desserts' },
          ],
          3: [ // Le Bistrot Français
            { id: 13, name: 'Coq au Vin', price: 18.99, description: 'Poulet mijoté au vin rouge', category: 'Plats principaux' },
            { id: 14, name: 'Bœuf Bourguignon', price: 19.99, description: 'Bœuf mijoté aux légumes', category: 'Plats principaux' },
            { id: 15, name: 'Quiche Lorraine', price: 12.99, description: 'Quiche traditionnelle lorraine', category: 'Entrées' },
            { id: 16, name: 'Soupe à l\'Oignon', price: 8.99, description: 'Soupe à l\'oignon gratinée', category: 'Entrées' },
            { id: 17, name: 'Crème Brûlée', price: 6.99, description: 'Crème brûlée à la vanille', category: 'Desserts' },
            { id: 18, name: 'Tarte Tatin', price: 7.99, description: 'Tarte tatin aux pommes', category: 'Desserts' },
          ],
          4: [ // Burger House
            { id: 19, name: 'Classic Burger', price: 11.99, description: 'Burger avec steak, salade, tomate, oignon', category: 'Burgers' },
            { id: 20, name: 'Cheese Burger', price: 12.99, description: 'Burger avec fromage cheddar', category: 'Burgers' },
            { id: 21, name: 'Bacon Burger', price: 13.99, description: 'Burger avec bacon croustillant', category: 'Burgers' },
            { id: 22, name: 'Frites Maison', price: 4.99, description: 'Frites fraîches et croustillantes', category: 'Accompagnements' },
            { id: 23, name: 'Onion Rings', price: 5.99, description: 'Anneaux d\'oignon panés', category: 'Accompagnements' },
            { id: 24, name: 'Milkshake', price: 6.99, description: 'Milkshake à la vanille', category: 'Boissons' },
          ],
          5: [ // Thai Delight
            { id: 25, name: 'Pad Thai', price: 13.99, description: 'Nouilles de riz sautées aux légumes', category: 'Plats principaux' },
            { id: 26, name: 'Curry Vert', price: 14.99, description: 'Curry vert avec poulet et légumes', category: 'Curry' },
            { id: 27, name: 'Tom Yum', price: 11.99, description: 'Soupe thaïlandaise piquante', category: 'Soupes' },
            { id: 28, name: 'Satay Poulet', price: 8.99, description: 'Brochettes de poulet à la cacahuète', category: 'Entrées' },
            { id: 29, name: 'Riz Basmati', price: 3.99, description: 'Riz basmati parfumé', category: 'Accompagnements' },
            { id: 30, name: 'Mango Sticky Rice', price: 5.99, description: 'Riz gluant à la mangue', category: 'Desserts' },
          ],
          6: [ // Pasta & Co
            { id: 31, name: 'Spaghetti Carbonara', price: 13.99, description: 'Spaghetti à la carbonara', category: 'Pâtes' },
            { id: 32, name: 'Penne Arrabbiata', price: 12.99, description: 'Penne sauce tomate piquante', category: 'Pâtes' },
            { id: 33, name: 'Fettuccine Alfredo', price: 14.99, description: 'Fettuccine à la crème', category: 'Pâtes' },
            { id: 34, name: 'Salade Caprese', price: 9.99, description: 'Salade tomate mozzarella', category: 'Salades' },
            { id: 35, name: 'Bruschetta', price: 6.99, description: 'Tartines à la tomate', category: 'Entrées' },
            { id: 36, name: 'Gelato', price: 4.99, description: 'Glace italienne artisanale', category: 'Desserts' },
          ],
        };
        
        const menu = menus[restaurantId] || menus[1]; // Menu par défaut si restaurant non trouvé
        
        // Simuler un délai réseau
        await new Promise(resolve => setTimeout(resolve, 500));
        
        return { restaurantId, menu };
      }
      
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  restaurants: [],
  selectedRestaurant: null,
  selectedRestaurantMenu: [],
  loading: false,
  error: null,
};

const restaurantsSlice = createSlice({
  name: 'restaurants',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedRestaurant: (state) => {
      state.selectedRestaurant = null;
      state.selectedRestaurantMenu = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchRestaurants
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.restaurants = action.payload;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Erreur lors du chargement des restaurants';
      })
      // fetchRestaurantMenu
      .addCase(fetchRestaurantMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurantMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedRestaurantMenu = action.payload.menu;
      })
      .addCase(fetchRestaurantMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Erreur lors du chargement du menu';
      });
  },
});

export const { clearError, clearSelectedRestaurant } = restaurantsSlice.actions;
export default restaurantsSlice.reducer;
