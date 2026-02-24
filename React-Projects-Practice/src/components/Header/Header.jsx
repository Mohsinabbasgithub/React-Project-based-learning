import React, { useState } from "react";
import logo from "../../assets/logo.png";
import "./Header.css";
import { Link } from "react-router-dom";
import useOnline from "../useOnlineStatus/useOnlineStatus";
import UserContext from "../UserContext";
import { useSelector } from "react-redux";

const Header = () => {
  const cartItems = useSelector(state => state.cart.items);

  const {user} = React.useContext(UserContext);
  const [btnName, setBtnName] = useState("Login");
  const onlineStatus = useOnline();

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
          <li><Link to="/cart">Cart({cartItems.length})</Link></li>
          <li><Link to="/grocery">Grocery</Link></li>
          <li><button
            className="login-btn"
            onClick={() =>
              setBtnName(btnName === "Login" ? "Logout" : "Login")} >
            {btnName}
          </button></li>
          <li className="status">Online Status:{onlineStatus ? "🟢":"🔴"}</li>
        </ul>
        
      </div>
      <h2 className="name">Welcome, {user.name}</h2>

    </div>
  );
};

export default Header;
