import React from "react";
import logo from "../../assets/logo.png";
import "./Header.css";

const Header = () => (
  <div className="header">
    <div className="logo-container">
      <img className="logo" src={logo} alt="logo" />
    </div>
    <div className="nav-items">
      <ul>
        <li>Home</li>
        <li>About Us</li>
        <li>Contact Us</li>
        <li>Cart</li>
      </ul>
    </div>
  </div>
);

export default Header;
