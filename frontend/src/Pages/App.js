/*
 * App.js is the main component that sets up routing for the application.
 * It uses React Router to define routes for the Login and Dashboard pages.
 * The Dashboard route is protected by the ProtectedRoute component, ensuring
 * that only logged-in users can access the dashboard page.
 */

import { Routes, Route, Navigate } from "react-router-dom"; // for routing
import { AuthProvider } from '../Authentication/AuthContext';
import ProtectedRoute from '../Authentication/ProtectedRoute';

// import pages
import Login from "./Login";
import Dashboard from "./Dashboard";

// import default admin layout
import AdminLayout from "../Admin/AdminLayout";

// import admin pages
import Users from "./Admin/Users";
import Purchases from "./Admin/Purchases";
import Products from "./Admin/Products";
import Periods from "./Admin/Periods";
import CollectionRounds from "./Admin/CollectionRounds";
import Categories from "./Admin/Categories";

// import stylesheet
import '../App.css';

export default function App() {
  return (
    <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

          <Route 
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            } >
            <Route index element={<Navigate to="users" replace />}/>
            <Route path="users" element={<Users />}/>
            <Route path="purchases" element={<Purchases />}/>
            <Route path="products" element={<Products />}/>
            <Route path="categories" element={<Categories />}/>
            <Route path="periods" element={<Periods />}/>
            <Route path="collection_rounds" element={<CollectionRounds />}/>
          </Route>

        </Routes>  
    </AuthProvider>
  );
}
