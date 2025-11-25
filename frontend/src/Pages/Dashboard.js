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
  const [products, setProducts] = useState([]);

  // Function that gets the avaiable products from the backend
  // useEffect used because otherwise an infinite re-renders are caused 
  useEffect(() => {

    // function that fetches product data from backend
    async function get_products() {
      try {
        let result = await fetch("http://localhost:3000/api/get_products");
        let data = await result.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      }
    }

    get_products();
  }, []);

  // function to add products to cart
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

  // function to clear cart
  function clearCart() {
    setCart([]);
  }

  // Generate list items for each product
  // The key prop in <li> is necessary for React to efficiently update lists
  const listProducts = products.map(product => 
    <li key={product.product_id}>
      <button onClick={() => {addToCart(product.product_id, product.product_name, product.price);}}>
        Add to cart
      </button>
      {product.product_name} €{product.price}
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