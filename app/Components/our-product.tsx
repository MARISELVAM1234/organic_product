import React from "react";

const ProductCard = ({
  image,
  title,
  rating,
  reviewCount,
  price,
  oldPrice,
  badge,
  badgeColor,
}: any) => {
  return (
    <div className="bg-white rounded-lg p-4 hover:shadow-lg transition-shadow duration-300 relative group">
      {badge && (
        <span
          className={`absolute top-2 left-2 ${badgeColor} text-xs font-semibold px-3 py-1 rounded z-10`}
        >
          {badge}
        </span>
      )}
      <div className="relative mb-4 flex items-center justify-center h-40">
        <img src={image} alt={title} className="h-full w-auto object-contain" />
      </div>
      <div className="space-y-2">
        <h3 className="text-gray-800 font-medium text-base hover:text-green-600 cursor-pointer transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <span className="text-yellow-400 text-sm">⭐</span>
            <span className="text-gray-700 text-sm ml-1">{rating}</span>
          </div>
          <span className="text-gray-400 text-sm">({reviewCount} Reviews)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-900 font-semibold text-lg">${price}</span>
          {oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              ${oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductSection = () => {
  const topSellingProducts = [
    {
      image:
        "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=200&h=200&fit=crop",
      title: "Fresh Berries",
      rating: 5,
      reviewCount: 14,
      price: "28.00",
    },
    {
      image:
        "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200&h=200&fit=crop",
      title: "Grass-Fed Beef",
      rating: 4.5,
      reviewCount: 123,
      price: "36.00",
      oldPrice: "48.00",
      badge: "-24%",
      badgeColor: "bg-yellow-400 text-gray-800",
    },
    {
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop",
      title: "Whole Grain Bread",
      rating: 4.5,
      reviewCount: 34,
      price: "22.00",
    },
  ];

  const trendingProducts = [
    {
      image:
        "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=200&h=200&fit=crop",
      title: "Organic Avocado",
      rating: 4.5,
      reviewCount: 34,
      price: "39.00",
    },
    {
      image:
        "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=200&h=200&fit=crop",
      title: "Fresh Strawberries",
      rating: 4.5,
      reviewCount: 34,
      price: "30.00",
      badge: "New",
      badgeColor: "bg-teal-800 text-white",
    },
    {
      image:
        "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200&h=200&fit=crop",
      title: "Free-Range Eggs",
      rating: 5,
      reviewCount: 4,
      price: "26.00",
    },
  ];

  const newProducts = [
    {
      image:
        "https://images.unsplash.com/photo-1571212059110-4f4fa0b4faf7?w=200&h=200&fit=crop",
      title: "Greek Yogurt",
      rating: 4.5,
      reviewCount: 143,
      price: "31.00",
    },
    {
      image:
        "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop",
      title: "Virgin Olive Oil",
      rating: 5,
      reviewCount: 82,
      price: "23.00",
    },
    {
      image:
        "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=200&h=200&fit=crop",
      title: "Artisanal Cheese",
      rating: 4.8,
      reviewCount: 12,
      price: "38.00",
    },
  ];

  return (
    <section className="bg-[#f2f7f5]">
      <div className="md:py-[50px] p-[20px] md:px-0  max_container">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Top Selling Section */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Top selling
              </h2>
              <div className="space-y-4">
                {topSellingProducts.map((product, index) => (
                  <ProductCard key={index} {...product} />
                ))}
              </div>
            </div>

            {/* Trending Products Section */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Trending products
              </h2>
              <div className="space-y-4">
                {trendingProducts.map((product, index) => (
                  <ProductCard key={index} {...product} />
                ))}
              </div>
            </div>

            {/* New Products Section */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                New products
              </h2>
              <div className="space-y-4">
                {newProducts.map((product, index) => (
                  <ProductCard key={index} {...product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
