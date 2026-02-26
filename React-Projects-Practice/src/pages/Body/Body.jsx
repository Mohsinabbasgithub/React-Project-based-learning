import { useState, useEffect } from "react";
import { useOutletContext, Link } from "react-router-dom";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import Shimmer from "../../components/Shimmer/Shimmer";
import "./Body.css";

const Body = () => {
  const { coords } = useOutletContext(); 
  const [searchText, setSearchText] = useState("");
  const [restaurantsList, setRestaurantsList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 5; // items per page

  const fetchData = async () => {
    try {
      const data = await fetch(
        `https://www.swiggy.com/dapi/restaurants/list/v5?lat=${coords.lat}&lng=${coords.lng}&collection=80396&tags=&sortBy=&filters=&type=rcv2&offset=0&page_type=null`
      );
      const json = await data.json();
      setRestaurantsList(json?.data?.cards || []);
    } catch (err) {
      console.error("Error fetching restaurants:", err);
    }
  };

  useEffect(() => {
    fetchData();
    setCurrentPage(1); // reset to first page on location change
  }, [coords]);

  const typeFilteredRestaurants = restaurantsList.filter(
    (c) => c.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
  );

  const filteredRestaurants = typeFilteredRestaurants.filter((restaurant) =>
    restaurant.card.card.info.name.toLowerCase().includes(searchText.toLowerCase())
  );

  if (!restaurantsList.length || !typeFilteredRestaurants.length) {
    return <Shimmer />;
  }

  // Pagination logic
  const totalPages = Math.ceil(filteredRestaurants.length / limit);
  const startIndex = (currentPage - 1) * limit;
  const currentRestaurants = filteredRestaurants.slice(startIndex, startIndex + limit);

  return (
    <div className="body">
      <SearchBar searchText={searchText} setSearchText={setSearchText} />

      <div className="res-container">
        {currentRestaurants.map((restaurant) => (
          <Link
            key={restaurant.card.card.info.id}
            to={`/restaurants/${restaurant.card.card.info.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>

      {/* Pagination numbers */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => setCurrentPage(pageNum)}
            style={{
              margin: "0 5px",
              padding: "6px 12px",
              borderRadius: "4px",
              border: pageNum === currentPage ? "2px solid #ff7a00" : "1px solid #ccc",
              backgroundColor: pageNum === currentPage ? "#ff7a00" : "#fff",
              color: pageNum === currentPage ? "#fff" : "#000",
              cursor: "pointer",
            }}
          >
            {pageNum}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Body;