import React from 'react';
import { useCart } from '../../hooks/useCart';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <div className="container">
          <div className="empty-cart-content">
            <h1>Your Cart is Empty</h1>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <a href="/products" className="btn-primary">Continue Shopping</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.cartId} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                
                <div className="item-details">
                  <h3>{item.name}</h3>
                  {item.customization && (
                    <div className="customization-details">
                      <p>Custom Design:</p>
                      <ul>
                        <li>Size: {item.customization.size}</li>
                        <li>Color: {item.customization.color}</li>
                        {item.customization.text && (
                          <li>Text: "{item.customization.text}"</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
                
                <div className="item-quantity">
                  <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)}>
                    +
                  </button>
                </div>
                
                <div className="item-price">
                  <span>₹ {(item.price * item.quantity).toFixed(2)}</span>
                </div>
                
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(item.cartId)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-line">
              <span>Subtotal:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-line">
              <span>Tax:</span>
              <span>${(getCartTotal() * 0.08).toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span>Total:</span>
              <span>${(getCartTotal() * 1.08).toFixed(2)}</span>
            </div>
            <button className="btn-primary checkout-btn">
              Proceed to Checkout
            </button>
            <a href="/products" className="continue-shopping">
              Continue Shopping
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Cart;