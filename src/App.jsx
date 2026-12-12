import React, { useState } from 'react';
import AboutUs from './components/AboutUs.jsx';
import ProductList from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';
import './App.css';

// Paradise Nursery landing page and page navigation.
// The landing page shows the company name, Paradise Nursery, a short
// welcome message, the About Us section, and a "Get Started" button
// that opens the product listing page.
function App() {
  const [page, setPage] = useState('home');

  const handleNavigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0 });
  };

  if (page === 'products') {
    return <ProductList onNavigate={handleNavigate} />;
  }

  if (page === 'cart') {
    return <CartItem onNavigate={handleNavigate} />;
  }

  return (
    <div className="landing-page">
      <header className="landing-hero">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="landing-tagline">
          Welcome to Paradise Nursery, your online plant shop. Bring home
          healthy, happy houseplants and turn any room into a little
          paradise.
        </p>
        <button
          type="button"
          className="get-started-button"
          onClick={() => handleNavigate('products')}
        >
          Get Started
        </button>
      </header>
      <main className="landing-main">
        <AboutUs />
      </main>
    </div>
  );
}

export default App;
