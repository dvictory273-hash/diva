import { useState } from "react";
import "./header.css";
import { Search } from "lucide-react";
import { Heart } from "lucide-react";
import { User } from "lucide-react";
import { Handbag } from "lucide-react";
import { LayoutGridCircles } from "lucide-react";
import DropDown from "./dropdown";
import Signout from "./Signout";

const Header = () => {
  const [toggle, setToggle] = useState(false);
  const [state, SetState] = useState(false);
  const account = () => {
    SetState(!state);
  };
  const showCategories = () => {
    setToggle(!toggle);
  };
  return (
    <header>
      <div className="begining">
        <div className="logo">
          <h2>
            Di<span>vah</span>
          </h2>
        </div>
        <div className="search">
          <input
            type="text"
            placeholder="search for dresses,bags,beauty products"
          />
          <div className="icon">
            <Search />
          </div>
        </div>
        <div className="ending">
          <li onClick={account}>
            <User />
            Account
          </li>
          <li>
            <Heart />
          </li>
          <li>
            <Handbag />
          </li>
        </div>
      </div>
      <div className="begining-two">
        <button className="header-two-button" onClick={showCategories}>
          <p>
            <LayoutGridCircles />
            All Categories
          </p>
        </button>
        <div className="list">
          <li>Home</li>
          <li>Shop</li>
          <li>Beauty</li>
          <li>Fashion</li>
          <li>Bags</li>
          <li>Accessories</li>
          <li>Deals</li>
          <li>About</li>
          <li>Contact</li>
        </div>
      </div>
      {toggle ? (
        <div className="header-categories">
          <DropDown />
        </div>
      ) : null}
      {state ? (
        <div className="header-categories-left">
          <Signout />
        </div>
      ) : null}
    </header>
  );
};

export default Header;
