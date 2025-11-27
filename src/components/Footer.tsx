import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white mt-32">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="container-premium py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl mb-3 bg-gradient-to-r from-[#D4AF37] to-[#F4D03F] bg-clip-text text-transparent">
                Subscribe to Angel Newsletter
              </h3>
              <p className="text-gray-400 text-lg">Get exclusive offers and updates delivered to your inbox</p>
            </div>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-gray-900 border border-gray-800 rounded-2xl focus:border-[#D4AF37] focus:outline-none transition-colors text-white text-lg"
              />
              <button className="px-10 py-4 angel-gold-gradient rounded-2xl hover:opacity-90 transition-opacity text-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-premium py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h2 className="text-4xl mb-6 bg-gradient-to-r from-[#D4AF37] to-[#F4D03F] bg-clip-text text-transparent">
              Angel
            </h2>
            <p className="text-gray-400 mb-6 text-lg leading-relaxed">
              Premium baby & kids products for the modern family. Quality you can trust, luxury you deserve.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-[#D4AF37] text-xl">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#/about" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">About Us</a></li>
              <li><a href="#/shop" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">Shop</a></li>
              <li><a href="#/contact" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">Contact</a></li>
              <li><a href="#/faq" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">FAQ</a></li>
              <li><a href="#/blog" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">Blog</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-6 text-[#D4AF37] text-xl">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#/category/baby" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">Baby Products</a></li>
              <li><a href="#/category/toys" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">Kids Toys</a></li>
              <li><a href="#/category/clothing" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">Clothing</a></li>
              <li><a href="#/category/accessories" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">Accessories</a></li>
              <li><a href="#/category/home" className="text-gray-400 hover:text-[#D4AF37] transition-colors text-lg">Home & Nursery</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-6 text-[#D4AF37] text-xl">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-gray-400">
                <MapPin className="w-6 h-6 mt-1 flex-shrink-0 text-[#D4AF37]" />
                <span className="text-lg">Baghdad, Iraq<br />Al-Karrada District</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400">
                <Phone className="w-6 h-6 flex-shrink-0 text-[#D4AF37]" />
                <span className="text-lg">+964 770 123 4567</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400">
                <Mail className="w-6 h-6 flex-shrink-0 text-[#D4AF37]" />
                <span className="text-lg">hello@angel-iraq.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-premium py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-gray-400 text-lg">
            <p>&copy; {currentYear} Angel Iraq. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#/privacy" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
              <a href="#/terms" className="hover:text-[#D4AF37] transition-colors">Terms & Conditions</a>
              <a href="#/returns" className="hover:text-[#D4AF37] transition-colors">Returns</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}