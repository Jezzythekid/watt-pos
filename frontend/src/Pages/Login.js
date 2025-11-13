/*
 * Login page allows users to log in with their student number and password.
 * On successful login, the user is redirected to the dashboard.
 */

import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Authentication/AuthContext";
import axios from 'axios';

const Login =() => {

  const [content, setContent] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [postResponse, setPostResponse] = useState('');

  const { login } = useAuth(); // retrieving login function from AuthContext
  const navigate = useNavigate(); // invoking the useNavigate hook

  function handleUsernameChange(e) {
    setUsername(e.target.value);
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
  }

  async function loginUser() {
    // Call "global" login function from AuthContext to check credentials
    const succes = await login(username, password);

    succes ? navigate("/dashboard") 
      : setContent("Username or password is incorrect" );
  }

  function TestPostRequest() {
      // function to post data to backend
      async function postData() {
        // sample data to send to backend 
        const data = { sample: "data" };

        // send HTTP POST request to backend
        try {
          const response = await axios.post('http://localhost:3000/', data);
          console.log("successfully send data: " + JSON.stringify(data) + " | respose: " + response.data);
          setPostResponse(response.data);
        } catch (error) {
          console.log("Error sending data");
          setPostResponse(error);
        }
      }
      // the function works, but it does not render to the screen... useEffect()?
      postData();
  }

  return (
    <div className="loginbox">
      <p style={{color:"#FF0000"}}>{content}</p>
      <p>Studentnumber</p>
      <input type="text" value={username} onChange={handleUsernameChange}/>

      <p>Password</p>
      <input type="password" value={password} onChange={handlePasswordChange}/>
      <button onClick={loginUser}>Login</button>
      <button onClick={TestPostRequest}>test POST request</button>
      <p>{postResponse}</p>
    </div>
  );
}

export default Login;