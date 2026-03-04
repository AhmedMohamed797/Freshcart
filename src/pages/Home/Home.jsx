import FeaturedProducts from "../../components/FeaturedProducts/FeaturedProducts";
import HomeCategories from "../../components/HomeCategories/HomeCategories";
import HomeDeals from "../../components/HomeDeals/HomeDeals";
import HomeFeatures from "../../components/HomeFeatures/HomeFeatures";
import HomeSlider from "../../components/HomeSlider/HomeSlider";
import PageMetaTags from "../PageMetaTags/PageMetaTags";

export default function Home() {
  return (
    <>
      <PageMetaTags title="FreshCart | Home" />
      <HomeSlider />
      <HomeFeatures />
      <HomeCategories />
      <HomeDeals />
      <FeaturedProducts />
    </>
  );
}
