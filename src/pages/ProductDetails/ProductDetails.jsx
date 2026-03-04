import ProductInfo from "../../components/ProductInfo/ProductInfo";
import { useParams } from "react-router";
import ProductDetailsTabs from "../../components/ProductDetailsTabs/ProductDetailsTabs";
import RelatedProducts from "../../components/RelatedProducts/RelatedProducts";
import PageMetaTags from "../PageMetaTags/PageMetaTags";
import ProductDetailsSkeleton from "../../components/Skeleton/ProductDetailsSkeleton";
import useProductsDetails from "../../hooks/useProductsDetails";

export default function ProductDetails() {
  const { id } = useParams();

  const { productDetails, isLoading } = useProductsDetails( id );

  if (isLoading) return <ProductDetailsSkeleton />;

  return (
    <>
      <PageMetaTags title={productDetails.title} />
      <ProductInfo productDetails={productDetails} />
      <ProductDetailsTabs productDetails={productDetails} />
      <RelatedProducts productDetails={productDetails} />
    </>
  );
}
