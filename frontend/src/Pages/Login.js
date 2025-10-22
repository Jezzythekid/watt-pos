/*
 * Login page allows users to log in with their student number and password.
 * On successful login, the user is redirected to the dashboard.
 */

import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Authentication/AuthContext";

const Login =() => {

  const [content, setContent] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth(); // retrieving login function from AuthContext
  const navigate = useNavigate(); // invoking the useNavigate hook

  function handleUsernameChange(e) {
    setUsername(e.target.value);
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
  }

  function loginUser() {
    // Call "global" login function from AuthContext to check credentials
    const succes = login(username, password);

    succes ? navigate("/dashboard") 
      : setContent("Username or password is incorrect" );
  }

  return (
    <div className="loginbox">
      <p style={{color:"#FF0000"}}>{content}</p>
      <p>Studentnumber</p>
      <input type="text" value={username} onChange={handleUsernameChange}/>

      <p>Password</p>
      <input type="password" value={password} onChange={handlePasswordChange}/>
      <button onClick={loginUser}>Login</button>
    </div>
  );
}

export default Login;