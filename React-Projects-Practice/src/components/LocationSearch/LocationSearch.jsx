// src/components/LocationSearch/LocationSearch.jsx
import React, { useState } from "react";
import "./LocationSearch.css";
const LocationSearch = ({ onLocationSelect }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // Google Maps Places API (ya Nominatim) ke sath call
  const fetchSuggestions = async (input) => {
    if (!input) return setSuggestions([]);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${input}&format=json&addressdetails=0&limit=50`
      );
      const data = await res.json();
      setSuggestions(data);
    } catch (err) {
      console.error("Error fetching suggestions:", err);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    fetchSuggestions(value);
  };

  const handleSelect = (item) => {
    setQuery(item.display_name);
    setSuggestions([]);
    // Send selected lat/lng to parent
    onLocationSelect({
      lat: item.lat,
      lng: item.lon,
      name: item.display_name,
    });
  };

  return (
    <div className="location-search">
      <input
        type="text"
        placeholder="Enter your location..."
        value={query}
        onChange={handleChange}
      />
      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((item) => (
            <li key={item.place_id} onClick={() => handleSelect(item)}>
              {item.display_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LocationSearch;