"use client";
import React from "react";
import {
  Facebook,
  Linkedin,
  Youtube,
  Twitter,
  Truck,
  Headphones,
  Shield,
  PackageCheck,
} from "lucide-react";

const Footer = () => {
  const features = [
    {
      icon: <Truck className="w-10 h-10 text-green-600" />,
      title: "Fast Delivery",
      description: "Minimum order $40",
    },
    {
      icon: <Headphones className="w-10 h-10 text-green-600" />,
      title: "24/7 Support",
      description: "Contact us 24 Hours",
    },
    {
      icon: <Shield className="w-10 h-10 text-green-600" />,
      title: "Pay Security",
      description: "100% Secure Payment",
    },
    {
      icon: <PackageCheck className="w-10 h-10 text-green-600" />,
      title: "Easy Returns",
      description: "Within 30 Days",
    },
  ];

  const footerLinks = {
    support: [
      { name: "Help", href: "#" },
      { name: "Hotline", href: "#" },
      { name: "Contact", href: "#" },
      { name: "Chat now", href: "#" },
    ],
    account: [
      { name: "Sign In", href: "#" },
      { name: "View Cart", href: "#" },
      { name: "My Wishlist", href: "#" },
      { name: "Shipping Details", href: "#" },
    ],
    quickLinks: [
      { name: "Customer Support", href: "#" },
      { name: "Delivery Details", href: "#" },
      { name: "Terms & Conditions", href: "#" },
      { name: "Privacy Policy", href: "#" },
    ],
    company: [
      { name: "Flash Sale", href: "#" },
      { name: "Blogs", href: "#" },
      { name: "All Brands", href: "#" },
      { name: "Coupons", href: "#" },
    ],
  };

  const paymentMethods = [
    {
      name: "Mastercard",
      src: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg",
    },
    {
      name: "Stripe",
      src: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg",
    },
    {
      name: "PayPal",
      src: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg",
    },
    {
      name: "Payoneer",
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Payoneer_logo.svg/512px-Payoneer_logo.svg.png",
    },
    {
      name: "Visa",
      src: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg",
    },
  ];

  return (
    <footer className="w-full bg-gray-50">
      {/* Features Section */}
      <div className="border-t border-b border-gray-200 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-lg hover:bg-white transition-colors"
              >
                <div className="flex-shrink-0">{feature.icon}</div>
                <div>
                  <h3 className="text-gray-900 font-semibold text-lg">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold">Torganic</span>
              </div>
              <p className="text-white/80 mb-6 leading-relaxed">
                We are ensuring a delightful shopping experience for every
                customer.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-teal-800 rounded-lg flex items-center justify-center hover:bg-teal-700 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-teal-800 rounded-lg flex items-center justify-center hover:bg-teal-700 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-teal-800 rounded-lg flex items-center justify-center hover:bg-teal-700 transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-teal-800 rounded-lg flex items-center justify-center hover:bg-teal-700 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Support Links */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Account Links */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Account</h3>
              <ul className="space-y-3">
                {footerLinks.account.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
9            <div>
              <h3 className="text-xl font-semibold mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-teal-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/70 text-sm text-center md:text-left">
                Copyright© 2025{" "}
                <span className="text-white font-semibold">thetork</span>. All
                rights reserved.
              </p>
              <div className="flex items-center gap-4 flex-wrap justify-center">
                {paymentMethods.map((method, index) => (
                  <div
                    key={index}
                    className="h-8 px-2 bg-white rounded flex items-center justify-center"
                  >
                    <img
                      src={method.src}
                      alt={method.name}
                      className="h-5 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-teal-800 text-white rounded-full shadow-lg hover:bg-teal-700 transition-colors flex items-center justify-center z-50"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
