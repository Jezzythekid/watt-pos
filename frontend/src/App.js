import './App.css';

function Login() {
  return (
    <div className="loginbox">
      <p>Studentnumber</p>
      <input type="text"/>

      <p>Password</p>
      <input type="password"/>
      
      <input type="submit" value="Login"/>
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
