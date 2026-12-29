import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState();
  const submitLogin = (e) => {
    e.preventDefault();

    // alert("Login sucessful");
  };
  const nav = useNavigate();
  return (
    <div className="login-body">
      <form onSubmit={(e) => submitLogin(e)} className="holder">
        <h2>LOGIN</h2>
        <div className="login-inputes">
          <input type="email" required placeholder="email" />
          <input type="password" required placeholder="password" />
        </div>
        <div className="click">
          <button onClick={() => nav("/Home")}>login</button>
          <button onClick={() => nav("/Signup")}>signup</button>
        </div>
      </form>
    </div>
  );
};

export default Login;
