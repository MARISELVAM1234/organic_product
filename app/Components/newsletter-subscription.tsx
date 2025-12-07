import React, { useState } from "react";

const NewsletterSubscription = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (email && email.includes("@")) {
      console.log("Subscribed with email:", email);
      alert("Thank you for subscribing!");
      setEmail("");
    } else {
      alert("Please enter a valid email address");
    }
  };

  return (
    <section className=" bg-gray-50">
      <div className="max_container  md:py-[50px] p-[20px] md:px-0">
        <div className="relative z-1 bg-gradient-to-r from-teal-700 to-teal-600 rounded-3xl overflow-hidden shadow-2xl">
          {/* Background Decorative Elements */}
          <div className="absolute top-10 left-10 opacity-10">
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              className="text-white"
            >
              <path
                d="M40 10 L50 30 L70 35 L55 50 L58 70 L40 60 L22 70 L25 50 L10 35 L30 30 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="absolute bottom-10 left-20 opacity-10">
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              className="text-white"
            >
              <circle cx="30" cy="30" r="25" fill="currentColor" />
            </svg>
          </div>

          <div className="relative grid grid-cols-1 l gap-8 items-center p-8 md:p-12 lg:p-16">
            <div className="space-y-6 z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Subscribe To The Newsletter
              </h2>
              <p className="text-white/90 text-base sm:text-lg leading-relaxed max-w-lg">
                Join our subscribers list to get the latest news, updates and
                special offers delivered directly to your inbox.
              </p>

              {/* Subscription Form */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="flex-1 px-6 py-4 rounded-xl text-gray-700 placeholder-gray-400 outline-none ring-2 ring-green-400 transition-all"
                />
                <button
                  onClick={handleSubmit}
                  className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSubscription;
