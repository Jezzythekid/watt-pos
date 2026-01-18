/*
 * Dashboard page shows a dashboard where the user can purchase consumables.
 * Products gets the advailable products from the backend
 * Cart maintains the products in the cart of the user
 * 
 * This page is protected by ProtectedRoute, so only logged-in users can access it.
 */

import axios from 'axios';
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../Authentication/AuthContext";
import { Products } from "../Products/Products.js";
import { Cart } from "../Products/Cart.js"
import { Categories } from "../Products/Categories.js"

import "../Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate(); // invoking the useNavigate hook

  const { user } = useAuth();

  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("Drinks");
  const [totalPrice, setTotalPrice] = useState(0.0);

  async function submitPurchase() {
    // if cart is empty, dont create purchase
    if (cart.length == 0) {
      navigate("/login");
      return;
    }
    
    // setup packet
    var data = {
      user_name:Number(user.student_number),
      total_price:totalPrice,
      products:cart
    }

    let response;

    try {
      let post_response = await axios.post("http://localhost:3000/api/add_purchase", data);
      response = post_response.data;
    } catch (err) {
      console.log("Error submitting purchases" + err);
      response = err;
    }

    // navigate to login screen when purchase is successful, or show alert if unsuccesful
    response == "success" ? navigate("/login") : alert("error purchase was unsuccessful\n" + response);
  }

  const AdminButton = () => 
    user.admin ? <button class="admin-btn" onClick={ () => navigate("/admin") }>Admin</button> : "";

  return (
    <div class="Dashboard">
      <p>Welcome {user.first_name}</p>
      <Categories setCategory={setCategory}/>
      <div class="layout">
        <Products cart={cart} 
          setCart={setCart} 
          category={category} 
          setTotalPrice={setTotalPrice}
          userLegalAge={user.legal_age}
          />
        <div class="cart">
          <Cart cart={cart} 
          setCart={setCart}
          totalPrice={totalPrice}
          setTotalPrice={setTotalPrice}
          />
          <button class="cart" onClick={submitPurchase}>buy</button>
        </div>
      </div>
      <div class="dashboard-actions">
        <button class="logout-btn" onClick={ () => navigate("/login") }>Log Out</button>
        <AdminButton />
      </div>
    </div>
  );  
}

export default Dashboard;