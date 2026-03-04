import ProductCard from "../ProductCard/ProductCard";
import FeaturedProductsSkeleton from "../Skeleton/FeaturedProductsSkeleton";
import useProducts from "../../hooks/useProducts";

export default function FeaturedProducts() {
  const { products, isLoading } = useProducts();
  if (isLoading) return <FeaturedProductsSkeleton />;

  return (
    <>
      <section className="p-8">
        <div className="container">
          <h2 className="text-2xl font-bold text-gray-700">
            Featured Products
          </h2>
          <div className="grid gap-5 py-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => {
              return <ProductCard key={product.id} productInfo={product} />;
            })}
          </div>
        </div>
      </section>
    </>
  );
}
