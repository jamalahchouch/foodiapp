import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurants, clearError } from '../store/slices/restaurantsSlice';
import RestaurantCard from '../components/RestaurantCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const HomePage = React.memo(() => {
  const dispatch = useDispatch();
  const { restaurants, loading, error } = useSelector(state => state.restaurants);

  useEffect(() => {
    // Charger les restaurants au montage du composant
    dispatch(fetchRestaurants());
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(clearError());
    // Recharger les données
    window.location.reload();
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="home-page">
      <div className="container">
        <h1 className="page-title">Découvrez nos restaurants</h1>
        <p className="page-subtitle">
          Commandez vos plats préférés auprès des meilleurs restaurants de votre région
        </p>
        
        {restaurants.length === 0 ? (
          <div className="empty-state">
            <p>Aucun restaurant disponible pour le moment.</p>
          </div>
        ) : (
          <div className="restaurants-grid">
            {restaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

export default HomePage;
