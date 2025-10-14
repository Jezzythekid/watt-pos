import { useState } from 'react'; // for updating the page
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
    </div>
  );
}

function Main() {
  return (
    <div class="you have logged in">
      <p>You have logged in!</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="App">
        <Login />
    </div>
  );
}
