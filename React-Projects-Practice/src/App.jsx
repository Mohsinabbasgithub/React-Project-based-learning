import ReactDOM from "react-dom/client";
import "./index.css";

const Header = () => {

  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMh4UE_ualYLfTpqz2bzJdC2FGyKycpXjzZw&s"
          alt="logo"
        />
      </div>

      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const styleCard = {
  backgroundColor: "lightgrey"
};

const RestaurantCards = (Props) => {
  
  return (
    <div className="res-cards" style={styleCard}>
      <img className="res-logo" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2024/10/31/0783db3e-2ee8-4466-afa3-b257f26fe004_d9a21649-cfad-43df-bed9-6d78ce4b2adb.jpg">
      </img>
      <h3>{Props.resName}</h3>
      <h4>{Props.cusine}</h4>
      <h4>Lahore,Pakistan</h4>
      <h4>Rating: 4.5stars</h4>
    </div>
  );
};

const Body = () => {
  return (
    <div className="body">
      <div className="search">
        Search
      </div>
      <div className="res-container">
        <RestaurantCards  resName="Waqas Biryani"
        cusine="Biryani, Bar BQ"/>
        <RestaurantCards  resName="KFC"
        cusine="Burger, Fast Food"/>
       
      </div>
    </div>
  );
};

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
