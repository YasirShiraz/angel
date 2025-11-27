import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Ahmed',
      location: 'Baghdad',
      rating: 5,
      text: 'Amazing quality! The baby stroller exceeded all my expectations. The premium materials and smooth ride make every outing with my baby a joy. Angel truly delivers luxury.',
      date: 'November 2025',
    },
    {
      name: 'Mohammed Ali',
      location: 'Erbil',
      rating: 5,
      text: 'Best shopping experience ever! Fast delivery, premium packaging, and the products are even better in person. My kids absolutely love their new toys from Angel.',
      date: 'November 2025',
    },
    {
      name: 'Fatima Hassan',
      location: 'Basra',
      rating: 5,
      text: 'Outstanding customer service and product quality. I\'ve ordered multiple times and every experience has been perfect. Angel is now my go-to store for all baby products.',
      date: 'October 2025',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-diagonal-lines opacity-50" />
      
      <div className="container-premium relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-amber-50 rounded-full mb-6">
            <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
            <span className="text-[#D4AF37] text-lg">Customer Reviews</span>
          </div>
          <h2 className="mb-6">
            What Our <span className="angel-gold-text-gradient">Happy Parents</span> Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied parents across Iraq who trust Angel for premium baby products
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative bg-white rounded-3xl p-10 angel-card-shadow hover:angel-luxury-shadow transition-all"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 w-14 h-14 angel-gold-gradient-soft rounded-full flex items-center justify-center">
                <Quote className="w-7 h-7 text-[#D4AF37]" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-5 pt-8 border-t">
                <div className="w-14 h-14 angel-gold-gradient rounded-full flex items-center justify-center text-white text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h5 className="mb-1">{testimonial.name}</h5>
                  <p className="text-gray-600">{testimonial.location} • {testimonial.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-12"
        >
          {[
            { number: '5,000+', label: 'Happy Customers' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '10,000+', label: 'Products Sold' },
            { number: '99%', label: 'Satisfaction Rate' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                className="text-4xl md:text-5xl angel-gold-text-gradient mb-3"
              >
                {stat.number}
              </motion.div>
              <p className="text-lg text-gray-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}