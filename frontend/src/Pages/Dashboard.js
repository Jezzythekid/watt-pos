/*
 * Dashboard page shows a dashboard where the user can purchase consumables.
 * Products gets the advailable products from the backend
 * Cart maintains the products in the cart of the user
 * 
 * This page is protected by ProtectedRoute, so only logged-in users can access it.
 */

import { useState } from "react";
import { Products } from "../Products/Products.js";
import { Cart } from "../Products/Cart.js"
import { Categories } from "../Products/Categories.js"

import "../Dashboard.css";

const Dashboard = () => {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("Drinks");
  const [totalPrice, setTotalPrice] = useState(0.0);

  return (
    <div class="Dashboard">
      <p>You have logged in!</p>
      <Categories setCategory={setCategory}/>
      <Products cart={cart} 
        setCart={setCart} 
        category={category} 
        setTotalPrice={setTotalPrice}/>
      <Cart cart={cart} 
        setCart={setCart}
        totalPrice={totalPrice}
        setTotalPrice={setTotalPrice}/>
    </div>
  );  
}

export default Dashboard;