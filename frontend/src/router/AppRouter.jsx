import { createBrowserRouter, RouterProvider } from "react-router";
import App from "../App";
import AuthLayout from "../app/layouts/AuthLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import CreateProduct from "../features/products/pages/CreateProduct";
import SellerDashboard from "../features/products/pages/SellerDashboard";
import PublicProtectedRoutes from "../app/protectedRoutes/PublicProtectedRoutes";
import SellerLayout from "../app/layouts/SellerLayout";
import SellerProtectedRoute from "../app/protectedRoutes/SellerProtectedRoute";
import AuthInitializer from "../app/store/pages/AuthInitializer";
import PrivateProtectedRoute from "../app/protectedRoutes/PrivateProtectedRoute";
import MainLayout from "../app/layouts/MainLayout";
import Homepage from "../features/home/pages/Homepage";
import ProductDetails from "../features/home/pages/ProductDetails";
import SellerProductDetails from "../features/products/pages/SellerProductDetails";
import CartPage from "../features/cart/pages/CartPage";
import OrderSuccess from "../features/cart/pages/OrderSuccess";
import WishlistPage from "../features/wishlist/pages/WishListPage";
import MenProducts from "../features/home/pages/MensProductPage";
import WomenProducts from "../features/home/pages/WomenProductPage";
import KidsProductPage from "../features/home/pages/KidsProductPage";
import MyOrdersPage from "../features/cart/pages/MyOrdersPage";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <App />,
    },
    {
      element: <AuthInitializer />,
      children: [
        {
          path: "/auth",
          element: <PublicProtectedRoutes />,
          children: [
            {
              path: "",
              element: <AuthLayout />,
              children: [
                {
                  path: "login",
                  element: <LoginPage />,
                },
                {
                  path: "register",
                  element: <RegisterPage />,
                },
              ],
            },
          ],
        },

        {
          path: "/home",
          element: <PrivateProtectedRoute />,
          children: [
            {
              path: "",
              element: <MainLayout />,
              children: [
                {
                  path: "",
                  element: <Homepage />,
                },
                {
                  path: "/home/:productId",
                  element: <ProductDetails />,
                },
                {
                  path: "/home/cart",
                  element: <CartPage />,
                },
                {
                  path: "/home/cart/order-success",
                  element: <OrderSuccess />,
                },
                {
                  path: "/home/wishlist",
                  element: <WishlistPage />,
                },
                {
                  path: "/home/mens",
                  element: <MenProducts />,
                },
                {
                  path: "/home/womens",
                  element: <WomenProducts />
                },
                {
                  path: "/home/kids",
                  element: <KidsProductPage />
                },
                {
                  path: "/home/orders",
                  element: <MyOrdersPage />,
                },
              ],
            },
          ],
        },

        {
          path: "/seller",
          element: <SellerProtectedRoute />,
          children: [
            {
              path: "",
              element: <SellerLayout />,
              children: [
                {
                  path: "create-product",
                  element: <CreateProduct />,
                },
                {
                  path: "dashboard",
                  element: <SellerDashboard />,
                },
                {
                  path: "dashboard/:productId",
                  element: <SellerProductDetails />,
                },
              ],
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
