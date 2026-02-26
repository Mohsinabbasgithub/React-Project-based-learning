import { lazy, Suspense, useState } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Header from "./components/Header/Header";
import { Provider } from "react-redux";
import store from "./components/store";
import Cart from "./pages/Cart/Cart";
import Body from "./pages/Body/Body";
import AboutUs from "./pages/AboutUs/AboutUs";
import ContactUs from "./pages/ContactUs/ContactUs";
import RestaurantMenu from "./components/RestaurantMenu/RestaurantMenu";
import UserContext from "./components/UserContext";

// Lazy load Grocery
const Grocery = lazy(() => import("./pages/Grocery/Grocery"));

// Layout receives coords & setCoords from App
const Layout = ({ coords, setCoords }) => (
  <div className="app">
    <Header setCoords={setCoords} />
    <Outlet context={{ coords }} /> {/* pass coords to children */}
  </div>
);

// Routes generator function
const createAppRouter = (coords, setCoords) =>
  createBrowserRouter([
    {
      path: "/",
      element: <Layout coords={coords} setCoords={setCoords} />,
      children: [
        { path: "/", element: <Body /> },
        { path: "aboutus", element: <AboutUs /> },
        { path: "contactus", element: <ContactUs /> },
        {
          path: "grocery",
          element: (
            <Suspense fallback={<h1>Loading...</h1>}>
              <Grocery />
            </Suspense>
          ),
        },
        { path: "cart", element: <Cart /> },
        { path: "restaurants/:resId", element: <RestaurantMenu /> },
      ],
    },
  ]);

function App() {
  const [coords, setCoords] = useState({ lat: 28.7041, lng: 77.1025 });
  const [user, setUser] = useState({ name: "Waleed Hassan !" });

  const appRouter = createAppRouter(coords, setCoords);

  return (
    <Provider store={store}>
      <UserContext.Provider value={{ user, setUser }}>
        <RouterProvider router={appRouter} />
      </UserContext.Provider>
    </Provider>
  );
}

export default App;