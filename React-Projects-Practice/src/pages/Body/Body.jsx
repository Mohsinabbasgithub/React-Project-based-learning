import React, { useState } from "react";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import "./Body.css";
import { restaurantsListData } from "../../data/restaurants";

const Body = () => {
  const [searchText, setSearchText] = useState("");
  const [restaurantsList, setRestaurantsList] = useState(restaurantsListData);

  // Filtered list based on search text
  const filteredRestaurants = restaurantsList.filter((restaurant) =>
    restaurant.card.card.info.name
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  return (
    <div className="body">
      {/* Search Input */}
      <div className="search">
        <input
          type="text"
          placeholder="Search restaurants..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* Restaurants List */}
      <div className="res-container">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.card.card.info.id}
            resData={restaurant}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;
