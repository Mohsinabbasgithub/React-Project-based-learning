import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../../components/store";
import Shimmer from "../Shimmer/Shimmer";
import "./RestaurantMenu.css";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const [menuData, setMenuData] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchMenu = async () => {
      const data = await fetch(
        `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${resId}&submitAction=ENTER`
      );
      const json = await data.json();
      const filteredData =
        json?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
          (e) =>
            e.card?.card?.["@type"] ===
            "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
        );
      setMenuData(filteredData || []);
    };

    fetchMenu();
  }, [resId]);

  if (!menuData) return <Shimmer />;

  return (
    <div className="menu-page">
      {menuData.map((category) => (
        <div key={category?.card?.card?.title} className="menu-category">
          <h2>{category?.card?.card?.title}</h2>

          {category?.card?.card?.itemCards?.map((item) => (
            <div key={item?.card?.info?.id} className="menu-item">
              <div className="menu-item-left">
                <div className="item-title">
                  {item?.card?.info?.name}{" "}
                  {item?.card?.info?.isBestseller && (
                    <span className="bestseller">★ Bestseller</span>
                  )}
                </div>
                <div className="item-price">
                  PKR{item?.card?.info?.price / 100}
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
        </div>
      ))}
    </div>
  );
};

export default RestaurantMenu;