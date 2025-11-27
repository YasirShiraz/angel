import { motion } from 'motion/react';
import { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { featuredProductImages, productImages } from '../config/images';

export function CategoryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const babyProductImages = [
    productImages.stroller1, // stroller
    productImages.walker1, // walker
    productImages.crib1, // crib
    productImages.toys1, // toys
    productImages.care1, // care products
    productImages.toys2, // playroom
    productImages.clothing1, // clothing
    productImages.accessories1, // accessories
  ];

  const productNames = [
    'Premium Baby Stroller',
    'Baby Walker & Activity Center',
    'Luxury Baby Crib Set',
    'Colorful Toy Collection',
    'Baby Care Essentials Bundle',
    'Kids Playroom Furniture',
    'Designer Baby Clothing',
    'Baby Accessories Kit',
  ];

  const productCategories = [
    'Strollers',
    'Strollers',
    'Feeding',
    'Clothing',
    'Bath & Care',
    'Feeding',
    'Clothing',
    'Car Seats',
  ];

  const allProducts = Array.from({ length: 8 }, (_, i) => ({
    id: `${i + 1}`,
    name: productNames[i],
    price: 45000 + i * 15000,
    originalPrice: i % 3 === 0 ? 65000 + i * 15000 : undefined,
    image: babyProductImages[i],
    rating: 4 + (i % 2),
    reviewCount: 20 + i * 5,
    badge: i % 4 === 0 ? 'New' : i % 3 === 0 ? 'Sale' : undefined,
    inStock: true,
    category: productCategories[i],
  }));

  const products = selectedCategory === 'All Products' 
    ? allProducts 
    : allProducts.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Category Hero */}
      <section className="relative min-h-[300px] sm:min-h-[350px] md:min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={productImages.hero2}
            alt="Baby Products Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 h-full flex items-center py-10 sm:py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl text-white"
          >
            <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-[#D4AF37] rounded-full text-xs sm:text-sm mb-3 sm:mb-4">
              {allProducts.length} Products
            </div>
            <h1 className="mb-3 sm:mb-4 text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl">Baby Products</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-200">
              Premium quality baby essentials for your little angel. From strollers to clothing,
              we have everything you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Subcategories */}
      <section className="border-b bg-white sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
          <div className="flex gap-2 sm:gap-3 md:gap-4 overflow-x-auto">
            {['All Products', 'Strollers', 'Car Seats', 'Feeding', 'Clothing', 'Bath & Care'].map(
              (sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedCategory(sub)}
                  className={`px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full whitespace-nowrap transition-colors text-sm sm:text-base ${
                    selectedCategory === sub
                      ? 'angel-gold-gradient text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {sub}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-8 sm:py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          {/* Results Counter */}
          <motion.div 
            key={selectedCategory}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center justify-between"
          >
            <div>
              <h2 className="text-2xl text-gray-900">
                {selectedCategory}
              </h2>
              <p className="text-gray-600 mt-1">
                {products.length} {products.length === 1 ? 'product' : 'products'} found
              </p>
            </div>
          </motion.div>

          {products.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <h3 className="text-2xl mb-2 text-gray-800">No Products Found</h3>
              <p className="text-gray-600 mb-6">
                We couldn't find any products in the "{selectedCategory}" category.
              </p>
              <button 
                onClick={() => setSelectedCategory('All Products')}
                className="px-6 py-3 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
              >
                View All Products
              </button>
            </motion.div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                {products.map((product, index) => (
                  <motion.div
                    key={`${selectedCategory}-${product.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard {...product} />
                  </motion.div>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-12">
                <button className="px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] rounded-xl hover:bg-[#D4AF37] hover:text-white transition-colors">
                  Load More Products
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Category Info */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="mb-6">
              About Our <span className="text-[#D4AF37]">Baby Products</span>
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              At Angel, we understand that your baby deserves nothing but the best. Our carefully
              curated collection of baby products combines safety, quality, and style to meet the
              needs of modern Iraqi families.
            </p>
            <p className="text-gray-700 leading-relaxed">
              From premium strollers to essential care items, every product is selected with your
              baby's comfort and safety in mind. Shop with confidence knowing that all our products
              meet international safety standards.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
