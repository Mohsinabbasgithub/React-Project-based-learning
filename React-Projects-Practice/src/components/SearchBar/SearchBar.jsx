import React from "react";
import "./SearchBar.css";

const SearchBar = ({ searchText, setSearchText }) => (
  <div className="search">
    <input
      placeholder="Search restaurants..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
    />
  </div>
);

export default SearchBar;
