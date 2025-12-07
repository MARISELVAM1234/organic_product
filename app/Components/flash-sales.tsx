import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const flashSalesData = [
  {
    name: "Abundant Fruit Collection For Healthy Experience",
    price: "$16.00",
    originalPrice: "$16.00",
    discount: "-22%",
    image: "/assets/flash-sale-1.webp",
    rating: "4.5",
    reviews: "26 Reviews",
  },
  {
    name: "Buy Wholesome Vegetables for Your Kitchen",
    price: "$6.00",
    originalPrice: "$6.00",
    discount: "-20%",
    image: "/assets/flash-sale-1.webp",
    rating: "4.9",
    reviews: "25 Reviews",
  },
  {
    name: "Fresh Seasonal Vegetables to lead a healthy life",
    price: "$21.00",
    originalPrice: "$21.00",
    discount: "-20%",
    image: "/assets/flash-sale-1.webp",
    rating: "4.6",
    reviews: "22 Reviews",
  },
  {
    name: "Abundant Fruit Collection For Healthy Experience",
    price: "$16.00",
    originalPrice: "$16.00",
    discount: "-22%",
    image: "/assets/flash-sale-1.webp",
    rating: "4.5",
    reviews: "26 Reviews",
  },
  {
    name: "Buy Wholesome Vegetables for Your Kitchen",
    price: "$6.00",
    originalPrice: "$6.00",
    discount: "-20%",
    image: "/assets/flash-sale-1.webp",
    rating: "4.9",
    reviews: "25 Reviews",
  },
  {
    name: "Fresh Seasonal Vegetables to lead a healthy life",
    price: "$21.00",
    originalPrice: "$21.00",
    discount: "-20%",
    image: "/assets/flash-sale-1.webp",
    rating: "4.6",
    reviews: "22 Reviews",
  },
];

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (): TimeLeft => {
  const difference =
    new Date("2025-11-01T00:00:00").getTime() - new Date().getTime();
  let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return timeLeft;
};

const FlashSales = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#f2f7f5]">
      <div className="md:py-[50px] p-[20px] md:px-0 max_container">
        <div className="flex items-center flex-col md:flex-row gap-4 md:gap-0 justify-between mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <h2 className="text-2xl font-bold">Flash Sales</h2>
            <div className="flex items-center text-lg font-medium bg-yellow-100 px-4 py-2 rounded-md">
              <span>{timeLeft.days} Days</span>
              <span className="mx-2">:</span>
              <span>{timeLeft.hours} Hours</span>
              <span className="mx-2">:</span>
              <span>{timeLeft.minutes} Mins</span>
              <span className="mx-2">:</span>
              <span>{timeLeft.seconds} Secs</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="custom-prev-flash w-10 h-10 flex items-center justify-center rounded-md border border-green-500 text-green-600 hover:bg-green-50 transition">
              <ArrowLeft size={18} />
            </button>
            <button className="custom-next-flash w-10 h-10 flex items-center justify-center rounded-md bg-green-500 text-white hover:bg-green-600 transition">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          navigation={{
            nextEl: ".custom-next-flash",
            prevEl: ".custom-prev-flash",
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full"
        >
          {flashSalesData.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center bg-white p-4 rounded-2xl ">
                <span className="text-sm font-bold text-yellow-600 mb-2">
                  {item.discount}
                </span>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 mb-4 object-contain"
                />
                <h3 className="text-lg font-medium text-center mb-2">
                  {item.name}
                </h3>
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-bold text-yellow-600">
                    {item.rating}
                  </span>
                  <span> ({item.reviews})</span>
                </div>
                <div className="text-lg font-bold">
                  <span className="text-teal-600">{item.price}</span>
                  <span className="line-through text-gray-400 ml-2">
                    {item.originalPrice}
                  </span>
                </div>
                <button className="mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all">
                  Add To Cart
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default FlashSales;
