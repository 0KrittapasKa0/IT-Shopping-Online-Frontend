import React from "react";
import { Search } from "lucide-react";

function SearchSection() {
  return (
    <div className="bg-gray-50 border-b border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-primary mb-2">
            Explore Products
          </h1>
          <p className="text-secondary text-sm mb-6">
            Find the perfect tech gear for work and entertainment.
          </p>
          <div className="flex items-center">
            <div className="relative flex-1 max-w-lg">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all text-sm"
                aria-label="Search"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchSection;
