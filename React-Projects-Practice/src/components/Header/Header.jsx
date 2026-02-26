import React, { useState } from "react";
import logo from "../../assets/logo.png";
import "./Header.css";
import { Link } from "react-router-dom";
import useOnline from "../useOnlineStatus/useOnlineStatus";
import UserContext from "../UserContext";
import { useSelector } from "react-redux";

const Header = ({ setCoords }) => {
  const cartItems = useSelector((state) => state.cart.items);
  const { user } = React.useContext(UserContext);
  const [btnName, setBtnName] = useState("Login");
  const onlineStatus = useOnline();

  const [locationInput, setLocationInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  // Fetch suggestions from Nominatim
  const fetchSuggestions = async (input) => {
    if (!input) return setSuggestions([]);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${input}&format=json&addressdetails=1&limit=5`
      );
      const data = await res.json();
      setSuggestions(data);
      setShowDropdown(true);
    } catch (err) {
      console.error("Error fetching location suggestions:", err);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setLocationInput(value);
    fetchSuggestions(value);
  };

  const handleSelect = (item) => {
    setLocationInput(item.display_name);
    setSuggestions([]);
    setShowDropdown(false);
    setCoords({ lat: parseFloat(item.lat), lng: parseFloat(item.lon) });
  };

  return (
    <div className="header">
      {/* Logo */}
      <div className="logo-container">
        <img className="logo" src={logo} alt="logo" />
      </div>

      {/* Location search like Swiggy */}
      <div className="location-wrapper">
        <span className="location-pin">📍</span>
        <input
          type="text"
          placeholder="Enter your city"
          value={locationInput}
          onChange={handleChange}
          className="location-input"
        />
        {showDropdown && suggestions.length > 0 && (
          <ul className="location-suggestions">
            {suggestions.map((item) => (
              <li key={item.place_id} onClick={() => handleSelect(item)}>
                {item.display_name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Navigation */}
      <div className="nav-items">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/aboutus">About Us</Link></li>
          <li><Link to="/contactus">Contact Us</Link></li>
          <li><Link to="/cart">Cart({cartItems.length})</Link></li>
          <li><Link to="/grocery">Grocery</Link></li>
          <li>
            <button
              className="login-btn"
              onClick={() =>
                setBtnName(btnName === "Login" ? "Logout" : "Login")
              }
            >
              {btnName}
            </button>
          </li>
          <li className="status">
            Online Status: {onlineStatus ? "🟢" : "🔴"}
          </li>
        </ul>
      </div>

      <h2 className="name">Welcome, {user.name}</h2>
    </div>
  );
};

export default Header;