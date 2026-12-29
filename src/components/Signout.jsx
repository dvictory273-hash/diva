import "./sign.css";
import { useNavigate } from "react-router-dom";

const Signout = () => {
  const nav = useNavigate();

  return (
    <div className="sig">
      <p onClick={() => nav("/All ")}>signout</p>
    </div>
  );
};

export default Signout;
