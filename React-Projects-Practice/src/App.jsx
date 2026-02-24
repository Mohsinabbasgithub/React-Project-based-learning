import  { lazy, Suspense ,useState} from "react";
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
// import Grocery from "./pages/Grocery/Grocery";

// Layout component wraps header + page content
const Layout = () => {
  
    return (  
         <div className="app">
       <Header/>   
        <Outlet />
       
     </div>
  )};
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
            { path: "cart", element: <Cart /> },
      { path: "restaurants/:resId", element: <RestaurantMenu /> } 
      
    ],
  },
]);

function App() {
  const [user, setUser] = useState({ name: "Waleed Hassan !" });

  return (
    <Provider store={store}>
      <UserContext.Provider value={{ user, setUser }}>
        <RouterProvider router={appRouter} />
      </UserContext.Provider>
    </Provider>
  );
}
export default App;
