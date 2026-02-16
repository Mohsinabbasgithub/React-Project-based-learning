import React, { useState } from "react";
import logo from "../../assets/logo.png";
import "./Header.css";
import { Link } from "react-router-dom";

const Header = () => {

  const [btnName, setBtnName] = useState("Login");

  return (
    <div className="header">
      <div className="logo-container">
        <img className="logo" src={logo} alt="logo" />
      </div>

      <div className="nav-items">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/aboutus">About Us</Link></li>
          <li><Link to="/contactus">Contact Us</Link></li>
          <li><Link to="/contactus">Cart</Link></li>

          <button
            className="login-btn"
            onClick={() =>
              setBtnName(btnName === "Login" ? "Logout" : "Login")
            }
          >
            {btnName}
          </button>

        </ul>
      </div>
    </div>
  );
};

export default Header;
