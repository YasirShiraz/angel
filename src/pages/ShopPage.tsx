import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { Filter, X, ChevronDown, Grid, List, Star, Package, Check, Sparkles } from 'lucide-react';
import { shopProductImages } from '../config/images';

export function ShopPage() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popular');
  
  const [filters, setFilters] = useState({
    priceRange: [0, 500000],
    categories: [] as string[],
    rating: 0,
    availability: 'all',
  });

  const babyProductImages = shopProductImages;

  const productNames = [
    'Premium Baby Stroller',
    'Baby Walker & Activity Center',
    'Luxury Baby Crib Set',
    'Colorful Toy Collection',
    'Baby Care Essentials Bundle',
    'Kids Playroom Furniture',
    'Designer Baby Clothing',
    'Baby Accessories Kit',
    'Nursery Room Decor Set',
    'Baby Feeding Bottle Set',
    'Soft Teddy Bear Toy',
    'Baby Shoes Collection',
  ];

  const productCategories = [
    'Baby Products',
    'Baby Products',
    'Nursery',
    'Kids Toys',
    'Baby Products',
    'Nursery',
    'Clothing',
    'Accessories',
    'Nursery',
    'Baby Products',
    'Kids Toys',
    'Clothing',
  ];

  const allProducts = Array.from({ length: 12 }, (_, i) => ({
    id: `${i + 1}`,
    name: productNames[i],
    price: 45000 + i * 15000,
    originalPrice: i % 3 === 0 ? 65000 + i * 15000 : undefined,
    image: babyProductImages[i],
    rating: 4 + (i % 2),
    reviewCount: 20 + i * 5,
    badge: i % 4 === 0 ? 'New' : i % 3 === 0 ? 'Sale' : undefined,
    inStock: i % 7 !== 0,
    category: productCategories[i],
  }));

  const categories = ['Baby Products', 'Kids Toys', 'Clothing', 'Accessories', 'Nursery', 'Gadgets'];

  const categoryCounts = categories.reduce((acc, cat) => {
    acc[cat] = allProducts.filter(p => p.category === cat).length;
    return acc;
  }, {} as Record<string, number>);

  let filteredProducts = allProducts.filter((product) => {
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
      return false;
    }
    if (product.price > filters.priceRange[1]) {
      return false;
    }
    if (filters.rating > 0 && product.rating < filters.rating) {
      return false;
    }
    if (filters.availability === 'inStock' && !product.inStock) {
      return false;
    }
    return true;
  });

  const products = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return parseInt(b.id) - parseInt(a.id);
      default:
        return 0;
    }
  });

  const resetFilters = () => {
    setFilters({
      priceRange: [0, 500000],
      categories: [],
      rating: 0,
      availability: 'all',
    });
  };

  const hasActiveFilters = filters.categories.length > 0 || 
    filters.rating > 0 || 
    filters.availability === 'inStock' || 
    filters.priceRange[1] < 500000;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-amber-50/20 relative overflow-hidden">
      {/* Luxury Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #D4AF37 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      {/* Floating Gold Orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-40 left-20 w-80 h-80 bg-amber-200/10 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Premium Header */}
      <div className="relative backdrop-blur-sm border-b" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', opacity: 0.95 }}>
        <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-10 lg:py-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-sm text-[#D4AF37]">Luxury Collection</span>
            </div>
            <h1 className="mb-3">
              Shop <span className="text-[#D4AF37]">Angel</span>
            </h1>
            <p className="text-xl text-gray-500">
              Discover our premium selection of baby & kids products
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-10 lg:py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
          {/* 🎨 LUXURY SIDEBAR FILTERS */}
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block w-full lg:w-80 flex-shrink-0"
          >
            <div className="sticky top-24 space-y-6 sm:space-y-8">
              {/* ✨ CATEGORIES SECTION */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border"
                style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-md)' }}
              >
                <div className="mb-6">
                  <h3 className="text-xl mb-2" style={{ color: 'var(--text-primary)' }}>Categories</h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/30 rounded-full"></div>
                </div>
                
                <div className="space-y-3">
                  {categories.map((category, idx) => (
                    <motion.label
                      key={category}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05 }}
                      className="group flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-gradient-to-r hover:from-[#D4AF37]/5 hover:to-transparent transition-all duration-300"
                    >
                      <div className="relative">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={filters.categories.includes(category)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFilters({ ...filters, categories: [...filters.categories, category] });
                            } else {
                              setFilters({
                                ...filters,
                                categories: filters.categories.filter((c) => c !== category),
                              });
                            }
                          }}
                        />
                        <div className="w-5 h-5 rounded-md border-2 border-gray-300 peer-checked:border-[#D4AF37] peer-checked:bg-gradient-to-br peer-checked:from-[#D4AF37] peer-checked:to-[#B8941F] transition-all duration-300 flex items-center justify-center shadow-sm">
                          <Check className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      
                      <span className="text-sm group-hover:text-[#D4AF37] transition-colors duration-300 flex-1" style={{ color: 'var(--text-secondary)' }}>
                        {category}
                      </span>
                      
                      <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 group-hover:bg-[#D4AF37]/10 group-hover:text-[#D4AF37] transition-all duration-300">
                        {categoryCounts[category] || 0}
                      </span>
                    </motion.label>
                  ))}
                </div>
              </motion.div>

              {/* 💰 PRICE RANGE SECTION */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="backdrop-blur-sm rounded-2xl p-8 border"
                style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-md)' }}
              >
                <div className="mb-6">
                  <h3 className="text-xl mb-2" style={{ color: 'var(--text-primary)' }}>Price Range</h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/30 rounded-full"></div>
                </div>
                
                <div className="space-y-6">
                  {/* Custom Styled Slider */}
                  <div className="relative pt-2">
                    <input
                      type="range"
                      min="0"
                      max="500000"
                      step="10000"
                      value={filters.priceRange[1]}
                      onChange={(e) =>
                        setFilters({ ...filters, priceRange: [0, parseInt(e.target.value)] })
                      }
                      className="luxury-slider w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer
                        [&::-webkit-slider-thumb]:appearance-none 
                        [&::-webkit-slider-thumb]:w-5 
                        [&::-webkit-slider-thumb]:h-5 
                        [&::-webkit-slider-thumb]:rounded-full 
                        [&::-webkit-slider-thumb]:bg-gradient-to-br 
                        [&::-webkit-slider-thumb]:from-[#D4AF37] 
                        [&::-webkit-slider-thumb]:to-[#B8941F] 
                        [&::-webkit-slider-thumb]:shadow-[0_4px_12px_rgba(212,175,55,0.4)]
                        [&::-webkit-slider-thumb]:cursor-pointer
                        [&::-webkit-slider-thumb]:transition-all
                        [&::-webkit-slider-thumb]:hover:scale-110
                        [&::-webkit-slider-thumb]:active:scale-95
                        [&::-moz-range-thumb]:w-5 
                        [&::-moz-range-thumb]:h-5 
                        [&::-moz-range-thumb]:rounded-full 
                        [&::-moz-range-thumb]:bg-gradient-to-br 
                        [&::-moz-range-thumb]:from-[#D4AF37] 
                        [&::-moz-range-thumb]:to-[#B8941F] 
                        [&::-moz-range-thumb]:border-0
                        [&::-moz-range-thumb]:shadow-[0_4px_12px_rgba(212,175,55,0.4)]
                        [&::-moz-range-thumb]:cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #D4AF37 0%, #D4AF37 ${(filters.priceRange[1] / 500000) * 100}%, #E5E7EB ${(filters.priceRange[1] / 500000) * 100}%, #E5E7EB 100%)`
                      }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200">
                      <p className="text-xs text-gray-500 mb-0.5">Min</p>
                      <p className="text-sm" style={{ color: 'var(--text-primary)' }}>IQD 0</p>
                    </div>
                    
                    <div className="h-px w-3 bg-gray-300"></div>
                    
                    <div className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 border border-[#D4AF37]/20">
                      <p className="text-xs text-[#D4AF37]/70 mb-0.5">Max</p>
                      <p className="text-sm text-[#D4AF37]">
                        IQD {filters.priceRange[1].toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* ⭐ RATING SECTION */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="backdrop-blur-sm rounded-2xl p-8 border"
                style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-md)' }}
              >
                <div className="mb-6">
                  <h3 className="text-xl mb-2" style={{ color: 'var(--text-primary)' }}>Rating</h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/30 rounded-full"></div>
                </div>
                
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <motion.label
                      key={rating}
                      whileHover={{ x: 4 }}
                      className="group flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-gradient-to-r hover:from-[#D4AF37]/5 hover:to-transparent transition-all duration-300"
                    >
                      <div className="relative">
                        <input
                          type="radio"
                          name="rating"
                          className="peer sr-only"
                          checked={filters.rating === rating}
                          onChange={() => setFilters({ ...filters, rating })}
                        />
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-[#D4AF37] transition-all duration-300 flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] scale-0 peer-checked:scale-100 transition-transform duration-300"></div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1.5 flex-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < rating
                                ? 'fill-[#D4AF37] text-[#D4AF37]'
                                : 'fill-gray-200 text-gray-200'
                            } transition-colors duration-300`}
                          />
                        ))}
                      </div>
                      
                      <span className="text-sm text-gray-600 group-hover:text-[#D4AF37] transition-colors duration-300">
                        {rating === 5 ? 'Perfect' : `${rating}+`}
                      </span>
                    </motion.label>
                  ))}
                </div>
              </motion.div>

              {/* 📦 AVAILABILITY SECTION */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="backdrop-blur-sm rounded-2xl p-8 border"
                style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-md)' }}
              >
                <div className="mb-6">
                  <h3 className="text-xl mb-2" style={{ color: 'var(--text-primary)' }}>Availability</h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/30 rounded-full"></div>
                </div>
                
                <div className="space-y-2">
                  <motion.label
                    whileHover={{ x: 4 }}
                    className="group flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-gradient-to-r hover:from-[#D4AF37]/5 hover:to-transparent transition-all duration-300"
                  >
                    <div className="relative">
                      <input
                        type="radio"
                        name="availability"
                        className="peer sr-only"
                        checked={filters.availability === 'all'}
                        onChange={() => setFilters({ ...filters, availability: 'all' })}
                      />
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-[#D4AF37] transition-all duration-300 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] scale-0 peer-checked:scale-100 transition-transform duration-300"></div>
                      </div>
                    </div>
                    
                    <Package className="w-4 h-4 text-gray-400 group-hover:text-[#D4AF37] transition-colors duration-300" />
                    
                    <span className="text-sm text-gray-700 group-hover:text-[#D4AF37] transition-colors duration-300 flex-1">
                      All Products
                    </span>
                  </motion.label>
                  
                  <motion.label
                    whileHover={{ x: 4 }}
                    className="group flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-gradient-to-r hover:from-[#D4AF37]/5 hover:to-transparent transition-all duration-300"
                  >
                    <div className="relative">
                      <input
                        type="radio"
                        name="availability"
                        className="peer sr-only"
                        checked={filters.availability === 'inStock'}
                        onChange={() => setFilters({ ...filters, availability: 'inStock' })}
                      />
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-[#D4AF37] transition-all duration-300 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] scale-0 peer-checked:scale-100 transition-transform duration-300"></div>
                      </div>
                    </div>
                    
                    <Check className="w-4 h-4 text-gray-400 group-hover:text-[#D4AF37] transition-colors duration-300" />
                    
                    <span className="text-sm text-gray-700 group-hover:text-[#D4AF37] transition-colors duration-300 flex-1">
                      In Stock Only
                    </span>
                  </motion.label>
                </div>
              </motion.div>

              {/* 🔄 RESET BUTTON */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={resetFilters}
                className="w-full py-4 px-6 bg-gradient-to-r from-white to-gray-50 border-2 border-[#D4AF37] text-[#D4AF37] rounded-2xl hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#B8941F] hover:text-white transition-all duration-300 shadow-[0_4px_20px_rgba(212,175,55,0.15)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.25)]"
              >
                <span className="flex items-center justify-center gap-2">
                  <X className="w-4 h-4" />
                  Reset All Filters
                </span>
              </motion.button>
            </div>
          </motion.aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0">
            {/* 🎯 TOOLBAR */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 mb-6 sm:mb-8"
            >
              <div className="flex items-center justify-between flex-wrap gap-3 sm:gap-4">
                <div className="flex items-center gap-4">
                  {/* Mobile Filter Button */}
                  <button
                    onClick={() => setFilterOpen(true)}
                    className="lg:hidden flex items-center gap-2 px-5 py-2.5 border-2 border-gray-200 rounded-xl hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all duration-300"
                  >
                    <Filter className="w-4 h-4" />
                    <span className="text-sm">Filters</span>
                  </button>

                  <div>
                    <p className="text-sm text-gray-500">Showing</p>
                    <p className="text-xl">
                      <span className="text-[#D4AF37]">{products.length}</span>
                      <span className="text-gray-600 ml-1">products</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* View Mode Toggle */}
                  <div className="hidden md:flex items-center gap-1 bg-gray-100 rounded-xl p-1.5">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setViewMode('grid')}
                      className={`p-2.5 rounded-lg transition-all duration-300 ${
                        viewMode === 'grid' 
                          ? 'bg-white shadow-sm text-[#D4AF37]' 
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Grid className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setViewMode('list')}
                      className={`p-2.5 rounded-lg transition-all duration-300 ${
                        viewMode === 'list' 
                          ? 'bg-white shadow-sm text-[#D4AF37]' 
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </motion.button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none pl-4 pr-10 py-2.5 border-2 border-gray-200 rounded-xl focus:border-[#D4AF37] focus:outline-none cursor-pointer bg-white hover:border-gray-300 transition-all duration-300 text-sm"
                    >
                      <option value="popular">Most Popular</option>
                      <option value="newest">Newest First</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ✨ ACTIVE FILTERS BADGES */}
            <AnimatePresence>
              {hasActiveFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginBottom: 32 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#D4AF37]/20 overflow-hidden"
                >
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center gap-2 text-sm text-gray-600 px-3 py-1.5 bg-white rounded-lg border border-gray-200">
                        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Active Filters:</span>
                      </div>
                      
                      {filters.categories.map((category) => (
                        <motion.span
                          key={category}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 text-[#D4AF37] rounded-full text-sm border border-[#D4AF37]/20 shadow-sm hover:shadow-md transition-all duration-300"
                        >
                          <span>{category}</span>
                          <button
                            onClick={() =>
                              setFilters({
                                ...filters,
                                categories: filters.categories.filter((c) => c !== category),
                              })
                            }
                            className="hover:scale-110 transition-transform duration-200"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.span>
                      ))}

                      {filters.rating > 0 && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 text-[#D4AF37] rounded-full text-sm border border-[#D4AF37]/20 shadow-sm hover:shadow-md transition-all duration-300"
                        >
                          <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                          <span>{filters.rating}+ Stars</span>
                          <button
                            onClick={() => setFilters({ ...filters, rating: 0 })}
                            className="hover:scale-110 transition-transform duration-200"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.span>
                      )}

                      {filters.availability === 'inStock' && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 text-[#D4AF37] rounded-full text-sm border border-[#D4AF37]/20 shadow-sm hover:shadow-md transition-all duration-300"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>In Stock Only</span>
                          <button
                            onClick={() => setFilters({ ...filters, availability: 'all' })}
                            className="hover:scale-110 transition-transform duration-200"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.span>
                      )}

                      {filters.priceRange[1] < 500000 && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 text-[#D4AF37] rounded-full text-sm border border-[#D4AF37]/20 shadow-sm hover:shadow-md transition-all duration-300"
                        >
                          <span>Max: IQD {filters.priceRange[1].toLocaleString()}</span>
                          <button
                            onClick={() => setFilters({ ...filters, priceRange: [0, 500000] })}
                            className="hover:scale-110 transition-transform duration-200"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.span>
                      )}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={resetFilters}
                      className="text-sm px-4 py-2 text-[#D4AF37] hover:text-white bg-white hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#B8941F] border border-[#D4AF37]/20 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      Clear All
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 🛍️ PRODUCTS GRID */}
            {products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="backdrop-blur-sm rounded-3xl p-16 border text-center relative overflow-hidden"
                style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-lg)' }}
              >
                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-20 h-20 bg-[#D4AF37]/5 rounded-full blur-2xl"></div>
                <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl"></div>
                
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 flex items-center justify-center border border-[#D4AF37]/20"
                  >
                    <Package className="w-12 h-12 text-[#D4AF37]" />
                  </motion.div>
                  
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl mb-3" style={{ color: 'var(--text-primary)' }}
                  >
                    No Products Found
                  </motion.h3>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg text-gray-500 mb-8 max-w-md mx-auto"
                  >
                    We couldn't find any products matching your current filters. Try adjusting your selections.
                  </motion.p>
                  
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetFilters}
                    className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white rounded-2xl hover:shadow-[0_12px_40px_rgba(212,175,55,0.35)] transition-all duration-300 shadow-[0_8px_30px_rgba(212,175,55,0.25)]"
                  >
                    <span className="flex items-center gap-2">
                      <X className="w-4 h-4" />
                      Clear All Filters
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                layout
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8'
                    : 'space-y-4 sm:space-y-6'
                }
              >
                <AnimatePresence mode="popLayout">
                  {products.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ 
                        delay: index * 0.05,
                        type: 'spring',
                        stiffness: 300,
                        damping: 30
                      }}
                      layout
                    >
                      <ProductCard {...product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {/* 📄 PAGINATION */}
            {products.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-16 flex justify-center"
              >
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 border-2 border-gray-200 rounded-xl hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all duration-300 text-sm"
                  >
                    Previous
                  </motion.button>
                  
                  {[1, 2, 3, 4, 5].map((page) => (
                    <motion.button
                      key={page}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-12 h-12 rounded-xl transition-all duration-300 text-sm ${
                        page === 1
                          ? 'bg-gradient-to-br from-[#D4AF37] to-[#B8941F] text-white shadow-[0_4px_20px_rgba(212,175,55,0.3)]'
                          : 'border-2 border-gray-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5'
                      }`}
                    >
                      {page}
                    </motion.button>
                  ))}
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 border-2 border-gray-200 rounded-xl hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all duration-300 text-sm"
                  >
                    Next
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* 📱 MOBILE FILTER DRAWER */}
      <AnimatePresence>
        {filterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-full max-w-md bg-gradient-to-br from-gray-50 via-white to-amber-50/10 z-50 overflow-y-auto lg:hidden shadow-2xl backdrop-blur-sm"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
                  <div>
                    <h3 className="text-2xl" style={{ color: 'var(--text-primary)' }}>Filters</h3>
                    <p className="text-sm text-gray-500 mt-1">Refine your search</p>
                  </div>
                  <button
                    onClick={() => setFilterOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Mobile Filters */}
                <div className="space-y-8 pb-24">
                  {/* Categories */}
                  <div>
                    <div className="mb-4">
                      <h4 className="text-lg mb-1" style={{ color: 'var(--text-primary)' }}>Categories</h4>
                      <div className="h-0.5 w-10 bg-[#D4AF37] rounded-full"></div>
                    </div>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <label
                          key={category}
                          className="flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                          <input
                            type="checkbox"
                            className="w-5 h-5 accent-[#D4AF37] rounded"
                            checked={filters.categories.includes(category)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ ...filters, categories: [...filters.categories, category] });
                              } else {
                                setFilters({
                                  ...filters,
                                  categories: filters.categories.filter((c) => c !== category),
                                });
                              }
                            }}
                          />
                          <span className="text-sm flex-1">{category}</span>
                          <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">
                            {categoryCounts[category] || 0}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <div className="mb-4">
                      <h4 className="text-lg mb-1" style={{ color: 'var(--text-primary)' }}>Price Range</h4>
                      <div className="h-0.5 w-10 bg-[#D4AF37] rounded-full"></div>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="500000"
                      step="10000"
                      value={filters.priceRange[1]}
                      onChange={(e) =>
                        setFilters({ ...filters, priceRange: [0, parseInt(e.target.value)] })
                      }
                      className="w-full accent-[#D4AF37] h-2"
                    />
                    <div className="flex justify-between text-sm mt-3">
                      <span className="text-gray-600">IQD 0</span>
                      <span className="text-[#D4AF37]">
                        IQD {filters.priceRange[1].toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sticky Apply Button */}
                <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-200 lg:hidden">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFilterOpen(false)}
                    className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white rounded-2xl shadow-[0_8px_30px_rgba(212,175,55,0.3)] hover:shadow-[0_12px_40px_rgba(212,175,55,0.4)] transition-all duration-300"
                  >
                    Apply Filters ({products.length} products)
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
