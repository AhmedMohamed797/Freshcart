import { useQuery } from "@tanstack/react-query";
import { getProductDetails } from "../services/product-service";

export default function useProductsDetails(id) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["productDetails", id],
    queryFn: () => getProductDetails({ id }),
  });

  return {
    productDetails: data?.data.data,
    isLoading,
    isError,
    error,
  };
}
