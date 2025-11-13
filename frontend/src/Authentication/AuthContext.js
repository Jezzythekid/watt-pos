/*
 * AuthContext is a React context that handles user authentication state.
 * Context is a  
*/

import { createContext, useContext, useState } from "react";
import axios from 'axios';

// Create authemtication context object
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    // State that holds the current user, default is null (no user)
    const [user, setUser] = useState(null);

    // Function to handle user login
    const login = async (username, password) => {
        console.log("attempting login");
        
        const data = {username: username, password: password};
        var response;

        try {
            // Send POST request with username + password
            var post_response = await axios.post('http://localhost:3000/api/login/', data);
            // Store response
            response = post_response;
            console.log("send data: " + JSON.stringify(data));
        } catch (err) {
            console.log("error on sending data:" + err);
            return false;
        }

        console.log("response: " + response.data + " type: " + typeof(response.data));

        // Check if login was succefull
        if (response.data == "success") {
            console.log("login successfull");
            setUser({ username });
            return true;
        }
        console.log("login failed");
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