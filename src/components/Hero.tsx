import React from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';

interface HeroProps {
  onSellerClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSellerClick }) => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-teal-600 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Welcome to JubaZon Shopping
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Connect Buyers & Sellers Worldwide
            </h1>
            <p className="text-xl mb-8 text-purple-100">
              Discover millions of products from verified sellers. Shop with confidence and enjoy secure transactions.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToProducts}
                className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all flex items-center gap-2 shadow-lg"
              >
                <ShoppingBag className="w-5 h-5" />
                Start Shopping
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={onSellerClick}
                className="bg-transparent border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-all"
              >
                Become a Seller
              </button>
            </div>
          </div>
          <div className="hidden md:block">
            <img
              src="https://d64gsuwffb70l.cloudfront.net/691328037fe996c5b5e75843_1762863261410_2acd768e.webp"
              alt="Shopping"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
};
