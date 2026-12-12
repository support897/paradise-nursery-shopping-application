import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  updateQuantity,
  selectCartTotalAmount,
} from '../features/cart/CartSlice.jsx';
import Navbar from './Navbar.jsx';

// Shopping Cart page. The navbar appears here (and on the Product
// Listing page) with links to Home, Plants and Cart, and a cart icon
// showing the total number of items dynamically.
function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartAmount = useSelector(selectCartTotalAmount);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  // Increase the quantity of a plant in the cart.
  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  // Decrease the quantity of a plant in the cart.
  const handleDecrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };

  // Delete a plant from the cart.
  const handleDelete = (item) => {
    dispatch(removeItem(item.id));
  };

  // Checkout button shows a "Coming Soon" message.
  const handleCheckout = () => {
    setCheckoutMessage('Coming Soon');
  };

  return (
    <div className="cart-page">
      <Navbar onNavigate={onNavigate} />
      <main className="cart">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <p className="cart-empty">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-items">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    className="cart-item-thumbnail"
                    src={item.image}
                    alt={item.name}
                  />
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-unit-price">
                      Unit price: ${item.price.toFixed(2)}
                    </p>
                    <div className="cart-item-quantity">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => handleDecrement(item)}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => handleIncrement(item)}
                      >
                        +
                      </button>
                    </div>
                    <p className="cart-item-total">
                      Total cost: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDelete(item)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>

            <p className="cart-total-amount">
              Total cart amount: ${totalCartAmount.toFixed(2)}
            </p>
          </>
        )}

        {checkoutMessage && (
          <p className="checkout-message" role="status">
            {checkoutMessage}
          </p>
        )}

        <div className="cart-actions">
          <button type="button" className="checkout-button" onClick={handleCheckout}>
            Checkout
          </button>
          <button
            type="button"
            className="continue-shopping-button"
            onClick={() => onNavigate('products')}
          >
            Continue Shopping
          </button>
        </div>
      </main>
    </div>
  );
}

export default CartItem;
