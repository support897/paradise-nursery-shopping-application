# Paradise Nursery Shopping Application

## Project name

**Paradise Nursery** — an online plant shop shopping cart application.

## About the project

Paradise Nursery is a dynamic React and Redux web application where
users can browse houseplants, view each plant's thumbnail image, name,
description and price, add plants to a shopping cart, and manage the
items in their cart.

Plants are grouped into three categories — Tropical Plants,
Succulents and Cacti, and Flowering Plants — with six unique
houseplants in each category.

## Features

- Landing page with the Paradise Nursery company name and a
  "Get Started" button
- About Us section with details about the company
- Product listing page with at least six unique houseplants per
  category, grouped into three categories, each with a thumbnail,
  name, description and price
- "Add to Cart" buttons that add the product to the cart, become
  disabled after the product is added, and increment the cart icon count
- Navbar on the Product Listing and Cart pages with links to Home,
  Plants and Cart, plus a cart icon showing the total number of items
  dynamically
- Shopping cart page showing the total cart amount, the total cost for
  each plant, and each plant's thumbnail, name and unit price
- Increase and decrease quantity buttons, a delete button for each
  item, a checkout button that shows "Coming Soon", and a continue
  shopping button that links back to the product listing page
- Redux cart slice (`CartSlice.jsx`) managing all cart state

## Tech stack

- React
- Redux Toolkit and React Redux
- Vite
- CSS

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
