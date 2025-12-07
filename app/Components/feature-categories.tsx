import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { ArrowLeft, ArrowRight } from "lucide-react"; // icons

const categories = [
  { name: "Vegetable", icon: "/assets/vegetable.svg" },
  { name: "Snack", icon: "/assets/snack.svg" },
  { name: "Coffee", icon: "/assets/coffee.svg" },
  { name: "Milk", icon: "/assets/milk.svg" },
  { name: "Drinks", icon: "/assets/drinks.svg" },
  { name: "Meat", icon: "/assets/meat.svg" },
  { name: "Vegetablse", icon: "/assets/vegetable.svg" },
  { name: "Snacks", icon: "/assets/snack.svg" },
  { name: "Coffees", icon: "/assets/coffee.svg" },
];

const FeatureCategories = () => {
  return (
    <section className="md:py-[50px] p-[20px] md:px-0 max_container">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Featured Categories</h2>
        {/* Custom navigation buttons */}
        <div className="flex gap-2">
          <button className="custom-prev w-10 h-10 flex items-center justify-center rounded-md border border-green-500 text-green-600 hover:bg-green-50 transition">
            <ArrowLeft size={18} />
          </button>
          <button className="custom-next w-10 h-10 flex items-center justify-center rounded-md bg-green-500 text-white hover:bg-green-600 transition">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={16}
        slidesPerView={2}
        loop={true}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1270: { slidesPerView: 7 },
        }}
        className="w-full"
      >
        {categories.map((category) => (
          <SwiperSlide key={category.name}>
            <div className="flex flex-col items-center justify-center w-32 h-32 md:w-36 md:h-36 rounded-lg shadow cursor-pointer bg-gray-50 text-gray-700 hover:bg-teal-700 hover:text-white transition-all">
              <img
                src={category.icon}
                alt={category.name}
                className="w-12 h-12 mb-2"
              />
              <span className="font-medium text-sm md:text-base text-center">
                {category.name}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default FeatureCategories;
