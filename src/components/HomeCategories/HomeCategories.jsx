import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import HomeCategoriesSkeleton from "../Skeleton/HomeCategoriesSkeleton";
import useCategories from "../../hooks/useCategories";

export default function HomeCategories() {
  const { categories, isLoading } = useCategories();
  if (isLoading) return <HomeCategoriesSkeleton />;

  return (
    <>
      <section>
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <h2 className="text-2xl font-bold">Shop by category</h2>
            <p className="text-primary-600 hover:text-primary-700 cursor-pointer transition-colors duration-300">
              <Link to={"/categories"} className="space-x-2">
                <span>View All Categories</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </p>
          </div>

          <div className="grid gap-5 py-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {categories.map((category) => (
              <Link
                to={`/categories/${category._id}`}
                key={category._id}
                className="flex cursor-pointer flex-col items-center gap-3 rounded-lg bg-white py-3 shadow-md transition-shadow duration-300 hover:shadow-lg"
              >
                <img
                  className="size-15 rounded-full object-cover"
                  src={category.image}
                  alt={category.name}
                />
                <h3 className="font-semibold text-gray-700">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
