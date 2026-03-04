import { apiClient } from "./api-client";

export async function getAllProducts({
  page,
  keyword,
  priceGreaterThan,
  priceLessThan,
  sortedBy,
  category,
  brand,
} = {}) {
  const options = {
    method: "GET",
    url: `/products?${page ? `page=${page}` : ""}${
      keyword ? `&keyword=${keyword}` : ""
    }${priceGreaterThan ? `&price[gte]=${priceGreaterThan}` : ""}${
      priceLessThan ? `&price[lte]=${priceLessThan}` : ""
    }${sortedBy ? `&sort=${sortedBy}` : ""}${
      category ? `&category[in]=${category}` : ""
    }${brand ? `&brand=${brand}` : ""}`,
  };

  const response = await apiClient.request(options);
  return response;
}

export async function getProductDetails({ id }) {
  const options = {
    method: "GET",
    url: `/products/${id}`,
  };

  const response = await apiClient.request(options);
  return response;
}
