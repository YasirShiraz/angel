import { motion } from 'motion/react';
import { Award, Heart, Shield, Users, Target, Eye } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AboutPage() {
  const stats = [
    { label: 'Happy Customers', value: '50,000+' },
    { label: 'Products Sold', value: '200,000+' },
    { label: 'Years of Experience', value: '10+' },
    { label: 'Customer Satisfaction', value: '98%' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Quality First',
      description: 'We prioritize premium quality in every product we offer to our customers.',
    },
    {
      icon: Shield,
      title: 'Safety Guaranteed',
      description: 'All products are rigorously tested and certified for baby safety standards.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to excellence in products, service, and customer experience.',
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your satisfaction is our top priority. We are here for you 24/7.',
    },
  ];

  const team = [
    {
      name: 'Sarah Ahmed',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    },
    {
      name: 'Mohammed Ali',
      role: 'Product Director',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    },
    {
      name: 'Layla Hassan',
      role: 'Customer Relations',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    },
    {
      name: 'Omar Ibrahim',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative min-h-[300px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1605125207352-e8512d068ed7?w=1200"
            alt="Baby shop products"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 h-full flex items-center py-12 sm:py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl text-white"
          >
            <h1 className="mb-4 sm:mb-6 text-white text-3xl sm:text-4xl md:text-5xl">
              About <span className="text-[#D4AF37]">Angel</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-200">
              Iraq's most trusted destination for premium baby and kids products. Building families,
              creating memories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl mb-2 text-[#D4AF37]">{stat.value}</div>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Founded in 2014, Angel began with a simple mission: to provide Iraqi families with
                access to premium, safe, and stylish products for their little ones. What started as
                a small boutique has grown into Iraq's most trusted baby and kids store.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We understand that every parent wants the best for their children. That's why we
                carefully curate our collection, partnering with leading international brands and
                conducting rigorous safety checks on every product.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, Angel serves over 50,000 happy families across Iraq, delivering not just
                products, but peace of mind and joy to modern parents.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden angel-luxury-shadow">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1631541910119-2a6e3049d1b4?w=800"
                  alt="Baby room decoration"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#D4AF37] rounded-3xl -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-7 md:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 md:p-12 angel-card-shadow"
            >
              <div className="w-16 h-16 angel-gold-gradient rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To empower Iraqi families by providing access to world-class baby and kids products
                that combine safety, quality, and style. We strive to make parenting easier and more
                joyful through exceptional products and service.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 md:p-12 angel-card-shadow"
            >
              <div className="w-16 h-16 angel-gold-gradient rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To become the Middle East's leading destination for premium baby and kids products,
                setting new standards for quality, safety, and customer experience. We envision a
                future where every Iraqi family has access to the best for their children.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <h2 className="mb-4">
              Our <span className="text-[#D4AF37]">Values</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
              The principles that guide everything we do at Angel
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 md:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 angel-gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="mb-3">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <h2 className="mb-4">
              Meet Our <span className="text-[#D4AF37]">Team</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
              The passionate people behind Angel, dedicated to serving Iraqi families
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 md:gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden angel-card-shadow group"
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h5 className="mb-1">{member.name}</h5>
                  <p className="text-sm text-[#D4AF37]">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden angel-luxury-shadow"
          >
            <div className="absolute inset-0 angel-gold-gradient"></div>
            <div className="relative px-8 md:px-16 py-16 text-center text-white">
              <h2 className="mb-6 text-white">Join the Angel Family</h2>
              <p className="text-xl mb-8 text-white/90">
                Discover premium products for your little angels. Shop with confidence today.
              </p>
              <a
                href="#/shop"
                className="inline-block px-8 py-4 bg-black text-white rounded-full hover:bg-gray-900 transition-colors"
              >
                Start Shopping
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
