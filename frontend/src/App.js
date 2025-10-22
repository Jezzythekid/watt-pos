import { useState } from 'react'; // for updating the page
import { Routes, Route, useNavigate } from "react-router-dom"; // for routing
import { AuthProvider, useAuth } from './Authentication/AuthContext';
import ProtectedRoute from './Authentication/ProtectedRoute';

import './App.css';

function Login() {

  const [content, setContent] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate(); // invoking the useNavigate hook

  function handleUsernameChange(e) {
    setUsername(e.target.value);
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
  }

  function loginUser() {

    const succes = login(username, password);
    console.log("login attemt was " + succes ? "successful" : "unsuccessful");

    succes ? navigate("/dashboard") : setContent("Username or password is incorrect" );
    
    return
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

function Main() {
  return (
    <div class="main">
      <p>You have logged in!</p>
    </div>
  );  

}

export default function App() {
  return (
    <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <Main />
                    </ProtectedRoute>
                  } />
        </Routes>  
    </AuthProvider>
  );
}
