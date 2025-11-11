import React, { useState } from 'react';
import { CartProvider } from '@/contexts/CartContext';
import { Header } from './Header';
import { Hero } from './Hero';
import { CategoryGrid } from './CategoryGrid';
import { ProductGrid } from './ProductGrid';
import { Footer } from './Footer';
import { CartModal } from './CartModal';
import { SellerModal } from './SellerModal';
import { sampleProducts } from '@/data/products';

const AppLayout: React.FC = () => {
  const [cartOpen, setCartOpen] = useState(false);
  // Removed in favor of dedicated /signin route
  const [sellerOpen, setSellerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header
          onCartClick={() => setCartOpen(true)}
          onAuthClick={() => { window.location.hash = '#/signin'; }}
          onSearchChange={setSearchQuery}
        />
        <Hero onSellerClick={() => setSellerOpen(true)} />

        <CategoryGrid onCategoryClick={() => {}} />
        <ProductGrid products={sampleProducts} searchQuery={searchQuery} />
        
        {/* Features Section */}
        <div className="py-16 bg-gradient-to-br from-purple-50 to-teal-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose JubaZon?</h2>
              <p className="text-lg text-gray-600">Your trusted marketplace for secure online shopping</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
                <p className="text-gray-600">Shop with confidence using our encrypted payment system</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
                <p className="text-gray-600">Get your orders delivered quickly with tracked shipping</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                <p className="text-gray-600">Our customer service team is always here to help</p>
              </div>
            </div>
          </div>
        </div>

        <Footer />
        <CartModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        <SellerModal isOpen={sellerOpen} onClose={() => setSellerOpen(false)} />
      </div>
    </CartProvider>
  );
};

export default AppLayout;

