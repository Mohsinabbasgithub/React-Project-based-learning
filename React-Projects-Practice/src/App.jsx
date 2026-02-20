import  { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Header from "./components/Header/Header";
import Body from "./pages/Body/Body";
import AboutUs from "./pages/AboutUs/AboutUs";
import ContactUs from "./pages/ContactUs/ContactUs";
import RestaurantMenu from "./components/RestaurantMenu/RestaurantMenu";
// import Grocery from "./pages/Grocery/Grocery";
// Layout component wraps header + page content
const Layout = () => (
  <div className="app">
    <Header />
    <Outlet />
  </div>
);
// Lazy load the Grocery component for code splitting
const Grocery = lazy(()=> import("./pages/Grocery/Grocery"));
// Routes
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Body /> },
      { path: "aboutus", element: <AboutUs /> },
      { path: "contactus", element: <ContactUs /> },
      { path: "grocery", element: <Suspense fallback={<h1>loading....</h1>}><Grocery /></Suspense> }, 
      { path: "restaurants/:resId", element: <RestaurantMenu /> } 
    ],
  },
]);

function App() {
  return <RouterProvider router={appRouter} />;
  
}
export default App;
