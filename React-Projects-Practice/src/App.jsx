import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Header from "./components/Header/Header";
import Body from "./pages/Body/Body";
import AboutUs from "./pages/AboutUs/AboutUs";
import ContactUs from "./pages/ContactUs/ContactUs";
import RestaurantMenu from "./components/RestaurantMenu/RestaurantMenu"; // fixed casing

// Layout component wraps header + page content
const Layout = () => (
  <div className="app">
    <Header />
    <Outlet />
  </div>
);

// Routes
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Body /> },
      { path: "aboutus", element: <AboutUs /> },
      { path: "contactus", element: <ContactUs /> },
      { path: "restaurants/:resId", element: <RestaurantMenu /> }, // plural matches Link
    ],
  },
]);

function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;
