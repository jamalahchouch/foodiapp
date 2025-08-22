import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurantMenu, clearSelectedRestaurant } from '../store/slices/restaurantsSlice';
import { addToCart } from '../store/slices/cartSlice';
import MenuItem from '../components/MenuItem';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const RestaurantPage = React.memo(() => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { selectedRestaurantMenu, loading, error } = useSelector(state => state.restaurants);
  const restaurants = useSelector(state => state.restaurants.restaurants);
  
  const restaurant = restaurants.find(r => r.id === parseInt(id));

  useEffect(() => {
    if (id) {
      dispatch(fetchRestaurantMenu(id));
    }
    
    return () => {
      dispatch(clearSelectedRestaurant());
    };
  }, [dispatch, id]);

  const handleAddToCart = (item) => {
    dispatch(addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      restaurantId: parseInt(id)
    }));
  };

  const handleRetry = () => {
    if (id) {
      dispatch(fetchRestaurantMenu(id));
    }
  };

  if (!restaurant) {
    return (
      <div className="error-container">
        <div className="error-content">
          <h2>Restaurant non trouvé</h2>
          <button onClick={() => navigate('/')} className="back-button">
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="restaurant-page">
      <div className="container">
        <div className="restaurant-header">
          <button onClick={() => navigate('/')} className="back-button">
            ← Retour
          </button>
          
          <div className="restaurant-details">
            <div className="restaurant-image-large">
              <img src={restaurant.image} alt={restaurant.name} />
            </div>
            
            <div className="restaurant-info-large">
              <h1>{restaurant.name}</h1>
              <p className="cuisine-type">{restaurant.cuisine}</p>
              <p className="address">{restaurant.address}</p>
              
              <div className="restaurant-stats">
                <div className="stat">
                  <span className="stars">
                    {'★'.repeat(Math.floor(restaurant.rating))}
                    {'☆'.repeat(5 - Math.floor(restaurant.rating))}
                  </span>
                  <span>{restaurant.rating}</span>
                </div>
                
                <div className="stat">
                  <span>⏱️ {restaurant.deliveryTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="menu-section">
          <h2>Menu</h2>
          
          {selectedRestaurantMenu.length === 0 ? (
            <div className="empty-menu">
              <p>Aucun plat disponible pour le moment.</p>
            </div>
          ) : (
            <div className="menu-grid">
              {selectedRestaurantMenu.map(item => (
                <MenuItem 
                  key={item.id} 
                  item={item} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export default RestaurantPage;
