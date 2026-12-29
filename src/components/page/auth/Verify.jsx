import { useState } from "react";
import "./verify.css";
import { useNavigate } from "react-router-dom";

const Verify = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState();
  const [otp, setOtp] = useState("");
  const verify = (e) => {
    e.preventDefault();
  };
  const Nav = useNavigate();
  return (
    <main>
      <div className="login-body">
        <form className="verify-form" onSubmit={(e) => verify(e)}>
          <h2>Verify your email</h2>
          <p>
            Enter the 6-digit code we sent to your email, It expires in 10
            minutes.
          </p>

          <div className="otp-input">
            <input type="number" />
            <input type="number" />
            <input type="number" />
            <input type="number" />
            <input type="number" />
            <input type="number" />
          </div>
          <div className="touch">
            <button>verify email</button>
            <span>Didn’t get a code? Resend in 0:45</span>
            <p onClick={() => Nav("/SignUp")}>Change email</p>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Verify;
