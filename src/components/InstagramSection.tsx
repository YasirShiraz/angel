import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { productImages } from '../config/images';

export function InstagramSection() {
  const instagramPosts = [
    productImages.stroller1,
    productImages.toys1,
    productImages.toys2,
    productImages.crib1,
    productImages.toys3,
    productImages.walker1,
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-premium">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full mb-6">
            <Instagram className="w-6 h-6 text-pink-600" />
            <span className="text-pink-600 text-lg">Follow Us on Instagram</span>
          </div>
          <h2 className="mb-6">
            Join the <span className="angel-gold-text-gradient">Angel</span> Community
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Share your moments with #AngelBabyIraq and get featured on our page
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {instagramPosts.map((image, index) => (
            <motion.a
              key={index}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="group relative aspect-square rounded-3xl overflow-hidden angel-card-shadow hover:angel-luxury-shadow transition-all"
            >
              <ImageWithFallback
                src={image}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                <Instagram className="w-10 h-10 text-white" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Follow Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-lg rounded-2xl hover:shadow-xl transition-all"
          >
            <Instagram className="w-6 h-6" />
            Follow @AngelBabyIraq
          </a>
        </motion.div>
      </div>
    </section>
  );
}