import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CategoryCardProps {
  name: string;
  image: string;
  productCount: number;
  href: string;
}

export function CategoryCard({ name, image, productCount, href }: CategoryCardProps) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -5 }}
      className="group relative block overflow-hidden rounded-2xl angel-card-shadow hover:angel-luxury-shadow transition-all duration-300"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <motion.div
            initial={{ y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl mb-1">{name}</h3>
            <p className="text-sm text-gray-300 mb-3">{productCount} Products</p>
            
            <motion.div
              className="flex items-center gap-2 text-[#D4AF37]"
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
            >
              <span>Shop Now</span>
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </div>

        {/* Angel Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 angel-gold-gradient text-white text-xs rounded-full">
          Angel
        </div>
      </div>
    </motion.a>
  );
}
