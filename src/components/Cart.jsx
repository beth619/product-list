import React from 'react';

const Cart = ({ cart, onRemoveFromCart, onConfirmOrder }) => {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const isEmpty = cart.length === 0;

  return (
    <div className="cart-container">
      <h3>Your Cart ({cartCount})</h3>
      <div id="cart-content">
        {isEmpty ? (
          <>
            <img className="cart-img" src="images/illustration-empty-cart.svg" alt="" />
            <p>Your added items will appear here</p>
          </>
        ) : (
          <>
            {cart.map((item) => {
              const itemTotal = item.price * item.quantity;
              return (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.fullName || item.name}</h4>
                    <div className="cart-item-details">
                      <span className="quantity">{item.quantity}x</span>
                      <span className="price">@ ${item.price.toFixed(2)}</span>
                      <span className="total">${itemTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <button 
                    className="remove-btn" 
                    onClick={() => onRemoveFromCart(item.id)}
                  >
                    <img src="images/icon-remove-item.svg" alt="Remove item" />
                  </button>
                </div>
              );
            })}
            <div className="order-total-container">
              <span className="order-total-label">Order Total:</span>
              <span className="order-total-amount">${total.toFixed(2)}</span>
            </div>
          </>
        )}
      </div>
      {!isEmpty && (
        <>
          <div className="carbon-neutral-wrapper">
            <div className="carbon-neutral">
              <img className="carbon-image" src="images/icon-carbon-neutral.svg" alt="" />
              <h4>This is a <span>carbon-neutral</span> delivery</h4>
            </div>
          </div>
          <div className="confirm-order-wrapper">
            <button className="confirm-order-btn" onClick={onConfirmOrder}>
              Confirm Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

