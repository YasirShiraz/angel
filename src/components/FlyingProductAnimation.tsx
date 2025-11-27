import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FlyingProduct {
  id: string;
  image: string;
  startX: number;
  startY: number;
}

let flyingProductsCallbacks: ((product: FlyingProduct) => void)[] = [];

export function triggerFlyToCart(product: FlyingProduct) {
  flyingProductsCallbacks.forEach(callback => callback(product));
}

export function FlyingProductAnimation() {
  const [flyingProducts, setFlyingProducts] = useState<(FlyingProduct & { uniqueId: string })[]>([]);

  useEffect(() => {
    const callback = (product: FlyingProduct) => {
      const uniqueId = `${product.id}-${Date.now()}`;
      setFlyingProducts(prev => [...prev, { ...product, uniqueId }]);
      
      // Remove after animation completes
      setTimeout(() => {
        setFlyingProducts(prev => prev.filter(p => p.uniqueId !== uniqueId));
      }, 1000);
    };

    flyingProductsCallbacks.push(callback);

    return () => {
      flyingProductsCallbacks = flyingProductsCallbacks.filter(cb => cb !== callback);
    };
  }, []);

  // Get cart icon position
  const getCartPosition = () => {
    const cartIcon = document.querySelector('[data-cart-icon]');
    if (cartIcon) {
      const rect = cartIcon.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
    return { x: window.innerWidth - 100, y: 50 }; // Fallback position
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <AnimatePresence>
        {flyingProducts.map((product) => {
          const cartPos = getCartPosition();
          
          return (
            <motion.div
              key={product.uniqueId}
              initial={{
                x: product.startX,
                y: product.startY,
                scale: 1,
                opacity: 1,
              }}
              animate={{
                x: cartPos.x - 40,
                y: cartPos.y - 40,
                scale: 0.3,
                opacity: 0.8,
              }}
              exit={{
                scale: 0,
                opacity: 0,
              }}
              transition={{
                duration: 0.8,
                ease: [0.34, 1.56, 0.64, 1], // Custom bezier curve for bounce effect
              }}
              className="absolute w-20 h-20 rounded-xl overflow-hidden shadow-2xl"
              style={{
                boxShadow: '0 0 30px rgba(212, 175, 55, 0.6)',
              }}
            >
              <ImageWithFallback
                src={product.image}
                alt="Flying product"
                className="w-full h-full object-cover"
              />
              
              {/* Golden glow effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: 0 }}
                className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/50 to-transparent"
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
