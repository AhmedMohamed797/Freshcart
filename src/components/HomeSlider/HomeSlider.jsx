import swiperImg1 from "../../assets/images/home-slider-1.png";
import swiperImg2 from "../../assets/images/home-slider-2.png";
import { Swiper } from "swiper/react";
import { SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

export default function HomeSlider() {
  return (
    <>
      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        slidesPerView={1}
        autoplay={{ delay: 5000 }}
        navigation
        loop={true}
        pagination={{ clickable: true }}
      >
        <SwiperSlide>
          <div
            style={{
              backgroundImage: `url('${swiperImg1}')`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            <div className="overlay from-primary-600/95 to-primary-600/45 bg-gradient-to-r py-26">
              <div className="container space-y-4">
                <h2 className="text-2xl font-bold text-white">
                  Fresh products delievered <br /> to your door
                </h2>
                <p className="text-white/80">
                  Get 20% Off for your first order
                </p>
                <div className="space-x-3">
                  <button className="btn text-primary-600 border border-gray-300 bg-white hover:bg-gray-300">
                    Shop Now
                  </button>
                  <button className="btn hover:text-primary-600 border border-white bg-transparent text-white hover:bg-white">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div
            style={{
              backgroundImage: `url('${swiperImg2}')`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            <div className="overlay from-primary-600/95 to-primary-600/45 bg-gradient-to-r py-26">
              <div className="container space-y-4">
                <h2 className="text-2xl font-bold text-white">
                  Fresh products delievered <br /> to your door
                </h2>
                <p className="text-white/80">
                  Get 20% Off for your first order
                </p>
                <div className="space-x-3">
                  <button className="btn text-primary-600 border border-gray-300 bg-white hover:bg-gray-300">
                    Shop Now
                  </button>
                  <button className="btn hover:text-primary-600 border border-white bg-transparent text-white hover:bg-white">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
}
