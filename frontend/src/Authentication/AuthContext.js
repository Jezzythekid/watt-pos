/*
 * AuthContext is a React context that handles user authentication state.
 * Context is a  
*/

import { createContext, useContext, useState } from "react";

// Create authemtication context object
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    // State that holds the current user, default is null (no user)
    const [user, setUser] = useState(null);

    // Function to handle user login
    const login = (username, password) => {
        // TODO: replace with real authentication logic

        if (username === "admin" && password === "password") {
            setUser({ username });
            return true;
        }
        return false;
    };

    // Function to handle user logout
    const logout = () => {
        setUser(null);
    }

    // Wrap children components with AuthContext provider, 
    // so they can access user state and login/logout functions
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);