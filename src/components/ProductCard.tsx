import { motion } from 'motion/react';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { useState, useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useCart } from '../hooks/useCart';
import { toast } from 'sonner';
import { triggerFlyToCart } from './FlyingProductAnimation';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  badge?: string;
  inStock?: boolean;
}

export function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  rating = 5,
  reviewCount = 0,
  badge,
  inStock = true,
}: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const { addToCart } = useCart();
  const imageRef = useRef<HTMLDivElement>(null);

  const handleCardClick = () => {
    window.location.hash = `#/product/${id}`;
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    if (!isWishlisted) {
      toast.success('Added to wishlist!');
    } else {
      toast.info('Removed from wishlist');
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.location.hash = `#/product/${id}`;
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inStock) {
      // Get image position for flying animation
      if (imageRef.current) {
        const rect = imageRef.current.getBoundingClientRect();
        triggerFlyToCart({
          id,
          image,
          startX: rect.left + rect.width / 2 - 40, // Center of image minus half width of flying element
          startY: rect.top + rect.height / 2 - 40,
        });
      }

      addToCart({
        id,
        name,
        price,
        image,
      });
      toast.success('Added to cart!', {
        description: name,
        duration: 2000,
      });
    }
  };

  return (
    <motion.div
      whileHover={{ y: -12 }}
      onClick={handleCardClick}
      className="group relative rounded-2xl overflow-hidden angel-card-shadow transition-all duration-500 cursor-pointer border"
      style={{
        backgroundColor: 'var(--color-card-bg)',
        borderColor: 'var(--color-card-border)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 12px 50px color-mix(in srgb, var(--color-primary) 20%, transparent)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '';
      }}
    >
      {/* Image Container */}
      <div ref={imageRef} className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-[1.15] transition-transform duration-700 ease-out"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {badge && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-3 py-1.5 angel-gold-gradient text-white text-xs rounded-full shadow-lg backdrop-blur-sm"
            >
              {badge}
            </motion.span>
          )}
          {discount > 0 && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full shadow-lg backdrop-blur-sm"
            >
              -{discount}%
            </motion.span>
          )}
          {!inStock && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-3 py-1.5 bg-gray-900/90 backdrop-blur-md text-white text-xs rounded-full shadow-lg"
            >
              Out of Stock
            </motion.span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <motion.button
            initial={{ x: 20, opacity: 0 }}
            whileHover={{ scale: 1.15, x: 0 }}
            whileTap={{ scale: 0.9 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            onClick={handleWishlistClick}
            className="w-11 h-11 rounded-xl flex items-center justify-center backdrop-blur-xl shadow-lg transition-all duration-300"
            style={isWishlisted ? {
              background: 'linear-gradient(to bottom right, var(--color-error), color-mix(in srgb, var(--color-error) 90%, transparent))',
              color: 'var(--color-text-inverse)'
            } : {
              backgroundColor: 'color-mix(in srgb, var(--color-card-bg) 95%, transparent)',
              color: 'var(--color-text-secondary)'
            }}
            onMouseEnter={(e) => {
              if (!isWishlisted) {
                e.currentTarget.style.background = 'linear-gradient(to bottom right, var(--color-primary), var(--color-primary-dark))';
                e.currentTarget.style.color = 'var(--color-text-inverse)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isWishlisted) {
                e.currentTarget.style.backgroundColor = 'color-mix(in srgb, var(--color-card-bg) 95%, transparent)';
                e.currentTarget.style.color = 'var(--color-text-secondary)';
                e.currentTarget.style.background = '';
              }
            }}
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
          </motion.button>

          <motion.button
            initial={{ x: 20, opacity: 0 }}
            whileHover={{ scale: 1.15, x: 0 }}
            whileTap={{ scale: 0.9 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            onClick={handleQuickView}
            className="w-11 h-11 backdrop-blur-xl shadow-lg rounded-xl flex items-center justify-center transition-all duration-300"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--color-card-bg) 95%, transparent)',
              color: 'var(--color-text-secondary)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(to bottom right, var(--color-primary), var(--color-primary-dark))';
              e.currentTarget.style.color = 'var(--color-text-inverse)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'color-mix(in srgb, var(--color-card-bg) 95%, transparent)';
              e.currentTarget.style.color = 'var(--color-text-secondary)';
              e.currentTarget.style.background = '';
            }}
          >
            <Eye className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          initial={{ y: 30, opacity: 0 }}
          whileHover={{ y: 0, opacity: 1, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="absolute bottom-4 left-4 right-4 angel-gold-gradient text-white py-3.5 rounded-xl flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm"
          style={{ 
            boxShadow: '0 8px 30px color-mix(in srgb, var(--color-primary) 40%, transparent)',
            color: 'var(--color-text-inverse)'
          }}
          disabled={!inStock}
        >
          <ShoppingCart className="w-5 h-5" />
          <span className="font-medium">{inStock ? 'Add to Cart' : 'Out of Stock'}</span>
        </motion.button>
      </div>

      {/* Product Info */}
      <div className="p-6">
        {/* Rating */}
        {reviewCount > 0 && (
          <div className="flex items-center gap-1.5 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 transition-colors duration-300"
                style={{
                  color: i < rating ? 'var(--color-primary)' : 'var(--color-border)',
                  fill: i < rating ? 'var(--color-primary)' : 'transparent'
                }}
              />
            ))}
            <span className="text-sm ml-1" style={{ color: 'var(--color-text-muted)' }}>({reviewCount})</span>
          </div>
        )}

        {/* Product Name */}
        <h3 
          className="mb-3 transition-colors duration-300 line-clamp-2 leading-snug group"
          style={{ color: 'var(--color-text)' }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text)'}
        >
          {name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl" style={{ color: 'var(--color-primary)' }}>
            IQD {price.toLocaleString()}
          </span>
          {originalPrice && (
            <span className="text-sm line-through decoration-2" style={{ color: 'var(--color-text-muted)' }}>
              IQD {originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}