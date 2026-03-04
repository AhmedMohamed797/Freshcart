import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import NotFound from "./pages/NotFound/NotFound";
import Wishlist from "./pages/Wishlist/Wishlist";
import SearchProducts from "./pages/SearchProducts/SearchProducts";
import Cart from "./pages/Cart/Cart";
import Orders from "./pages/Orders/Orders";
import ForgetPassword from "./pages/ForgetPassword/ForgetPassword";
import Checkout from "./pages/Checkout/Checkout";
import Categories from "./pages/Categories/Categories";
import Brands from "./pages/Brands/Brands";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import { ToastContainer } from "react-toastify";
import AuthProvider from "./context/auth.context";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import CartProvider from "./context/cart.context";
import WishlistProvider from "./context/wishlist.context";
import AccountLayout from "./components/AccountLayout/AccountLayout";
import OfflineBadge from "./components/OfflineBadge/OfflineBadge";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import AllOrders from "./components/Allorders/Allorders";
import ResetCode from "./pages/ResetCode/ResetCode";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import AccountInfo from "./pages/AccountInfo/AccountInfo";

function App() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 2 * 60 * 1000,
        gcTime: 5 * 60 * 1000,
        retry: 2,
        retryDelay: 5000,
      },
    },
  });

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      //& This is Outlet
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "signup",
          element: <Signup />,
        },
        {
          path: "forget-password",
          element: <ForgetPassword />,
        },
        {
          path: "reset-code",
          element: <ResetCode />,
        },
        {
          path: "reset-password",
          element: <ResetPassword />,
        },
        {
          path: "wishlist",
          element: (
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          ),
        },
        {
          path: "cart",
          element: (
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          ),
        },
        {
          path: "allorders",
          element: (
            <ProtectedRoute>
              <AllOrders />
            </ProtectedRoute>
          ),
        },
        {
          path: "account",
          element: (
            <ProtectedRoute>
              <AccountLayout />
            </ProtectedRoute>
          ),
          children: [
            {
              path: "dashboard",
              element: <h1>Account Dashboard</h1>,
            },
            {
              path: "orders",
              element: <Orders />,
            },
            {
              path: "wishlist",
              element: <Wishlist />,
            },
            {
              path: "address",
              element: <h1>Address</h1>,
            },
            {
              path: "payment-methods",
              element: <h1>Payment Methods</h1>,
            },
            {
              path: "account-info",
              element: <AccountInfo />,
            },
          ],
        },
        {
          path: "checkout",
          element: (
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          ),
        },
        {
          path: "categories",
          element: <Categories />,
        },
        {
          path: "brands",
          element: <Brands />,
        },
        {
          path: "product/:id",
          element: <ProductDetails />,
        },
        {
          path: "search-products",
          element: <SearchProducts />,
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ]);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <OfflineBadge>
          <AuthProvider>
            <WishlistProvider>
              <CartProvider>
                <RouterProvider router={router} />
                <ToastContainer
                  position="top-right"
                  autoClose={2000}
                  closeButton={false}
                  closeOnClick={true}
                />
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </OfflineBadge>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </>
  );
}

export default App;
