"use client";
import HeroBanner from "./Components/hero-bannner";
import FeatureCategories from "./Components/feature-categories";
import FlashSales from "./Components/flash-sales";
import SuperSaleVeg from "./Components/super-sale-veg";
import PopularProducts from "./Components/popular-product";
import ProductSection from "./Components/our-product";
import FeaturedProducts from "./Components/feature-product";
import NewsletterSubscription from "./Components/newsletter-subscription";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <main className="container mx-auto">
        <HeroBanner />
        <FeatureCategories />
        <FlashSales />
        <SuperSaleVeg />
        <PopularProducts />
        <ProductSection />
        <FeaturedProducts />
        <NewsletterSubscription />
      </main>
    </div>
  );
}
