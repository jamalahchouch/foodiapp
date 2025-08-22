import React from 'react';

const CartItem = React.memo(({ item, onRemove, onUpdateQuantity }) => {
  const { id, name, price, quantity } = item;

  const handleIncreaseQuantity = () => {
    onUpdateQuantity(id, quantity + 1);
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      onUpdateQuantity(id, quantity - 1);
    } else {
      onRemove(id);
    }
  };

  const handleRemove = () => {
    onRemove(id);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <h3 className="cart-item-name">{name}</h3>
        <p className="cart-item-price">{price.toFixed(2)} €</p>
      </div>
      
      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button 
            onClick={handleDecreaseQuantity}
            className="quantity-button"
            aria-label="Diminuer la quantité"
          >
            -
          </button>
          
          <span className="quantity-display">{quantity}</span>
          
          <button 
            onClick={handleIncreaseQuantity}
            className="quantity-button"
            aria-label="Augmenter la quantité"
          >
            +
          </button>
        </div>
        
        <div className="cart-item-total">
          <span>{(price * quantity).toFixed(2)} €</span>
        </div>
        
        <button 
          onClick={handleRemove}
          className="remove-button"
          aria-label="Supprimer du panier"
        >
          🗑️
        </button>
      </div>
    </div>
  );
});

export default CartItem;
