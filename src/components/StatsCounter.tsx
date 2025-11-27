import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'motion/react';

interface Stat {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}

interface CounterProps {
  stat: Stat;
  delay?: number;
}

function AnimatedCounter({ stat, delay = 0 }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        motionValue.set(stat.end);
      }, delay);
    }
  }, [isInView, motionValue, stat.end, delay]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      const value = Math.floor(latest);
      if (value >= 1000) {
        setDisplayValue(value.toLocaleString());
      } else {
        setDisplayValue(value.toString());
      }
    });

    return () => unsubscribe();
  }, [springValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
      className="text-center group"
    >
      <div className="relative inline-block">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[#D4AF37]/20 blur-3xl scale-150 group-hover:bg-[#D4AF37]/30 transition-all duration-700"></div>
        
        {/* Number */}
        <h2 className="relative text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl bg-gradient-to-br from-[#D4AF37] via-[#F4D03F] to-[#D4AF37] bg-clip-text text-transparent drop-shadow-[0_2px_20px_rgba(212,175,55,0.3)]">
          {stat.prefix}
          {displayValue}
          {stat.suffix}
        </h2>
      </div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: (delay / 1000) + 0.3 }}
        className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-gray-600"
      >
        {stat.label}
      </motion.p>
      
      {/* Decorative underline */}
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: '60%' } : { width: 0 }}
        transition={{ duration: 0.8, delay: (delay / 1000) + 0.5 }}
        className="h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mx-auto mt-3"
      ></motion.div>
    </motion.div>
  );
}

export function StatsCounter() {
  const stats: Stat[] = [
    { end: 50000, suffix: '+', label: 'Happy Customers' },
    { end: 200000, suffix: '+', label: 'Products Sold' },
    { end: 10, suffix: '+', label: 'Years of Experience' },
    { end: 98, suffix: '%', label: 'Customer Satisfaction' },
  ];

  return (
    <section className="relative py-12 sm:py-16 md:py-24 lg:py-32 xl:py-40 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-amber-50/20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #D4AF37 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* Floating gold orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 rounded-full mb-6">
            <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></div>
            <span className="text-sm text-[#D4AF37]">Our Achievements</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-3 sm:mb-4">
            Trusted by <span className="text-[#D4AF37]">Thousands</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Join our growing family of satisfied customers across Iraq
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 lg:gap-16">
          {stats.map((stat, index) => (
            <AnimatedCounter 
              key={index} 
              stat={stat} 
              delay={index * 200} 
            />
          ))}
        </div>
      </div>
      
      {/* Bottom decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
      ></motion.div>
    </section>
  );
}
