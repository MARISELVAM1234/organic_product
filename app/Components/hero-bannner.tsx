import Image from "next/image";

const HeroBanner = () => {
  return (
    <section className="relative  md:py-[50px] p-[20px] md:px-0">
      <div className="max_container">
        <div className="relative bg-[#0f6b66] rounded-[36px] text-white overflow-hidden pt-10 px-6  sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6">
            {/* left text */}
            <div className="lg:pr-6">
              <h1 className="hero-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-snug">
                Seamless Shopping
                <br />
                <span className="text-green-200">For Every Day</span>
              </h1>

              <p className="mt-4 text-teal-100 max-w-lg text-lg">
                Elevate your shopping experience with competitive prices and
                convenient services. Fresh organic produce delivered to your
                door.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 items-center">
                <a
                  href="/shop"
                  className="inline-flex items-center cta-button text-white px-5 py-3 rounded-lg font-medium shadow transition"
                >
                  Shop Now
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>

                <a
                  href="/flash-sale"
                  className="text-sm text-teal-100 hover:text-white"
                >
                  Flash Sale
                </a>
              </div>
            </div>

            {/* right image */}
            <div className="relative flex justify-center lg:justify-end -mr-6 lg:-mr-12">
              <div className="relative w-[300px] sm:w-[380px] md:w-[430px] lg:w-[420px] lg:-translate-x-12">
                <Image
                  src="/assets/human-with-product.webp"
                  alt="delivery person"
                  width={920}
                  height={426}
                  className="object-cover rounded-xl drop-shadow-2xl"
                  priority
                />

                {/* decorative icons from public folder */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
