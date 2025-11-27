import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { CategoryCard } from '../components/CategoryCard';
import { FloatingShapes } from '../components/FloatingShapes';
import { InstagramSection } from '../components/InstagramSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { StatsCounter } from '../components/StatsCounter';
import { 
  ChevronRight, 
  Star, 
  Truck, 
  Shield, 
  Headphones, 
  Clock,
  Sparkles,
  TrendingUp,
  Heart,
  ShoppingBag,
  Zap
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function HomePage() {
  const featuredProducts = [
    {
      id: '1',
      name: 'Premium Baby Stroller - Luxury Edition',
      price: 245000,
      originalPrice: 320000,
      image: 'https://images.unsplash.com/photo-1648691176294-5f92f05654af?w=500',
      rating: 5,
      reviewCount: 124,
      badge: 'Bestseller',
      inStock: true,
    },
    {
      id: '2',
      name: 'Baby Walker & Activity Toy',
      price: 89500,
      originalPrice: 125000,
      image: 'https://images.unsplash.com/photo-1586720716768-94bc6494c2a9?w=500',
      rating: 5,
      reviewCount: 89,
      badge: 'New',
      inStock: true,
    },
    {
      id: '3',
      name: 'Baby Crib & Nursery Set',
      price: 167900,
      image: 'https://images.unsplash.com/photo-1560306580-9e204fe45f3e?w=500',
      rating: 5,
      reviewCount: 156,
      inStock: true,
    },
    {
      id: '4',
      name: 'Colorful Baby Toys Collection',
      price: 54500,
      originalPrice: 80000,
      image: 'https://images.unsplash.com/photo-1659629150656-b6f87bd86954?w=500',
      rating: 4,
      reviewCount: 67,
      badge: 'Sale',
      inStock: true,
    },
    {
      id: '5',
      name: 'Baby Care Products Bundle',
      price: 76000,
      originalPrice: 110000,
      image: 'https://images.unsplash.com/photo-1685358332341-f1e6d357dfa7?w=500',
      rating: 5,
      reviewCount: 92,
      badge: 'Hot',
      inStock: true,
    },
    {
      id: '6',
      name: 'Kids Playroom Toy Set',
      price: 134500,
      image: 'https://images.unsplash.com/photo-1633104319071-4fa6fa12a613?w=500',
      rating: 5,
      reviewCount: 78,
      inStock: true,
    },
    {
      id: '7',
      name: 'Premium Baby Clothing Set',
      price: 98000,
      originalPrice: 145000,
      image: 'https://images.unsplash.com/photo-1638366834146-4222376925c6?w=500',
      rating: 4,
      reviewCount: 45,
      badge: 'New',
      inStock: true,
    },
    {
      id: '8',
      name: 'Baby Accessories Essentials',
      price: 112000,
      image: 'https://images.unsplash.com/photo-1586954151244-599b59bc6e97?w=500',
      rating: 5,
      reviewCount: 134,
      inStock: true,
    },
  ];

  const categories = [
    {
      name: 'Baby Strollers',
      image: 'https://images.unsplash.com/photo-1648691176294-5f92f05654af?w=600',
      productCount: 156,
      href: '#/category/baby',
    },
    {
      name: 'Kids Toys',
      image: 'https://images.unsplash.com/photo-1633104319071-4fa6fa12a613?w=600',
      productCount: 234,
      href: '#/category/toys',
    },
    {
      name: 'Baby Clothing',
      image: 'https://images.unsplash.com/photo-1638366834146-4222376925c6?w=600',
      productCount: 189,
      href: '#/category/clothing',
    },
    {
      name: 'Nursery & Cribs',
      image: 'https://images.unsplash.com/photo-1560306580-9e204fe45f3e?w=600',
      productCount: 98,
      href: '#/category/nursery',
    },
  ];

  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'On orders over IQD 100,000',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: '100% secure transactions',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Dedicated customer service',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: '2-3 business days',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* 🎯 NEW SHOP PAGE ANNOUNCEMENT BANNER */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
        className="bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] text-white py-4 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="relative container mx-auto px-4 flex items-center justify-center gap-4">
          <Sparkles className="w-5 h-5 animate-pulse" />
          <p className="text-lg">
            <span className="font-medium">✨ NEW ULTRA-PREMIUM SHOP PAGE REDESIGNED! </span>
            <a href="#/shop" className="underline underline-offset-4 ml-2 hover:text-black transition-colors">
              Click here to explore →
            </a>
          </p>
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>
      </motion.div>

      {/* Hero Section - Premium & Animated - WIDER & TALLER */}
      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-amber-50">
        <FloatingShapes />
        
        <div className="relative container-premium py-32 md:py-40">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-full mb-8 border-2 border-[#D4AF37]/20"
              >
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-[#D4AF37] text-lg">New Collection 2025</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-8 leading-tight"
              >
                Premium Baby Products for Your Little{' '}
                <span className="angel-gold-text-gradient">Angel</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-2xl text-gray-600 mb-10 leading-relaxed"
              >
                Discover Iraq's finest collection of luxury baby products, toys, and accessories. 
                Quality you can trust, luxury you deserve.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-6"
              >
                <motion.a
                  href="#/shop"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-10 py-5 angel-gold-gradient text-white text-lg rounded-2xl hover:opacity-90 transition-all shadow-lg hover:shadow-2xl flex items-center gap-3 group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative flex items-center gap-3">
                    <ShoppingBag className="w-6 h-6" />
                    <span className="font-semibold">🎯 View New Premium Shop</span>
                    <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.a>
                <a
                  href="#/categories"
                  className="px-10 py-5 border-2 border-gray-300 text-lg rounded-2xl hover:border-[#D4AF37] transition-all flex items-center gap-2"
                >
                  Browse Categories
                </a>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex items-center gap-12 mt-16"
              >
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 fill-[#D4AF37] text-[#D4AF37]" />
                  <div>
                    <p className="text-3xl">4.9/5</p>
                    <p className="text-gray-600">Rating</p>
                  </div>
                </div>
                <div className="w-px h-16 bg-gray-300" />
                <div className="flex items-center gap-3">
                  <Heart className="w-6 h-6 text-red-500" />
                  <div>
                    <p className="text-3xl">5,000+</p>
                    <p className="text-gray-600">Happy Parents</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative rounded-3xl overflow-hidden angel-luxury-shadow"
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1666599671987-35053a978771?w=800"
                    alt="Happy parent with baby"
                    className="w-full h-[700px] object-cover"
                  />
                </motion.div>

                {/* Floating Badge - Sale */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, type: 'spring' }}
                  className="absolute -left-8 top-24 bg-red-500 text-white px-8 py-6 rounded-3xl shadow-2xl"
                >
                  <p className="text-sm mb-1">Special Offer</p>
                  <p className="text-3xl">Up to 40% OFF</p>
                </motion.div>

                {/* Floating Badge - Quality */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, type: 'spring' }}
                  className="absolute -right-8 bottom-24 angel-glass p-8 rounded-3xl shadow-2xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 angel-gold-gradient rounded-2xl flex items-center justify-center">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-lg">Certified</p>
                      <p className="text-gray-600">Premium Quality</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section - MORE SPACIOUS */}
      <section className="section-padding border-y bg-gray-50">
        <div className="container-premium">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-5 p-8 bg-white rounded-3xl angel-card-shadow hover:angel-luxury-shadow transition-all"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shrink-0`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="mb-2">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter Section - ANIMATED */}
      <StatsCounter />

      {/* Categories Section - WIDER */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-amber-50 rounded-full mb-6">
              <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-[#D4AF37] text-lg">Shop by Category</span>
            </div>
            <h2 className="mb-6">
              Explore Our <span className="angel-gold-text-gradient">Premium Collections</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse through our carefully curated categories of premium baby products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <CategoryCard key={index} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Banner - FULL WIDTH */}
      <section className="py-24 bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-white rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative container-premium text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/20 backdrop-blur-md rounded-full mb-8">
              <Zap className="w-6 h-6" />
              <span className="text-lg">Limited Time Offer</span>
            </div>
            <h2 className="text-6xl md:text-7xl mb-6 text-white">
              Flash Sale - Up to 50% OFF
            </h2>
            <p className="text-2xl mb-10 text-white/90 max-w-2xl mx-auto">
              Don't miss out on our biggest sale of the season!
            </p>
            <a
              href="#/shop"
              className="inline-flex items-center gap-3 px-12 py-6 bg-white text-purple-600 text-xl rounded-2xl hover:bg-gray-100 transition-all shadow-2xl"
            >
              Shop Flash Sale
              <ChevronRight className="w-6 h-6" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Featured Products - Bestsellers - WIDER GRID */}
      <section className="section-padding bg-gray-50">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-white rounded-full mb-6 angel-card-shadow">
              <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
              <span className="text-[#D4AF37] text-lg">Bestsellers</span>
            </div>
            <h2 className="mb-6">
              Most <span className="angel-gold-text-gradient">Loved Products</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Handpicked premium products that parents across Iraq trust and love
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {featuredProducts.slice(0, 8).map((product, index) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="text-center">
            <a
              href="#/shop"
              className="inline-flex items-center gap-3 px-10 py-5 border-2 border-[#D4AF37] text-[#D4AF37] text-lg rounded-2xl hover:bg-[#D4AF37] hover:text-white transition-all"
            >
              View All Products
              <ChevronRight className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Lifestyle Banner - TALLER */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1612544408897-36d451f03d71?w=1400"
            alt="Baby product store lifestyle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
        </div>

        <div className="relative container-premium text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="text-6xl md:text-7xl mb-8 text-white leading-tight">
              Creating Beautiful Moments for Your{' '}
              <span className="angel-gold-text-gradient">Angel</span>
            </h2>
            <p className="text-2xl mb-10 text-white/90 leading-relaxed">
              Every product is carefully selected to bring joy, comfort, and safety to your little ones.
            </p>
            <a
              href="#/about"
              className="inline-flex items-center gap-3 px-10 py-5 angel-gold-gradient text-white text-lg rounded-2xl hover:opacity-90 transition-all shadow-2xl"
            >
              Our Story
              <ChevronRight className="w-6 h-6" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Instagram */}
      <InstagramSection />
    </div>
  );
}