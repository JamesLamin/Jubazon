import React from 'react';
import { Laptop, Shirt, Home, Sparkles, Dumbbell, Gamepad2, Book, Car } from 'lucide-react';

const categories = [
  { name: 'Electronics', icon: Laptop, color: 'from-blue-500 to-blue-600' },
  { name: 'Fashion', icon: Shirt, color: 'from-pink-500 to-pink-600' },
  { name: 'Home & Garden', icon: Home, color: 'from-green-500 to-green-600' },
  { name: 'Beauty', icon: Sparkles, color: 'from-purple-500 to-purple-600' },
  { name: 'Sports', icon: Dumbbell, color: 'from-orange-500 to-orange-600' },
  { name: 'Toys', icon: Gamepad2, color: 'from-red-500 to-red-600' },
  { name: 'Books', icon: Book, color: 'from-yellow-500 to-yellow-600' },
  { name: 'Automotive', icon: Car, color: 'from-gray-600 to-gray-700' },
];

interface CategoryGridProps {
  onCategoryClick: (category: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onCategoryClick }) => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-lg text-gray-600">Explore our wide range of products</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.name}
                onClick={() => onCategoryClick(category.name)}
                className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-center">{category.name}</h3>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
