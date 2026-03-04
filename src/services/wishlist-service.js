import { apiClient } from "./api-client";

//* Add product to wishlist
export async function addProductToWishlist({ id }) {
  const options = {
    url: "/wishlist",
    method: "POST",
    data: {
      productId: id,
    },
  };

  const response = await apiClient.request(options);
  return response;
}

//& Display wishlist products
export async function fetchWishlistProducts() {
  const options = {
    url: "/wishlist",
    method: "GET",
  };

  const response = await apiClient.request(options);
  return response;
}

//! Remove wishlist product
export async function removeWishlistProduct({ id }) {
  const options = {
    url: `/wishlist/${id}`,
    method: "DELETE",
  };

  const response = await apiClient.request(options);
  return response;
}
