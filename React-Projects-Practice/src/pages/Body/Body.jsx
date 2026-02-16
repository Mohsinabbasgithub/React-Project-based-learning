import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ needed for navigation
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import Shimmer from "../../components/Shimmer/Shimmer";
import "./Body.css";

const Body = () => {
  const [searchText, setSearchText] = useState("");
  const [restaurantsList, setRestaurantsList] = useState([]);

  // Fetch restaurant data
  const fetchData = async () => {
    try {
      const data = await fetch(
        "https://www.swiggy.com/mapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&collection=83637&tags=layout_CCS_Burger&sortBy=&filters=&type=rcv2&offset=0&carousel=true&third_party_vendor=1"
      );
      const json = await data.json();
      console.log("Fetched restaurants:", json?.data?.cards);

      setRestaurantsList(json?.data?.cards || []);
    } catch (err) {
      console.error("Error fetching restaurants:", err);
    }
  };

  // Run once on mount
  useEffect(() => {
    fetchData();
  }, []);

  // Filter only restaurant cards by @type
  const typeFilteredRestaurants = restaurantsList.filter(
    (c) => c.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
  );

  // Filter by search text
  const filteredRestaurants = typeFilteredRestaurants.filter((restaurant) =>
    restaurant.card.card.info.name
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  // Show shimmer if still loading
  if (!restaurantsList.length || !typeFilteredRestaurants.length) {
    return <Shimmer />;
  }

  return (
    <div className="body">
      <SearchBar searchText={searchText} setSearchText={setSearchText} />

      <div className="res-container">
        {filteredRestaurants.map((restaurant) => (
          <Link
            key={restaurant.card.card.info.id}
            to={`/restaurants/${restaurant.card.card.info.id}`} // ✅ navigate to restaurant menu
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
