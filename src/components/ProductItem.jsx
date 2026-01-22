import React from 'react';

const ProductItem = ({ product, onAddToCart, cartQuantity }) => {
  const quantity = cartQuantity || 0;

  const handleAddToCart = () => {
    const newQuantity = quantity + 1;
    onAddToCart(product, newQuantity);
  };

  const handleIncrement = () => {
    const newQuantity = quantity + 1;
    onAddToCart(product, newQuantity);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1;
      onAddToCart(product, newQuantity);
    } else {
      onAddToCart(product, 0);
    }
  };

  const isInCart = quantity > 0;

  return (
    <div className={`item${product.id} ${isInCart ? 'item-selected' : ''}`}>
      <div className="img-container">
        <picture>
          <source media="(min-width: 1024px)" srcSet={product.image.desktop} />
          <source media="(min-width: 768px)" srcSet={product.image.tablet} />
          <img src={product.image.mobile} alt={product.description} />
        </picture>
        {!isInCart ? (
          <button className="btn-1" onClick={handleAddToCart}>
            <img src="images/icon-add-to-cart.svg" alt="" />
            Add to Cart
          </button>
        ) : (
          <button className="btn-1 counter-btn">
            <span className="decrement" onClick={handleDecrement}>−</span>
            <span className="count">{quantity}</span>
            <span className="increment" onClick={handleIncrement}>+</span>
          </button>
        )}
      </div>
      <div className="item-details">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p className="item-price">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductItem;

