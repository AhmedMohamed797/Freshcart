import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import WishlistItem from "../../components/WishlistItem/WishlistItem";
import { useContext } from "react";
import { WishlistContext } from "../../context/wishlist.context";
import { Link } from "react-router";
import WishlistSkeleton from "../../components/Skeleton/WishlistSkeleton";
import PageMetaTags from "../PageMetaTags/PageMetaTags";

export default function Wishlist() {
  const { wishlistItems, isLoading } = useContext(WishlistContext);

  if (isLoading) return <WishlistSkeleton />;

  const { count, data } = wishlistItems;

  return (
    <>
      <PageMetaTags title="FreshCart | Wishlist" />
      <div>
        <div className="grid">
          {/* Left Section - Wishlist Items */}
          <div className="">
            <div className="rounded-xl bg-white">
              {/* Header */}
              <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                <div className="rounded-lg bg-red-100 p-2">
                  <FontAwesomeIcon
                    icon={faHeart}
                    className="h-5 w-5 text-red-600"
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    My Wishlist
                  </h1>
                  {count > 0 && (
                    <p className="mt-0.5 text-sm text-gray-600">
                      {count} items in your wishlist
                    </p>
                  )}
                </div>
              </div>

              {/* Wishlist Items List */}
              <div className="space-y-4">
                {count > 0 ? (
                  <>
                    {data.map((product) => {
                      return (
                        <WishlistItem key={product.id} productInfo={product} />
                      );
                    })}
                  </>
                ) : (
                  <>
                    <div className="flex flex-col items-center justify-center gap-3 py-8">
                      <p>
                        Your wishlist is empty{" "}
                        <FontAwesomeIcon
                          icon={faHeart}
                          className="text-red-500"
                        />
                      </p>
                      <p>
                        You can continue shopping from{" "}
                        <Link to={"/"} className="text-primary-600">
                          Here
                        </Link>
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
