import { createContext, useContext, useEffect, useState } from "react";
import {
  addProductToCart,
  clearCart,
  getCartItems,
  removeCartItem,
  updateProductQuantity,
} from "./../services/cart-service";
import { toast } from "react-toastify";
import { AuthContext } from "./auth.context";

//~ From Sweat Alert
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
withReactContent(Swal);

const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cartInfo, setCartInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState(null);
  const { token } = useContext(AuthContext);

  //& Display cart items
  async function handleFetchCartItems() {
    try {
      setIsLoading(true);
      const response = await getCartItems();
      if (response.success) {
        setIsLoading(false);
        setIsError(false);
        setCartInfo(response.data);
      }
    } catch (error) {
      setIsLoading(false);
      setIsError(true);
      setError(error);
    }
  }

  //* Add product to cart
  async function handleAddProductToCart({ id }) {
    try {
      const response = await addProductToCart({ id });
      if (response.success) {
        toast.success(response.data.message);
        await handleFetchCartItems();
      }
    } catch (error) {
      toast.error(error.message);
      setIsError(true);
      setError(error);
    }
  }

  //? Remove cart item
  async function handleRemoveCartItem({ id }) {
    try {
      const alert = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        iconColor: "#d33",
        confirmButtonColor: "#d33",
        cancelButtonColor: "#333446",
        confirmButtonText: "Yes, delete it!",
      });

      if (alert.isConfirmed) {
        const toastId = toast.loading("Deleting Item...");
        const response = await removeCartItem({ id });
        if (response.success) {
          toast.success("Item Deleted Successfully");
          toast.dismiss(toastId);
          setCartInfo(response.data);
        }
      }
    } catch (error) {
      setIsError(true);
      setError(error);
    }
  }

  //! Clear cart
  async function handleClearCart() {
    try {
      const alert = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        iconColor: "#d33",
        confirmButtonColor: "#d33",
        cancelButtonColor: "#333446",
        confirmButtonText: "Yes, delete it!",
      });

      if (alert.isConfirmed) {
        const toastId = toast.loading("Clearing Cart...");
        const response = await clearCart();

        if (response.success) {
          toast.success("Cart Cleared Successfully");
          toast.dismiss(toastId);
          await handleFetchCartItems();
        }
      }
    } catch (error) {
      setIsError(true);
      setIsLoading(false);
      setError(error);
    }
  }

  //^ Updating Product Quantity
  async function handleUpdatingProductQuantity({ id, count }) {
    try {
      const response = await updateProductQuantity({ id, count });

      if (response.success) {
        setCartInfo(response.data);
      }
    } catch (error) {
      setIsError(true);
      setError(error);
    }
  }

  useEffect(() => {
    if (token) {
      handleFetchCartItems();
    } else {
      // Reset cart when user logs out
      setCartInfo(null);
      setIsLoading(false);
      setIsError(false);
      setError(null);
    }
  }, [token]);

  return (
    <CartContext.Provider
      value={{
        cartInfo,
        setCartInfo,
        isLoading,
        isError,
        error,
        handleAddProductToCart,
        handleRemoveCartItem,
        handleClearCart,
        handleUpdatingProductQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export { CartContext };
