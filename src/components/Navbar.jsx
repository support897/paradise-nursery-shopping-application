import React from 'react';
import { useSelector } from 'react-redux';
import { selectCartItemCount } from '../features/cart/CartSlice.jsx';

// Navbar shown on the Product Listing page and the Cart page.
// Links: Home, Plants and Cart. The cart icon shows the total number
// of items in the cart and updates dynamically as items are added,
// removed, or their quantities change.
function Navbar({ onNavigate }) {
  const cartItemCount = useSelector(selectCartItemCount);

  return (
    <nav className="navbar">
      <button type="button" className="navbar-brand" onClick={() => onNavigate('home')}>
        🌿 Paradise Nursery
      </button>
      <div className="navbar-links">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('home');
          }}
        >
          Home
        </a>
        <a
          href="#plants"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('products');
          }}
        >
          Plants
        </a>
        <a
          href="#cart"
          className="navbar-cart"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('cart');
          }}
        >
          Cart
          <span className="cart-icon" aria-label={`Cart with ${cartItemCount} items`}>
            🛒
            <span className="cart-count">{cartItemCount}</span>
          </span>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
