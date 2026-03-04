import { apiClient } from "./api-client";

export async function createOrder({ paymentMethod, cartId, shippingAddress }) {
  const options = {
    url: "",
    method: "POST",
    data: {
      shippingAddress,
    },
  };

  if (paymentMethod === "cod") {
    options.url = `/orders/${cartId}`;
  } else if (paymentMethod === "online") {
    options.url = `/orders/checkout-session/${cartId}?url=${location.origin}`;
  }

  const response = await apiClient.request(options);
  return response;
}

export async function getUserOrders({ userId }) {
  const options = {
    url: `/orders/user/${userId}`,
    method: "GET",
  };

  const response = await apiClient.request(options);
  return response;
}
