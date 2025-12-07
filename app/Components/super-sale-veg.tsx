const SuperSaleVeg = () => {
  return (
    <section className="bg-[#f2f7f5] py-8 md:py-[50px]">
      <div className="max_container flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1">
          <img
            src="/assets/super-sale-vegetables.webp"
            alt="Super Sale Vegetables"
            className="w-full h-auto rounded-lg object-cover"
          />
        </div>
        <div className="flex-1 bg-teal-700 text-white p-6 rounded-lg">
          <div className="mb-4">
            <span className="bg-yellow-400 text-teal-700 px-3 py-1 rounded-full text-sm font-bold">
              Up to 20% Discount
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-4">Super Sale Vegetables</h2>
          <p className="text-lg mb-6">
            Discover a world of fresh produce, pantry staples, and more at your
            fingertips.
          </p>
          <button className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all">
            Shop Now →
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuperSaleVeg;
