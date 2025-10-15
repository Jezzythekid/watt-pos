import { useState } from 'react'; // for updating the page
import { Routes, Route, Link } from "react-router-dom"; // for routing
import './App.css';

function Login() {

  const [Content, setContent] = useState("hello");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleUsernameChange(e) {
    setUsername(e.target.value);
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
  }

  function loginUser() {
    if (username == "admin" && password == "password") {
      setContent("goodbye");
    }
  }

  return (
    <div className="loginbox">
        <p>{Content}</p>
        <p>Studentnumber</p>
        <input type="text" value={username} onChange={handleUsernameChange}/>

        <p>Password</p>
        <input type="password" value={password} onChange={handlePasswordChange}/>
        <button onClick={loginUser}>Login</button>
        <Link to="/main">Go to main page</Link>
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
