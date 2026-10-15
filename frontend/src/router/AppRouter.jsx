import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../app/layouts/AuthLayout";
import SellerLayout from "../app/layouts/SellerLayout";
import MainLayout from "../app/layouts/MainLayout";
import PublicProtectedRoutes from "../app/protectedRoutes/PublicProtectedRoutes";
import SellerProtectedRoute from "../app/protectedRoutes/SellerProtectedRoute";
import PrivateProtectedRoute from "../app/protectedRoutes/PrivateProtectedRoute";
import AuthInitializer from "../app/store/pages/AuthInitializer";
import PageLoader from "../app/components/PageLoader";

// Lazy-loaded page components for route-level code splitting
const App = lazy(() => import("../App"));
const LoginPage = lazy(() => import("../features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("../features/auth/pages/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("../features/auth/pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("../features/auth/pages/ResetPasswordPage"));
const Homepage = lazy(() => import("../features/home/pages/Homepage"));
const ProductDetails = lazy(() => import("../features/home/pages/ProductDetails"));
const CartPage = lazy(() => import("../features/cart/pages/CartPage"));
const OrderSuccess = lazy(() => import("../features/cart/pages/OrderSuccess"));
const WishlistPage = lazy(() => import("../features/wishlist/pages/WishListPage"));
const MenProducts = lazy(() => import("../features/home/pages/MensProductPage"));
const WomenProducts = lazy(() => import("../features/home/pages/WomenProductPage"));
const KidsProductPage = lazy(() => import("../features/home/pages/KidsProductPage"));
const MyOrdersPage = lazy(() => import("../features/cart/pages/MyOrdersPage"));
const CreateProduct = lazy(() => import("../features/products/pages/CreateProduct"));
const SellerDashboard = lazy(() => import("../features/products/pages/SellerDashboard"));
const SellerProductDetails = lazy(() => import("../features/products/pages/SellerProductDetails"));
const ExploreCollectionPage = lazy(() => import("../features/home/pages/ExploreCollectionPage"));

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Suspense fallback={<PageLoader />}>
          <App />
        </Suspense>
      ),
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
                {
                  path: "forgot-password",
                  element: <ForgotPasswordPage />,
                },
                {
                  path: "reset-password",
                  element: <ResetPasswordPage />,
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
                  path: "/home/explore",
                  element: <ExploreCollectionPage />,
                },
                {
                  path: "/home/collections",
                  element: <ExploreCollectionPage />,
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
