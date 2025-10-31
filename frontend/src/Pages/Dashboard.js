/*
 * Dashboard page shows a dashboard where the user can purchase consumables.
 * For now, it just shows a shopping cart with hardcoded products.
 * 
 * This page is protected by ProtectedRoute, so only logged-in users can access it.
 */

import { useState, useEffect } from "react";

import "../Dashboard.css";

// Temporary component to demonstrate backend connection
// Component to fetch and display data from the database trough the backend express api
function Backend() {
  const [data, setData] = useState('');

  // useEffect has something to do with connecting 
  // to an external service outside of react
  useEffect(() => {
    // fetch data from backend api
    async function fetchData() {
      const response = await fetch('http://localhost:3000');
      const newData = await response.text();
      setData(newData);
    }

    fetchData();
  }, [])

  return (
    <div>{data}</div>
  )
}

const Dashboard = () => {

  const [cart, setCart] = useState([]);

  // Temporary hardcoded list of products
  // TODO: replace with real product data from database
  const products = [{
    id: 1,
    name: 'Pepsi',
    price: 1.00
  }, {
    id: 2,
    name: 'Coca-Cola',
    price: 1.00
  }, {
    id: 3,
    name: 'Sprite',
    price: 1.00
  }, {
    id: 4,
    name: 'Fanta',
    price: 1.00
  }];

  function addToCart(id, name, price) {
    setCart([
      // Copy exsisting entries
      ...cart,
      {
        id: id, 
        productName: name,
        price: price,
      },
    ]);
  }

  function clearCart() {
    setCart([]);
  }

  // Generate list items for each product
  // The key prop in <li> is necessary for React to efficiently update lists
  const listProducts = products.map(product => 
    <li key={product.id}>
      <button onClick={() => {addToCart(product.id, product.name, product.price);}}>
        Add to cart
      </button>
      {product.id} {product.name} €{product.price}
    </li>
  )

  const listCart = cart.map(item => 
    <li key={item.id}>
      {item.productName} €{item.price}
    </li>
  )

  return (
    <div class="Dashboard">
      <p>You have logged in!</p>
      <Backend />
      

      <div class="products">
        <ul>{listProducts}</ul>
      </div>
      <div class="cart">
        <button onClick={() => {clearCart();}}>
        clear cart
        </button>
        <ul>{listCart}</ul>
      </div>
    </div>
  );  
}

export default Dashboard;