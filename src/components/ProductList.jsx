import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../features/cart/CartSlice.jsx';
import Navbar from './Navbar.jsx';

// Paradise Nursery plant catalogue: three categories, each with six
// unique houseplants. Every plant has a thumbnail image, a name, a
// description and a price.
export const plantCategories = [
  {
    category: 'Tropical Plants',
    plants: [
      { id: 1, name: 'Monstera Deliciosa', price: 45, image: '/plants/monstera.svg', description: 'Big split leaves that make any room feel like a jungle.' },
      { id: 2, name: 'Fiddle Leaf Fig', price: 60, image: '/plants/fiddle-leaf-fig.svg', description: 'Tall and elegant, with large violin-shaped leaves.' },
      { id: 3, name: 'Bird of Paradise', price: 55, image: '/plants/bird-of-paradise.svg', description: 'Bold tropical leaves and a striking upright shape.' },
      { id: 4, name: 'Calathea Orbifolia', price: 38, image: '/plants/calathea.svg', description: 'Silver-striped round leaves that move with the light.' },
      { id: 5, name: 'Philodendron Brasil', price: 28, image: '/plants/philodendron.svg', description: 'Trailing heart-shaped leaves splashed with lime green.' },
      { id: 6, name: 'Pothos Golden', price: 22, image: '/plants/pothos.svg', description: 'Fast-growing trailing plant, perfect for beginners.' },
    ],
  },
  {
    category: 'Succulents and Cacti',
    plants: [
      { id: 7, name: 'Echeveria Elegans', price: 15, image: '/plants/echeveria.svg', description: 'A neat blue-green rosette that loves bright light.' },
      { id: 8, name: 'Snake Plant', price: 32, image: '/plants/snake-plant.svg', description: 'Tough upright leaves; thrives on very little water.' },
      { id: 9, name: 'Aloe Vera', price: 18, image: '/plants/aloe-vera.svg', description: 'Classic healing plant with thick, soothing leaves.' },
      { id: 10, name: 'Jade Plant', price: 20, image: '/plants/jade-plant.svg', description: 'Glossy round leaves on a sturdy little trunk.' },
      { id: 11, name: 'Zebra Haworthia', price: 14, image: '/plants/haworthia.svg', description: 'Small striped succulent, great for desks and shelves.' },
      { id: 12, name: 'Golden Barrel Cactus', price: 24, image: '/plants/barrel-cactus.svg', description: 'A round golden cactus that asks for almost nothing.' },
    ],
  },
  {
    category: 'Flowering Plants',
    plants: [
      { id: 13, name: 'Peace Lily', price: 30, image: '/plants/peace-lily.svg', description: 'White blooms above deep green leaves; loves shade.' },
      { id: 14, name: 'Orchid Phalaenopsis', price: 42, image: '/plants/orchid.svg', description: 'Elegant long-lasting flowers in soft pink and white.' },
      { id: 15, name: 'Anthurium Red', price: 36, image: '/plants/anthurium.svg', description: 'Glossy red heart-shaped flowers all year round.' },
      { id: 16, name: 'African Violet', price: 16, image: '/plants/african-violet.svg', description: 'Velvety leaves with clusters of purple flowers.' },
      { id: 17, name: 'Kalanchoe Blossfeldiana', price: 19, image: '/plants/kalanchoe.svg', description: 'Bright clusters of tiny flowers over fleshy leaves.' },
      { id: 18, name: 'Gardenia', price: 34, image: '/plants/gardenia.svg', description: 'Fragrant white flowers and shiny dark green leaves.' },
    ],
  },
];

// Product Listing page. The navbar appears here (and on the Cart page)
// with links to Home, Plants and Cart, and a cart icon showing the
// total number of items dynamically.
function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (plantId) => cartItems.some((item) => item.id === plantId);

  // Add to Cart: adds the product to the shopping cart, which
  // increments the cart icon count. The button is then disabled.
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-list-page">
      <Navbar onNavigate={onNavigate} />
      <main className="product-list">
        <h1>Our Plants</h1>
        <p className="product-list-intro">
          Browse our houseplants by category and add your favourites to the cart.
        </p>
        {plantCategories.map(({ category, plants }) => (
          <section key={category} className="plant-category">
            <h2>{category}</h2>
            <div className="plant-grid">
              {plants.map((plant) => (
                <article key={plant.id} className="plant-card">
                  <img
                    className="plant-thumbnail"
                    src={plant.image}
                    alt={plant.name}
                  />
                  <h3 className="plant-name">{plant.name}</h3>
                  <p className="plant-description">{plant.description}</p>
                  <p className="plant-price">${plant.price.toFixed(2)}</p>
                  <button
                    type="button"
                    className="add-to-cart-button"
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.id)}
                  >
                    {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
