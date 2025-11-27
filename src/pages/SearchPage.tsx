import { motion } from 'motion/react';
import { useState } from 'react';
import { Search, X, TrendingUp } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

export function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const trendingSearches = [
    'Baby Stroller',
    'Wooden Toys',
    'Baby Clothing',
    'Car Seat',
    'Baby Monitor',
    'Feeding Bottle',
  ];

  const searchResults = [
    {
      id: '1',
      name: 'Premium Baby Stroller - Luxury Edition',
      price: 245000,
      originalPrice: 320000,
      image: 'https://images.unsplash.com/photo-1609900179719-3cce93036645?w=500',
      rating: 5,
      reviewCount: 124,
      badge: 'Bestseller',
      inStock: true,
    },
    {
      id: '2',
      name: 'Wooden Educational Toy Set',
      price: 89500,
      originalPrice: 125000,
      image: 'https://images.unsplash.com/photo-1758687126192-98f54f4b747f?w=500',
      rating: 5,
      reviewCount: 89,
      badge: 'New',
      inStock: true,
    },
    {
      id: '3',
      name: 'Designer Baby Clothing Collection',
      price: 67900,
      image: 'https://images.unsplash.com/photo-1739047596014-d921ce553f1c?w=500',
      rating: 5,
      reviewCount: 156,
      inStock: true,
    },
    {
      id: '4',
      name: 'Premium Baby Accessories Bundle',
      price: 124500,
      image: 'https://images.unsplash.com/photo-1685358332341-f1e6d357dfa7?w=500',
      rating: 4,
      reviewCount: 67,
      inStock: true,
    },
  ];

  const hasResults = searchQuery.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="mb-6">
              Search <span className="text-[#D4AF37]">Angel</span>
            </h1>

            {/* Search Bar */}
            <div className="relative max-w-3xl">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, brands, categories..."
                className="w-full pl-16 pr-16 py-5 border-2 border-gray-300 rounded-2xl focus:border-[#D4AF37] focus:outline-none transition-colors text-lg"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {!hasResults ? (
          /* Trending Searches */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
              <h3>Trending Searches</h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {trendingSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => setSearchQuery(search)}
                  className="px-6 py-3 bg-white rounded-full angel-card-shadow hover:angel-luxury-shadow transition-all hover:scale-105"
                >
                  {search}
                </button>
              ))}
            </div>

            {/* Popular Categories */}
            <div className="mt-12">
              <h3 className="mb-6">Popular Categories</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: 'Baby Products', count: 156 },
                  { name: 'Kids Toys', count: 234 },
                  { name: 'Clothing', count: 189 },
                  { name: 'Accessories', count: 98 },
                ].map((cat) => (
                  <motion.a
                    key={cat.name}
                    href={`#/category/${cat.name.toLowerCase().replace(' ', '-')}`}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl p-6 angel-card-shadow hover:angel-luxury-shadow transition-all text-center"
                  >
                    <h5 className="mb-2">{cat.name}</h5>
                    <p className="text-sm text-gray-600">{cat.count} Products</p>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* Search Results */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="mb-8">
              <h3 className="mb-2">
                Search Results for "<span className="text-[#D4AF37]">{searchQuery}</span>"
              </h3>
              <p className="text-gray-600">{searchResults.length} products found</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {searchResults.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard {...product} />
                </motion.div>
              ))}
            </div>

            {/* No Results State */}
            {searchResults.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
              >
                <div className="w-32 h-32 mx-auto mb-6 bg-gray-200 rounded-full flex items-center justify-center">
                  <Search className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="mb-4">No Results Found</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  We couldn't find any products matching "{searchQuery}". Try different keywords or
                  browse our categories.
                </p>
                <a
                  href="#/shop"
                  className="inline-block px-8 py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
                >
                  Browse All Products
                </a>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
