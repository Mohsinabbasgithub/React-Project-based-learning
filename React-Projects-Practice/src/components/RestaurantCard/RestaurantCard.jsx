import React from "react";
import "./RestaurantCard.css";

const RestaurantCard = ({ resData }) => {
  const info = resData?.card?.card?.info;

  return (
    <div className="res-card">
      {info.aggregatedDiscountInfoV3 && (
        <div className="discount-badge">{info.aggregatedDiscountInfoV3.header}</div>
      )}
      <img
        className="res-logo"
        src={"https://media-assets.swiggy.com/swiggy/image/upload/" + info.cloudinaryImageId}
        alt="res-img"
      />
      <h3>{info.name}</h3>
      <h4>{info.cuisines.join(", ")}</h4>
      <h4>{info.areaName}</h4>
      <div className="card-bottom">
        <span className="rating">⭐ {info.avgRating}</span>
        <span>{info.sla?.slaString}</span>
      </div>
    </div>
  );
};

export default RestaurantCard;
