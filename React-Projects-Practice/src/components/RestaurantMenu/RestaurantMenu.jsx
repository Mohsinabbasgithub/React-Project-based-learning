import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../../components/store";
import Shimmer from "../Shimmer/Shimmer";
import "./RestaurantMenu.css";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const dispatch = useDispatch();

  const [allItems, setAllItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(
          `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${resId}&submitAction=ENTER`
        );
        const json = await response.json();

        const categories =
          json?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
            (e) =>
              e.card?.card?.["@type"] ===
              "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
          ) || [];

        // 🔥 Flatten all category items into single array
        const flattenedItems = categories.flatMap(
          (cat) => cat?.card?.card?.itemCards || []
        );

        setAllItems(flattenedItems);
        setCurrentPage(1);
      } catch (err) {
        console.error("Error fetching menu:", err);
      }
    };

    fetchMenu();
  }, [resId]);

  if (!allItems.length) return <Shimmer />;

  const totalPages = Math.ceil(allItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = allItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="menu-page">
      {currentItems.map((item) => (
        <div key={item?.card?.info?.id} className="menu-item">
          <div className="menu-item-left">
            <div className="item-title">
              {item?.card?.info?.name}
              {item?.card?.info?.isBestseller && (
                <span className="bestseller"> ★ Bestseller</span>
              )}
            </div>

            <div className="item-price">
              PKR {item?.card?.info?.price / 100}
            </div>

            <div className="item-rating">
              ⭐ {item?.card?.info?.avgRating} (
              {item?.card?.info?.totalRatings})
            </div>

            <div className="item-description">
              {item?.card?.info?.description}
            </div>
          </div>

          <div className="menu-item-right">
            {item?.card?.info?.imageId && (
              <img
                src={`https://media-assets.swiggy.com/swiggy/image/upload/${item?.card?.info?.imageId}`}
                alt={item?.card?.info?.name}
              />
            )}

            <button
              className="add-btn"
              onClick={() =>
                dispatch(
                  addItem({
                    id: item?.card?.info?.id,
                    name: item?.card?.info?.name,
                    price: item?.card?.info?.price / 100,
                  })
                )
              }
            >
              ADD
            </button>
          </div>
        </div>
      ))}

      {/* ✅ Single Pagination */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(
          (pageNum) => (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              style={{
                margin: "0 5px",
                padding: "6px 12px",
                borderRadius: "4px",
                border:
                  pageNum === currentPage
                    ? "2px solid #ff7a00"
                    : "1px solid #ccc",
                backgroundColor:
                  pageNum === currentPage ? "#ff7a00" : "#fff",
                color:
                  pageNum === currentPage ? "#fff" : "#000",
                cursor: "pointer",
              }}
            >
              {pageNum}
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default RestaurantMenu;