import React from 'react';

// AboutUs component: details about the Paradise Nursery company.
function AboutUs() {
  return (
    <section className="about-us">
      <h2>About Paradise Nursery</h2>
      <p>
        Paradise Nursery is an online plant shop with one simple mission:
        to help every home feel alive. We grow and hand-pick healthy
        houseplants, from lush tropical leaves to easy-care succulents
        and bright flowering plants, and deliver them ready to thrive.
      </p>
      <p>
        Our company was founded by plant lovers who believe a greener
        home is a happier home. Every plant in our nursery is checked by
        hand, potted in quality soil, and packed with care so it arrives
        at your door in great shape.
      </p>
      <p>
        Whether you are buying your first plant or adding to a growing
        indoor jungle, Paradise Nursery makes it easy: browse our
        categories, read about each plant, add your favourites to the
        cart, and we take care of the rest.
      </p>
      <ul className="about-us-highlights">
        <li>Healthy, hand-checked houseplants</li>
        <li>Three categories: Tropical Plants, Succulents and Cacti, and Flowering Plants</li>
        <li>Simple care guidance with every plant</li>
        <li>Friendly support from real plant lovers</li>
      </ul>
    </section>
  );
}

export default AboutUs;
