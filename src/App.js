import React, { useState } from 'react';
import ProductItem from './components/ProductItem';
import Cart from './components/Cart';
import OrderConfirmation from './components/OrderConfirmation';
import { products } from './data/products';

function App() {
  const [cart, setCart] = useState([]);
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);

  // Update cart quantity for a product
  const handleAddToCart = (product, quantity) => {
    setCart((prevCart) => {
      if (quantity === 0) {
        // Remove item from cart
        const newCart = prevCart.filter(item => item.id !== product.id);
        return newCart;
      } else {
        // Add or update item in cart
        const existingItemIndex = prevCart.findIndex(item => item.id === product.id);
        if (existingItemIndex >= 0) {
          // Update existing item
          const newCart = [...prevCart];
          newCart[existingItemIndex] = { ...product, quantity };
          return newCart;
        } else {
          // Add new item
          return [...prevCart, { ...product, quantity }];
        }
      }
    });
  };

  // Remove item from cart
  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => {
      const itemIndex = prevCart.findIndex(item => item.id === productId);
      if (itemIndex >= 0) {
        const item = prevCart[itemIndex];
        if (item.quantity > 1) {
          // Decrement quantity
          const newCart = [...prevCart];
          newCart[itemIndex] = { ...item, quantity: item.quantity - 1 };
          return newCart;
        } else {
          // Remove item
          return prevCart.filter(item => item.id !== productId);
        }
      }
      return prevCart;
    });
  };

  // Get cart quantity for a product
  const getCartQuantity = (productId) => {
    const cartItem = cart.find(item => item.id === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  // Calculate order total
  const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Handle confirm order
  const handleConfirmOrder = () => {
    setShowOrderConfirmation(true);
  };

  // Handle close confirmation
  const handleCloseConfirmation = () => {
    setShowOrderConfirmation(false);
  };

  // Handle new order
  const handleNewOrder = () => {
    setCart([]);
    setShowOrderConfirmation(false);
  };

  return (
    <>
      <div className="paragraph">Desserts</div>
      <div className="container">
        <div className="items-container">
          {products.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              cartQuantity={getCartQuantity(product.id)}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
        <Cart
          cart={cart}
          onRemoveFromCart={handleRemoveFromCart}
          onConfirmOrder={handleConfirmOrder}
        />
      </div>
      {showOrderConfirmation && (
        <OrderConfirmation
          cart={cart}
          orderTotal={orderTotal}
          onClose={handleCloseConfirmation}
          onNewOrder={handleNewOrder}
        />
      )}
    </>
  );
}

export default App;

