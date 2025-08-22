import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../store/slices/cartSlice';
import CartItem from '../components/CartItem';

const CartPage = React.memo(() => {
  const dispatch = useDispatch();
  const { items, total } = useSelector(state => state.cart);

  const handleRemoveFromCart = (itemId) => {
    dispatch(removeFromCart(itemId));
  };

  const handleUpdateQuantity = (itemId, quantity) => {
    dispatch(updateQuantity({ id: itemId, quantity }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleCheckout = () => {
    alert('Fonctionnalité de commande à implémenter !');
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1 className="page-title">Votre panier</h1>
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Votre panier est vide</h2>
            <p>Ajoutez des plats délicieux à votre panier pour commencer votre commande.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Votre panier</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {items.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateQuantity}
              />
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-header">
              <h3>Récapitulatif</h3>
            </div>
            
            <div className="summary-items">
              {items.map(item => (
                <div key={item.id} className="summary-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>{(item.price * item.quantity).toFixed(2)} €</span>
                </div>
              ))}
            </div>
            
            <div className="summary-total">
              <span className="total-label">Total</span>
              <span className="total-amount">{total.toFixed(2)} €</span>
            </div>
            
            <div className="cart-actions">
              <button 
                onClick={handleClearCart}
                className="clear-cart-button"
              >
                Vider le panier
              </button>
              
              <button 
                onClick={handleCheckout}
                className="checkout-button"
                disabled={items.length === 0}
              >
                Passer la commande
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default CartPage;
