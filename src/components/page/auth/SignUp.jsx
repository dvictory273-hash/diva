import { useState } from "react";
import "./signup.css";
import { useNavigate } from "react-router-dom";

const getPasswordErrors = (password) => {
  const errors = [];

  if (password.length < 8) {
    errors.push("at least 8 characters");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("at least 1 uppercase letter");
  }
  if ((password.match(/\d/g) || []).length < 2) {
    errors.push("at least 2 numbers");
  }
  if (!/[^A-Za-z0-9\s]/.test(password)) {
    errors.push("at least 1 special character (e.g. ! @ # $ %)");
  }

  return errors;
};

const SignUp = () => {
  const nav = useNavigate();
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmpassword] = useState("");
  const [email, setEmail] = useState("");
  const [phonenumber, setPhonenumber] = useState("");

  const submitsignup = (e) => {
    e.preventDefault();
    // const { password, confirmPassword } = e.currentTarget.elements;

    const errors = getPasswordErrors(password);
    if (errors.length > 0) {
      alert(`Your password needs:\n- ${errors.join("\n- ")}`);
      password.focus();
      return;
    }

    if (password !== confirmpassword) {
      alert("Passwords do not match. Please re-enter your confirm password.");
      confirmpassword = "";
      confirmpassword.focus();
      return;
    }
    nav("/Verify");
  };
  return (
    <div className="signup">
      <form onSubmit={submitsignup}>
        <h3>SIGN UP</h3>
        <div className="signup-input">
          <input
            type="text"
            required
            placeholder="FirstName"
            onChange={(e) => setFirstname(e.target.value)}
          />
          <input
            type="text"
            required
            placeholder="lastName"
            onChange={(e) => setLastname(e.target.value)}
          />
          <input
            type="tel"
            required
            placeholder="phone number"
            onChange={(e) => setPhonenumber(e.target.value)}
          />
          <input
            type="email"
            required
            placeholder="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            name="password"
            required
            placeholder="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="text"
            name="confirmPassword"
            required
            placeholder="confirm password"
            onChange={(e) => setConfirmpassword(e.target.value)}
          />
        </div>
        <button type="submit">submit</button>
        <p className="last">
          Already have an account?
          <span onClick={() => nav("/Login")}>Log in</span>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
