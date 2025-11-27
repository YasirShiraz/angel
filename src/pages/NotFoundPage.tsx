import { motion } from 'motion/react';
import { Home, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl"
      >
        {/* 404 Illustration */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            {/* Background Circles */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-64 h-64 border-4 border-[#D4AF37]/20 rounded-full"></div>
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-48 h-48 border-4 border-[#D4AF37]/10 rounded-full"></div>
            </motion.div>

            {/* 404 Text */}
            <div className="relative">
              <motion.h1
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                className="text-[180px] md:text-[240px] leading-none bg-gradient-to-r from-[#D4AF37] to-[#F4D03F] bg-clip-text text-transparent"
              >
                404
              </motion.h1>
            </div>
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="mb-4">Oops! Page Not Found</h2>
          <p className="text-xl text-gray-600 mb-8">
            The page you're looking for seems to have wandered off. Don't worry, even our little
            angels get lost sometimes!
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </a>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </motion.div>

        {/* Suggestions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 pt-8 border-t border-gray-300"
        >
          <p className="text-sm text-gray-600 mb-4">You might want to check out:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {['Shop', 'New Arrivals', 'Best Sellers', 'Categories', 'Contact Us'].map((link) => (
              <a
                key={link}
                href={`#/${link.toLowerCase().replace(' ', '-')}`}
                className="px-4 py-2 bg-white rounded-full text-sm hover:bg-gray-100 transition-colors angel-card-shadow"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
