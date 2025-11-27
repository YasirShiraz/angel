import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import {
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Star,
  Plus,
  Minus,
  ShoppingCart,
  Check,
  X,
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../hooks/useCart';
import { toast } from 'sonner';
import { triggerFlyToCart } from '../components/FlyingProductAnimation';

export function ProductDetailsPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const mainImageRef = useRef<HTMLDivElement>(null);
  
  const { addToCart } = useCart();

  const productData = {
    id: 'prod-001',
    name: 'Angel Premium Baby Crib - Safe And Comfortable Haven For Your Baby',
    price: 245000,
    originalPrice: 320000,
    image: 'https://images.unsplash.com/photo-1560306580-9e204fe45f3e?w=800',
  };

  const images = [
    'https://images.unsplash.com/photo-1560306580-9e204fe45f3e?w=800',
    'https://images.unsplash.com/photo-1631541910119-2a6e3049d1b4?w=800',
    'https://images.unsplash.com/photo-1605125207352-e8512d068ed7?w=800',
    'https://images.unsplash.com/photo-1685358332341-f1e6d357dfa7?w=800',
  ];

  const relatedProducts = [
    {
      id: '1',
      name: 'Premium Baby Stroller',
      price: 245000,
      originalPrice: 320000,
      image: 'https://images.unsplash.com/photo-1648691176294-5f92f05654af?w=500',
      rating: 5,
      reviewCount: 124,
      inStock: true,
    },
    {
      id: '2',
      name: 'Baby Walker & Activity Toy',
      price: 89500,
      image: 'https://images.unsplash.com/photo-1586720716768-94bc6494c2a9?w=500',
      rating: 5,
      reviewCount: 89,
      inStock: true,
    },
    {
      id: '3',
      name: 'Baby Clothing',
      price: 67900,
      image: 'https://images.unsplash.com/photo-1739047596014-d921ce553f1c?w=500',
      rating: 4,
      reviewCount: 156,
      inStock: true,
    },
    {
      id: '4',
      name: 'Baby Accessories',
      price: 124500,
      image: 'https://images.unsplash.com/photo-1685358332341-f1e6d357dfa7?w=500',
      rating: 5,
      reviewCount: 67,
      inStock: true,
    },
  ];

  const productParameters = [
    'Brand: Angel Premium',
    'Weight Capacity: 22 kg',
    'Age Range: 0-36 months',
    'Safety: EN 1888 Certified',
    'Suspension: Advanced Multi-Point',
    'Wheels: 360° Swivel with Lock',
    'Folding: One-Hand Mechanism',
    'Storage: Large Capacity Basket',
    'Warranty: 1 Year Full Coverage',
  ];

  const productFeatures = [
    'Multi-adjustable seating position for baby\'s comfort',
    'UV 50+ adjustable canopy for sun protection',
    'Ergonomic handlebar with adjustable height',
    'Integrated with a premium soft cushion pad for better support',
    'Durable design with premium aluminum alloy frame',
    'Removable and machine-washable fabric',
    'Five-point safety harness for maximum security',
    'Extra-large storage basket for shopping and diaper bags',
  ];

  const specifications = [
    { label: 'Manufacturer', value: 'Angel Baby Products Ltd.' },
    { label: 'Model Number', value: 'AP-STRL-2025' },
    { label: 'Weight', value: '8.5 kg' },
    { label: 'Dimensions (Open)', value: '85 x 60 x 105 cm' },
    { label: 'Dimensions (Folded)', value: '85 x 60 x 35 cm' },
    { label: 'Maximum Load', value: '22 kg (48 lbs)' },
    { label: 'Frame Material', value: 'Premium Aluminum Alloy' },
    { label: 'Fabric', value: 'Oxford Cloth, Breathable Mesh' },
    { label: 'Wheels', value: 'EVA Foam, Shock Absorbing' },
    { label: 'Color Options', value: 'Charcoal Black, Pearl White, Rose Gold' },
    { label: 'Safety Standard', value: 'EN 1888, ASTM F833 Certified' },
    { label: 'Origin', value: 'Designed in Europe' },
    { label: 'Packaging Dimensions', value: '90 x 65 x 40 cm' },
    { label: 'Gross Weight (Packaged)', value: '12 kg' },
  ];

  const handleAddToCart = () => {
    // Trigger flying animation
    if (mainImageRef.current) {
      const rect = mainImageRef.current.getBoundingClientRect();
      triggerFlyToCart({
        id: productData.id,
        image: productData.image,
        startX: rect.left + rect.width / 2 - 40,
        startY: rect.top + rect.height / 2 - 40,
      });
    }

    addToCart(
      {
        id: productData.id,
        name: productData.name,
        price: productData.price,
        image: productData.image,
      },
      quantity
    );
    toast.success(`Added ${quantity} item(s) to cart!`, {
      description: productData.name,
      duration: 3000,
    });
  };

  const handleBuyNow = () => {
    addToCart(
      {
        id: productData.id,
        name: productData.name,
        price: productData.price,
        image: productData.image,
      },
      quantity
    );
    window.location.hash = '#/checkout';
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    if (!isWishlisted) {
      toast.success('Added to wishlist!');
    } else {
      toast.info('Removed from wishlist');
    }
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `Check out ${productData.name} on Angel Store!`;
    
    const shareUrls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
      copy: url,
    };

    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
    } else {
      window.open(shareUrls[platform], '_blank');
    }
    setShowShareMenu(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <a href="#/" className="hover:text-[#D4AF37]">Home</a>
          <span>/</span>
          <a href="#/shop" className="hover:text-[#D4AF37]">Shop</a>
          <span>/</span>
          <a href="#/categories" className="hover:text-[#D4AF37]">Strollers</a>
          <span>/</span>
          <span className="text-[#D4AF37]">Premium Luxury Baby Stroller</span>
        </div>

        {/* Product Details - Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Left - Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Main Image */}
            <div ref={mainImageRef} className="relative aspect-square rounded-2xl overflow-hidden border-2 border-gray-200 mb-4">
              <ImageWithFallback
                src={images[selectedImage]}
                alt="Product"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 angel-gold-gradient text-white text-sm rounded-full">
                New Arrival
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? 'border-[#D4AF37]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right - Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Title */}
            <h1 className="mb-4">Kidilo Crib UP650X Baby Safe And Comfortable Haven For Your Baby</h1>

            {/* Rating & Stock */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <span className="text-gray-600">(124 Reviews)</span>
              <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                ✓ In Stock
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-4xl text-[#D4AF37]">IQD 245,000</span>
              <span className="text-xl text-gray-400 line-through">IQD 320,000</span>
            </div>

            {/* Basic Product Parameters */}
            <div className="mb-8">
              <h3 className="mb-4 text-blue-900 uppercase tracking-wider">Basic Product Parameters</h3>
              <ul className="space-y-3">
                {productParameters.map((param, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span>{param}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-sm mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-300 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-600">Only 12 items left!</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-6">
              <button 
                onClick={handleAddToCart}
                className="flex-1 py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button 
                onClick={handleWishlist}
                className={`px-6 py-4 border-2 rounded-xl transition-colors flex items-center justify-center ${
                  isWishlisted 
                    ? 'bg-red-500 border-red-500 text-white' 
                    : 'border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              <div className="relative">
                <button 
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="px-6 py-4 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors flex items-center justify-center"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                
                {showShareMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border-2 border-gray-200 p-2 z-10 min-w-[200px]"
                  >
                    <button
                      onClick={() => handleShare('facebook')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      Share on Facebook
                    </button>
                    <button
                      onClick={() => handleShare('twitter')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      Share on Twitter
                    </button>
                    <button
                      onClick={() => handleShare('whatsapp')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      Share on WhatsApp
                    </button>
                    <button
                      onClick={() => handleShare('copy')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      Copy Link
                    </button>
                  </motion.div>
                )}
              </div>
            </div>

            <button 
              onClick={handleBuyNow}
              className="w-full py-4 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors mb-8"
            >
              Enquire Now
            </button>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-gray-50 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <Truck className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-sm mb-1">Free Delivery</p>
                  <p className="text-xs text-gray-600">Orders over IQD 100k</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <Shield className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-sm mb-1">Warranty</p>
                  <p className="text-xs text-gray-600">1 Year Guarantee</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <RotateCcw className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-sm mb-1">Easy Returns</p>
                  <p className="text-xs text-gray-600">30 Days Return</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Description Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 px-6 rounded-t-xl">
            <h3 className="text-white uppercase tracking-wider">Product Description</h3>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-b-xl p-8">
            <h4 className="mb-4 text-blue-900 uppercase tracking-wider">
              Kidilo Crib: A Safe and Comfortable Haven for Your Baby
            </h4>
            <p className="text-gray-700 leading-relaxed mb-6">
              Discover the perfect blend of safety, comfort, and style with our Premium Luxury Baby Stroller. Designed with meticulous attention to detail, this stroller offers an unparalleled experience for both babies and parents. The advanced suspension system ensures smooth rides across all terrains, while the premium materials provide lasting durability and comfort.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If comfort is a crucial factor in your buying decision, let us assure you that the Kidilo UP650X is carefully crafted to provide maximum coziness to your baby, ensuring a peaceful and restful sleep every time. Every element in its design has been created with the latest fabric, making it safe and providing ample support for your little one.
            </p>
          </div>
        </motion.div>

        {/* Product Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 px-6 rounded-t-xl">
            <h3 className="text-white uppercase tracking-wider">Product Features</h3>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-b-xl p-8">
            <ul className="space-y-4">
              {productFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Product Specifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 px-6 rounded-t-xl">
            <h3 className="text-white uppercase tracking-wider">Product Specifications</h3>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-b-xl overflow-hidden">
            <table className="w-full">
              <tbody>
                {specifications.map((spec, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="py-4 px-6 border-b border-gray-200">
                      {spec.label}
                    </td>
                    <td className="py-4 px-6 border-b border-gray-200 text-gray-700">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Related Products */}
        <div>
          <h2 className="mb-8">
            Related <span className="text-[#D4AF37]">Products</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}