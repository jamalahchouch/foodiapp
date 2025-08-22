import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantCard = React.memo(({ restaurant }) => {
  const { id, name, cuisine, rating, deliveryTime, image, address } = restaurant;

  return (
    <Link to={`/restaurant/${id}`} className="restaurant-card">
      <div className="restaurant-image">
        <img src={image} alt={name} />
        <div className="restaurant-overlay">
          <span className="cuisine-tag">{cuisine}</span>
        </div>
      </div>
      
      <div className="restaurant-info">
        <h3 className="restaurant-name">{name}</h3>
        <p className="restaurant-address">{address}</p>
        
        <div className="restaurant-meta">
          <div className="rating">
            <span className="stars">
              {'★'.repeat(Math.floor(rating))}
              {'☆'.repeat(5 - Math.floor(rating))}
            </span>
            <span className="rating-text">{rating}</span>
          </div>
          
          <div className="delivery-time">
            <span className="time-icon">⏱️</span>
            <span>{deliveryTime}</span>
          </div>
        </div>
      </div>
    </Link>
  );
});

export default RestaurantCard;
