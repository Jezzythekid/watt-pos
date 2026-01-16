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

    // Function to calculate if the user is of legal age (>18 years)
    function isLegalAge(birthdate) {
        const birthday_ms = Date.parse(birthdate);
        let diff_ms = Date.now() - birthday_ms; 
        console.log("User: " + JSON.stringify(user) + "\nbirthday: " + birthday_ms + " diff: " + diff_ms);

        // true if difference > 18 years
        // (18 * 365 * 24 * 60 * 60 * 100) = 567.648.000.000ms = 18 years
        return (diff_ms > 567648000000);
    }

    // Function to handle user login
    const login = async (username, password) => {
        console.log("attempting login");

        // check for empty string
        if (username == "" || password == "") {
            console.log("login failed");
            return false;
        }
        
        let data = {username: username, password: password};
        let response;

        try {
            // Send POST request with username + password
            let post_response = await axios.post('http://localhost:3000/api/login/', data);

            response = post_response.data[0];
        } catch (err) {
            console.log("error on sending data:" + err);
            return false;
        }

        // Check if login was succefull
        if (response.student_number != username) {
            console.log("login failed");
            return false;
        }

        // Check if user is enabled
        if (!response.enabled) {
            console.log("login failed");
            alert("Your account has been disabled, probably because this is your first time using the purchasing system\n\nContact the board to be enabled or send an email to: bestuur@svwatt.com.");
            return false;
        }

        console.log("login successfull");
        // Check if user is of legal age
        response.legal_age = isLegalAge(response.birthdate);
        setUser(response);
        return true;
        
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