import { Outlet } from "react-router";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/custom/Navbar";
import Home from "./pages/Home";
import StickyNavbar from "./components/custom/StickyNavbar";
import Footer from "./components/custom/Footer";
import About from "./pages/About";
import Newsletter from "./pages/Newsletter";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Shop from "./pages/Shop";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import OrderInfo from "./pages/Order-info";
import SingleProduct from "./pages/Single-product";
import SingleNewsletter from "./pages/Single-newsletter";
import ShopProduct from "./pages/Shop-product";

function App() {
  const Layout = () => {
    return (
      <div>
        <Navbar />
        <div>
          <StickyNavbar/>
          <Outlet />
        </div>
        <Footer />
      </div>
    );
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/news-articles",
          element: <Newsletter />,
        },
        {
          path: "/jobs",
          element: <Careers />,
        },
        {
          path: "/shop-default",
          element: <Shop />,
        },
        {
          path: "/category/products/:category",
          element: <Products />,
        },
        {
          path: "/info/contact-2",
          element: <Contact />,
        },
        {
          path: "/shop-2/checkout-2",
          element: <Checkout />,
        },
        {
          path: "/my-account",
          element: <Login />,
        },
        {
          path: "/info/order-tracking",
          element: <OrderInfo />,
        },
        {
          path: "/:product",
          element: <SingleProduct />,
        },
        {
          path: "articles/:news",
          element: <SingleNewsletter />,
        },
        {
          path: "product/:product",
          element: <ShopProduct />,
        },
      ],
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
