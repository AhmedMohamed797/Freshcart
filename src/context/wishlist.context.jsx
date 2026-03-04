import { createContext, useContext, useEffect, useState } from "react";
import {
  addProductToWishlist,
  fetchWishlistProducts,
  removeWishlistProduct,
} from "../services/wishlist-service";
import { toast } from "react-toastify";
import { AuthContext } from "./auth.context";

const WishlistContext = createContext(null);

export default function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState(null);
  const { token } = useContext(AuthContext);

  //* Add Product to Wishlist
  async function handleAddProductToWishlist({ id }) {
    try {
      const response = await addProductToWishlist({ id });
      if (response.success) {
        toast.success(response.data.message);
        await handleFetchWishlistProducts();
      }
    } catch (error) {
      setIsError(true);
      setError(error);
    }
  }

  //& Display wishlist products
  async function handleFetchWishlistProducts() {
    try {
      setIsLoading(true);
      const response = await fetchWishlistProducts();

      if (response.success) {
        setIsLoading(false);
        setIsError(false);
        setWishlistItems(response.data);
      }
    } catch (error) {
      setIsLoading(false);
      setIsError(true);
      setError(error);
    }
  }

  //! Remove wishlist product
  async function handleRemoveWishlistProduct({ id }) {
    try {
      const response = await removeWishlistProduct({ id });
      if (response.success) {
        await handleFetchWishlistProducts();
      }
    } catch (error) {
      setError(error);
    }
  }

  useEffect(() => {
    if (token) {
      handleFetchWishlistProducts();
    } else {
      // Reset cart when user logs out
      setWishlistItems(null);
      setIsLoading(false);
      setIsError(false);
      setError(null);
    }
  }, [token]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        isLoading,
        isError,
        error,
        handleAddProductToWishlist,
        handleRemoveWishlistProduct,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export { WishlistContext };
