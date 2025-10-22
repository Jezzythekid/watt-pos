/*
 * ProtectedRoute component only allows access to its children if the user is logged in.
 * Otherwise, it redirects to the login page. 
*/

import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();

    if (!user) {
        // If user is not authenticated, redirect to login page
        return <Navigate to="/login" replace />;
    };
    // If user is authenticated, render the protected component
    return children;
}

export default ProtectedRoute;