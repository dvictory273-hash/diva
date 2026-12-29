import "./head.css";

import { useNavigate } from "react-router-dom";

const Head = () => {
  const navigate = useNavigate();
  return (
    <header>
      <div className="begining">
        <div className="logo">
          <h2>
            Di<span>vah</span>
          </h2>
        </div>

        <div className="shina">
          <li onClick={() => navigate("/Login")}>login</li>
          <li onClick={() => navigate("/SignUp")}>signup</li>
        </div>
      </div>
    </header>
  );
};

export default Head;
