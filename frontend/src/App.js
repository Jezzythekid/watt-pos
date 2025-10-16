import { useState } from 'react'; // for updating the page
import { Routes, Route, Link, useNavigate } from "react-router-dom"; // for routing
import './App.css';

function Login() {

  const [Content, setContent] = useState("hello");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // invoking the useNavigate hook

  function handleUsernameChange(e) {
    setUsername(e.target.value);
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
  }

  function loginUser() {
    if (username == "admin" && password == "password") {
      navigate("/main");
    }
  }

  return (
    <div className="loginbox">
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
    <div className="App">
        <div>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/main" element={<Main />} />
          </Routes>
        </div>
    </div>
  );
}
