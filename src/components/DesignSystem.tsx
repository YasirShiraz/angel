import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function DesignSystem() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h1 className="mb-12 text-center">
        Angel <span className="text-[#D4AF37]">Design System</span>
      </h1>

      {/* Color Palette */}
      <section className="mb-20">
        <h2 className="mb-8">Color Palette</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <div className="text-center">
            <div className="w-full aspect-square bg-white border-2 border-gray-300 rounded-2xl mb-3"></div>
            <p>White</p>
            <code className="text-sm text-gray-600">#FFFFFF</code>
          </div>
          <div className="text-center">
            <div className="w-full aspect-square bg-black rounded-2xl mb-3"></div>
            <p>Black</p>
            <code className="text-sm text-gray-600">#000000</code>
          </div>
          <div className="text-center">
            <div className="w-full aspect-square bg-[#D4AF37] rounded-2xl mb-3"></div>
            <p>Angel Gold</p>
            <code className="text-sm text-gray-600">#D4AF37</code>
          </div>
          <div className="text-center">
            <div className="w-full aspect-square bg-[#F4D03F] rounded-2xl mb-3"></div>
            <p>Light Gold</p>
            <code className="text-sm text-gray-600">#F4D03F</code>
          </div>
          <div className="text-center">
            <div className="w-full aspect-square bg-gray-100 rounded-2xl mb-3"></div>
            <p>Light Gray</p>
            <code className="text-sm text-gray-600">#F5F5F5</code>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="mb-20">
        <h2 className="mb-8">Typography</h2>
        <div className="space-y-6 bg-white p-8 rounded-2xl angel-card-shadow">
          <div>
            <h1>Heading 1 - Angel Premium</h1>
            <code className="text-sm text-gray-600">3.5rem / 56px - Bold</code>
          </div>
          <div>
            <h2>Heading 2 - Shop Collection</h2>
            <code className="text-sm text-gray-600">2.5rem / 40px - Bold</code>
          </div>
          <div>
            <h3>Heading 3 - Product Categories</h3>
            <code className="text-sm text-gray-600">1.875rem / 30px - Semibold</code>
          </div>
          <div>
            <h4>Heading 4 - Product Names</h4>
            <code className="text-sm text-gray-600">1.5rem / 24px - Semibold</code>
          </div>
          <div>
            <p>
              Body Text - This is the default paragraph text used throughout the website. It
              provides optimal readability with proper line height and spacing.
            </p>
            <code className="text-sm text-gray-600">1rem / 16px - Regular - Line Height 1.7</code>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section className="mb-20">
        <h2 className="mb-8">Buttons</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-2xl angel-card-shadow">
            <h4 className="mb-4">Primary Button</h4>
            <button className="w-full py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity mb-3">
              Shop Now
            </button>
            <code className="text-xs text-gray-600">Angel Gold Gradient</code>
          </div>

          <div className="bg-white p-8 rounded-2xl angel-card-shadow">
            <h4 className="mb-4">Secondary Button</h4>
            <button className="w-full py-4 bg-black text-white rounded-xl hover:bg-gray-900 transition-colors mb-3">
              Learn More
            </button>
            <code className="text-xs text-gray-600">Black Background</code>
          </div>

          <div className="bg-white p-8 rounded-2xl angel-card-shadow">
            <h4 className="mb-4">Outline Button</h4>
            <button className="w-full py-4 border-2 border-[#D4AF37] text-[#D4AF37] rounded-xl hover:bg-[#D4AF37] hover:text-white transition-colors mb-3">
              View Details
            </button>
            <code className="text-xs text-gray-600">Gold Border</code>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="mb-20">
        <h2 className="mb-8">Cards & Shadows</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 angel-card-shadow">
            <h5 className="mb-3">Card Shadow</h5>
            <p className="text-sm text-gray-600 mb-3">
              Standard shadow used for product cards and content containers
            </p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">angel-card-shadow</code>
          </div>

          <div className="bg-white rounded-2xl p-6 angel-luxury-shadow">
            <h5 className="mb-3">Luxury Shadow</h5>
            <p className="text-sm text-gray-600 mb-3">
              Enhanced shadow with gold tint for premium elements
            </p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">angel-luxury-shadow</code>
          </div>

          <div className="angel-glass rounded-2xl p-6">
            <h5 className="mb-3">Glassmorphism</h5>
            <p className="text-sm text-gray-600 mb-3">
              Frosted glass effect with backdrop blur
            </p>
            <code className="text-xs bg-white/50 px-2 py-1 rounded">angel-glass</code>
          </div>
        </div>
      </section>

      {/* Spacing */}
      <section className="mb-20">
        <h2 className="mb-8">Spacing System</h2>
        <div className="bg-white rounded-2xl p-8 angel-card-shadow">
          <div className="space-y-4">
            {[
              { size: '4px', name: 'xs', value: '1' },
              { size: '8px', name: 'sm', value: '2' },
              { size: '16px', name: 'md', value: '4' },
              { size: '24px', name: 'lg', value: '6' },
              { size: '32px', name: 'xl', value: '8' },
              { size: '48px', name: '2xl', value: '12' },
              { size: '80px', name: '3xl', value: '20' },
            ].map((spacing) => (
              <div key={spacing.name} className="flex items-center gap-4">
                <div className="w-24 text-sm text-gray-600">{spacing.size}</div>
                <div
                  className="h-8 bg-[#D4AF37] rounded"
                  style={{ width: spacing.size }}
                ></div>
                <code className="text-sm">
                  p-{spacing.value} / m-{spacing.value}
                </code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Icons & Animations */}
      <section className="mb-20">
        <h2 className="mb-8">Icons & Micro-interactions</h2>
        <div className="bg-white rounded-2xl p-8 angel-card-shadow">
          <div className="grid md:grid-cols-4 gap-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-xl cursor-pointer"
            >
              <Check className="w-8 h-8 text-[#D4AF37]" />
              <span className="text-sm">Scale & Rotate</span>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-xl cursor-pointer"
            >
              <Check className="w-8 h-8 text-[#D4AF37]" />
              <span className="text-sm">Hover Lift</span>
            </motion.div>

            <motion.div
              whileTap={{ scale: 0.9 }}
              className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-xl cursor-pointer"
            >
              <Check className="w-8 h-8 text-[#D4AF37]" />
              <span className="text-sm">Tap Scale</span>
            </motion.div>

            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-xl"
            >
              <Check className="w-8 h-8 text-[#D4AF37]" />
              <span className="text-sm">Pulse Effect</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Border Radius */}
      <section className="mb-20">
        <h2 className="mb-8">Border Radius</h2>
        <div className="grid md:grid-cols-5 gap-6">
          {[
            { name: 'sm', value: '0.5rem', class: 'rounded-lg' },
            { name: 'md', value: '0.75rem', class: 'rounded-xl' },
            { name: 'lg', value: '1rem', class: 'rounded-2xl' },
            { name: 'xl', value: '1.5rem', class: 'rounded-3xl' },
            { name: 'full', value: '9999px', class: 'rounded-full' },
          ].map((radius) => (
            <div key={radius.name} className="text-center">
              <div
                className={`w-full aspect-square bg-gradient-to-br from-[#D4AF37] to-[#F4D03F] ${radius.class} mb-3`}
              ></div>
              <p>{radius.name}</p>
              <code className="text-xs text-gray-600">{radius.value}</code>
            </div>
          ))}
        </div>
      </section>

      {/* Responsive Breakpoints */}
      <section>
        <h2 className="mb-8">Responsive Breakpoints</h2>
        <div className="bg-white rounded-2xl p-8 angel-card-shadow">
          <div className="space-y-4">
            {[
              { name: 'Mobile', value: '< 768px', class: 'sm:' },
              { name: 'Tablet', value: '768px - 1024px', class: 'md:' },
              { name: 'Desktop', value: '1024px - 1280px', class: 'lg:' },
              { name: 'Large Desktop', value: '> 1280px', class: 'xl:' },
            ].map((breakpoint) => (
              <div key={breakpoint.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p>{breakpoint.name}</p>
                  <code className="text-sm text-gray-600">{breakpoint.value}</code>
                </div>
                <code className="text-sm bg-white px-3 py-1 rounded">{breakpoint.class}</code>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
