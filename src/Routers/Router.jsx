import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Components/Home/Home";
import AllProducts from "../Components/AllProducts/AllProducts";
import Login from "../Components/Auth/Login/Login";
import Register from "../Components/Auth/Register";
import CreateAproduct from "../Components/CreateAProduct/CreateAproduct";
import PrivateRoute from "./PrivateRoute";
import ProductDetails from "../Components/ProductDetails/ProductDetails";
import MyBids from "../Components/MyBids/MyBids";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "all-products",
        loader: () => fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/products`),
        Component: AllProducts,
      },
      {
        path: "my-products",
        element: (
          <PrivateRoute>
            <div>
              <h2>My Products</h2>
            </div>
          </PrivateRoute>
        ),
      },
      {
        path: "create-product",
        element: (
          <PrivateRoute>
            <CreateAproduct />
          </PrivateRoute>
        ),
      },
      {
        path: "my-bids",
        element: (
          <PrivateRoute>
            <MyBids />
          </PrivateRoute>
        ),
      },
      {
        path: "productDetails/:id",
        loader: ({ params }) => fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/products/${params.id}`),
        element: (
          <PrivateRoute>
            <ProductDetails />
          </PrivateRoute>
        )
      },

      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
]);

export default router;
