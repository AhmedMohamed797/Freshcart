import { apiClient } from "./api-client";

//* Add product to cart
export async function addProductToCart({ id }) {
  const options = {
    url: "/cart",
    method: "POST",
    data: {
      productId: id,
    },
  };

  const response = await apiClient.request(options);
  return response;
}

//& Display cart items
export async function getCartItems() {
  const options = {
    method: "GET",
    url: "/cart",
  };

  const response = await apiClient.request(options);
  return response;
}

//? Delete cart item
export async function removeCartItem({ id }) {
  const options = {
    url: `/cart/${id}`,
    method: "DELETE",
  };

  const response = await apiClient.request(options);
  return response;
}

//! Clear cart
export async function clearCart() {
  const options = {
    url: "/cart",
    method: "DElETE",
  };

  const response = await apiClient.request(options);
  return response;
}

//^ Updating Product Quantity
export async function updateProductQuantity({ id, count }) {
  const options = {
    url: `/cart/${id}`,
    method: "PUT",
    data: {
      count,
    },
  };

  const response = await apiClient.request(options);
  return response;
}
