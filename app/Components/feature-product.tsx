import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { ArrowLeft, ArrowRight } from "lucide-react"; // icons

const FeaturedProducts = () => {
  const products = [
    {
      image:
        "https://images.unsplash.com/photo-1568584711271-61fe97440ff5?w=300&h=300&fit=crop",
      title: "Bloom Delight",
      rating: 4.5,
      reviewCount: 26,
      price: "16.00",
      oldPrice: "22.00",
      badge: "-22%",
      badgeColor: "bg-yellow-400",
    },
    {
      image:
        "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&h=300&fit=crop",
      title: "Vibrant Pepper",
      rating: 4.9,
      reviewCount: 25,
      price: "6.00",
      oldPrice: "20.00",
      badge: "-20%",
      badgeColor: "bg-yellow-400",
    },
    {
      image:
        "https://images.unsplash.com/photo-1589927986089-35812378d6a5?w=300&h=300&fit=crop",
      title: "Crisp Refresher",
      rating: 4.6,
      reviewCount: 22,
      price: "21.00",
      oldPrice: "20.00",
      badge: "-20%",
      badgeColor: "bg-yellow-400",
    },
    {
      image:
        "https://images.unsplash.com/photo-1594282032552-e89c6e013776?w=300&h=300&fit=crop",
      title: "Crisp Leaf Luxury",
      rating: 5,
      reviewCount: 24,
      price: "24.00",
      oldPrice: "25.00",
      badge: "-25%",
      badgeColor: "bg-yellow-400",
    },
    {
      image:
        "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=300&h=300&fit=crop",
      title: "Fresh Pumpkin",
      rating: 4.7,
      reviewCount: 87,
      price: "31.00",
      badge: "New",
      badgeColor: "bg-teal-800 text-white",
    },
    {
      image:
        "https://images.unsplash.com/photo-1552324876-0b4f9f229456?w=300&h=300&fit=crop",
      title: "Organic Tomatoes",
      rating: 4.8,
      reviewCount: 45,
      price: "18.00",
      oldPrice: "22.00",
      badge: "-18%",
      badgeColor: "bg-yellow-400",
    },
    {
      image:
        "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=300&h=300&fit=crop",
      title: "Fresh Broccoli",
      rating: 4.3,
      reviewCount: 33,
      price: "14.00",
      oldPrice: "18.00",
      badge: "-22%",
      badgeColor: "bg-yellow-400",
    },
  ];

  return (
    <section className=" bg-gray-50 ">
      <div className="max_container  md:py-[50px] p-[20px] md:px-0">
        <div className="max-w-7xl mx-auto">
          {/* Header with Navigation */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Featured Products
            </h2>

            {/* Custom navigation buttons */}
            <div className="flex gap-2">
              <button className="featured-prev w-10 h-10 flex items-center justify-center rounded-md border border-green-500 text-green-600 hover:bg-green-50 transition">
                <ArrowLeft size={18} />
              </button>
              <button className="featured-next w-10 h-10 flex items-center justify-center rounded-md bg-green-500 text-white hover:bg-green-600 transition">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Swiper Slider */}
          <Swiper
            modules={[Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            navigation={{
              nextEl: ".featured-next",
              prevEl: ".featured-prev",
            }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
              1536: { slidesPerView: 5, spaceBetween: 24 },
            }}
            className="w-full"
          >
            {products.map((product, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group h-full">
                  {/* Product Image Section */}
                  <div className="relative bg-gradient-to-br from-green-50 to-green-100 p-8 h-64">
                    {product.badge && (
                      <span
                        className={`absolute top-4 left-4 ${product.badgeColor} text-xs font-semibold px-3 py-1.5 rounded-lg z-10`}
                      >
                        {product.badge}
                      </span>
                    )}
                    <div className="relative h-full flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-auto object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-semibold text-gray-900 hover:text-green-600 cursor-pointer transition-colors min-h-[28px]">
                      {product.title}
                    </h3>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        <span className="text-yellow-400 text-base">⭐</span>
                        <span className="text-gray-700 text-sm ml-1 font-medium">
                          {product.rating}
                        </span>
                      </div>
                      <span className="text-gray-400 text-sm">
                        ({product.reviewCount} Reviews)
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-gray-900 font-bold text-xl">
                        ${product.price}
                      </span>
                      {product.oldPrice && (
                        <span className="text-gray-400 line-through text-sm">
                          /${product.oldPrice}
                        </span>
                      )}
                    </div>
                    <button className="mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all">
                      Add To Cart
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
