import React, { useState, useEffect } from "react";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import Shimmer from "../../components/Shimmer/Shimmer";
import "./Body.css";
const Body = () => {
  // State to hold search text and list of restaurants
  const [searchText, setSearchText] = useState("");
  const [restaurantsList, setRestaurantsList] = useState([]);

  // Filter by type
  const typeFilteredRestaurants = restaurantsList.filter((c) => {
    return (
      c.card.card["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
    );
  });
console.log(typeFilteredRestaurants);

  // Then filter by search text
  const filteredRestaurants = typeFilteredRestaurants.filter((restaurant) => {
    return restaurant.card.card.info.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
  });


  // API call
  
  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/mapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&collection=83637&tags=layout_CCS_Burger&sortBy=&filters=&type=rcv2&offset=0&carousel=true&third_party_vendor=1"
    );
    
    const json = await data.json();
    setRestaurantsList(json.data.cards);
  };

  // Run on mount
  useEffect(() => {
    fetchData();
  }, []);
  console.log("restaurants List",restaurantsList);
if (typeFilteredRestaurants.length === 0) {
  return <Shimmer />;
}
if (restaurantsList.length === 0) {
  return <Shimmer />;
}
  return (
    <div className="body">
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
      />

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
