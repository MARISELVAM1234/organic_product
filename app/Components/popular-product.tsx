import { useState } from "react";

const popularProductsData = [
  {
    name: "Bloom Delight",
    price: "$16.00",
    originalPrice: "$22.00",
    discount: "-22%",
    image: "/assets/popular-product.webp",
    rating: "4.5",
    reviews: "26 Reviews",
  },
  {
    name: "Vibrant Pepper",
    price: "$6.00",
    originalPrice: "$20.00",
    discount: "-20%",
    image: "/assets/popular-product.webp",
    rating: "4.9",
    reviews: "25 Reviews",
  },
  {
    name: "Crisp Refresher",
    price: "$21.00",
    originalPrice: "$20.00",
    discount: "-20%",
    image: "/assets/popular-product.webp",
    rating: "4.6",
    reviews: "22 Reviews",
  },
  {
    name: "Crisp Leaf Luxury",
    price: "$24.00",
    originalPrice: "$25.00",
    discount: "-25%",
    image: "/assets/popular-product.webp",
    rating: "5",
    reviews: "24 Reviews",
  },
  {
    name: "Fresh Pumpkin",
    price: "$31.00",
    image: "/assets/popular-product.webp",
    rating: "4.7",
    reviews: "87 Reviews",
    isNew: true,
  },
];

const PopularProducts = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProducts = popularProductsData.filter((product) => {
    if (activeTab === "All") return true;
    if (activeTab === "New Arrivals") return product.isNew;
    if (activeTab === "On Sale") return product.discount;
    return true;
  });

  return (
    <section className="md:py-[50px] p-[20px] md:px-0  max_container">
      <div className="flex flex-col md:flex-row items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-0">
          Popular Products
        </h2>
        <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all text-sm md:text-base">
          View All
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center mb-6 space-x-2 md:space-x-4">
        {["All", "New Arrivals", "On Sale"].map((tab) => (
          <button
            key={tab}
            className={`px-3 py-2 md:px-4 md:py-2 rounded-lg transition-all text-sm md:text-base ${
              activeTab === tab
                ? "bg-teal-600 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-white p-3 md:p-4 rounded-lg shadow-md"
          >
            {product.discount && (
              <span className="text-xs md:text-sm font-bold text-yellow-600 mb-2">
                {product.discount}
              </span>
            )}
            {product.isNew && (
              <span className="text-xs md:text-sm font-bold text-teal-600 mb-2">
                New
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-24 h-24 md:w-32 md:h-32 mb-4 object-contain"
            />
            <h3 className="text-sm md:text-lg font-medium text-center mb-2">
              {product.name}
            </h3>
            <div className="text-xs md:text-sm text-gray-600 mb-2">
              <span className="font-bold text-yellow-600">
                {product.rating}
              </span>
              <span> ({product.reviews})</span>
            </div>
            <div className="text-sm md:text-lg font-bold">
              <span className="text-teal-600">{product.price}</span>
              {product.originalPrice && (
                <span className="line-through text-gray-400 ml-2">
                  {product.originalPrice}
                </span>
              )}
            </div>
            <button className="mt-4 px-3 py-2 md:px-4 md:py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all text-sm md:text-base">
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularProducts;
