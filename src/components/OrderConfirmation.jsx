import React from 'react';

const OrderConfirmation = ({ cart, orderTotal, onClose, onNewOrder }) => {
  return (
    <>
      <div className="overlay" onClick={onClose}></div>
      <div className="order-confirmation">
        <div className="confirmation-header">
          <div className="check-icon">✓</div>
          <h2>Order Confirmed!</h2>
          <h5>We hope you enjoy your food!</h5>
        </div>
        
        <div className="order-container">
          <div className="order-details">
            {cart.map((item) => {
              const itemTotal = item.price * item.quantity;
              return (
                <div key={item.id} className="order-item">
                  <div className="order-item-info">
                    <img src={item.image.mobile} alt={item.name} className="order-item-image" />
                  </div>
                  <div className="order-item-details">
                    <h4>{item.fullName || item.name}</h4>
                    <div className="order-item-calculation">
                      <span className="item-price-details">
                        <span className="item-quantity">{item.quantity}x</span>
                        <span className="item-unit-price"> @ ${item.price.toFixed(2)}</span>
                      </span>
                      <span className="item-total-price">${itemTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="order-summary">
            <span className="order-label">Order Total:</span>
            <span className="order-total">${orderTotal.toFixed(2)}</span>
          </div>
        </div>

        <button className="new-order-btn" onClick={onNewOrder}>
          Start New Order
        </button>
      </div>
    </>
  );
};

export default OrderConfirmation;

