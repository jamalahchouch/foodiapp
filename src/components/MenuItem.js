import React from 'react';

const MenuItem = React.memo(({ item, onAddToCart }) => {
  const { name, price, description, category, readyInMinutes, servings, nutrition, healthScore, spoonacularScore } = item;

  const handleAddToCart = () => {
    onAddToCart(item);
  };

  // Fonction pour afficher les informations nutritionnelles
  const renderNutritionInfo = () => {
    if (!nutrition) return null;

    const nutrients = nutrition.nutrients || [];
    const calories = nutrients.find(n => n.name === 'Calories');
    const protein = nutrients.find(n => n.name === 'Protein');
    const carbs = nutrients.find(n => n.name === 'Carbohydrates');
    const fat = nutrients.find(n => n.name === 'Fat');

    return (
      <div className="nutrition-info">
        <h4>Informations nutritionnelles</h4>
        <div className="nutrition-grid">
          {calories && <div className="nutrition-item">
            <span className="nutrition-label">Calories:</span>
            <span className="nutrition-value">{calories.amount}g</span>
          </div>}
          {protein && <div className="nutrition-item">
            <span className="nutrition-label">Protéines:</span>
            <span className="nutrition-value">{protein.amount}g</span>
          </div>}
          {carbs && <div className="nutrition-item">
            <span className="nutrition-label">Glucides:</span>
            <span className="nutrition-value">{carbs.amount}g</span>
          </div>}
          {fat && <div className="nutrition-item">
            <span className="nutrition-label">Lipides:</span>
            <span className="nutrition-value">{fat.amount}g</span>
          </div>}
        </div>
      </div>
    );
  };

  return (
    <div className="menu-item">
      <div className="menu-item-content">
        <div className="menu-item-info">
          <h3 className="menu-item-name">{name}</h3>
          <p className="menu-item-description">{description}</p>
          <span className="menu-item-category">{category}</span>
          
          {/* Informations de préparation */}
          <div className="preparation-info">
            {readyInMinutes && (
              <span className="prep-time">⏱️ {readyInMinutes} min</span>
            )}
            {servings && (
              <span className="servings">👥 {servings} personnes</span>
            )}
          </div>

          {/* Scores Spoonacular */}
          <div className="spoonacular-scores">
            {healthScore && (
              <span className="health-score" title="Score de santé">
                🏥 {healthScore}/100
              </span>
            )}
            {spoonacularScore && (
              <span className="spoonacular-score" title="Score Spoonacular">
                ⭐ {spoonacularScore}/100
              </span>
            )}
          </div>

          {/* Informations nutritionnelles */}
          {renderNutritionInfo()}
        </div>
        
        <div className="menu-item-actions">
          <div className="menu-item-price">
            {price.toFixed(2)} €
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="add-to-cart-button"
            aria-label={`Ajouter ${name} au panier`}
          >
            <span className="button-icon">+</span>
            <span className="button-text">Ajouter</span>
          </button>
        </div>
      </div>
    </div>
  );
});

export default MenuItem;
