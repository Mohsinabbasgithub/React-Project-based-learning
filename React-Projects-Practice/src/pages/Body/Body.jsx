import React, { useState } from "react";
import { useEffect } from "react";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import "./Body.css";
import { restaurantsListData } from "../../data/restaurants";

const Body = () => {
  const [searchText, setSearchText] = useState("");
  const [restaurantsList, setRestaurantsList] = useState(restaurantsListData);

  // Filter by type
const typeFilteredRestaurants = restaurantsList.filter((c) => {
  return (
    c.card.card["@type"] ===
    "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
  );
});

// Then filter by search text
const filteredRestaurants = typeFilteredRestaurants.filter((restaurant) => {
  return restaurant.card.card.info.name
    .toLowerCase()
    .includes(searchText.toLowerCase());
});



const fetchData = async ()=>{
  const data = await fetch("https://www.swiggy.com/mapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&collection=83637&tags=layout_CCS_Burger&sortBy=&filters=&type=rcv2&offset=0&carousel=true&third_party_vendor=1");
  const json = await data.json();
  console.log(json);
  setRestaurantsList(json.data.cards);
};
useEffect(()=>{

  fetchData();

},[]);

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
