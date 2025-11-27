import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-32" style={{ backgroundColor: 'var(--color-footer-bg)', color: 'var(--color-footer-text)' }}>
      {/* Newsletter Section */}
      <div className="border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="container-premium py-8 sm:py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl mb-3 angel-gold-text-gradient">
                Subscribe to Angel Newsletter
              </h3>
              <p className="text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }}>Get exclusive offers and updates delivered to your inbox</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-2xl focus:outline-none transition-colors text-base sm:text-lg"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-footer-text)'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--color-primary)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--color-border)';
                }}
              />
              <button className="px-6 sm:px-10 py-3 sm:py-4 angel-gold-gradient rounded-2xl hover:opacity-90 transition-opacity text-base sm:text-lg whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-premium py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <h2 className="text-3xl md:text-4xl mb-6 angel-gold-text-gradient">
              Angel
            </h2>
            <p className="mb-6 text-base md:text-lg leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              Premium baby & kids products for the modern family. Quality you can trust, luxury you deserve.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))'}
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))'}
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))'}
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'color-mix(in srgb, var(--color-footer-bg) 80%, var(--color-bg))'}
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 md:mb-6 text-lg md:text-xl" style={{ color: 'var(--color-primary)' }}>Quick Links</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><a href="#/about" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>About Us</a></li>
              <li><a href="#/shop" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Shop</a></li>
              <li><a href="#/contact" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Contact</a></li>
              <li><a href="#/faq" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>FAQ</a></li>
              <li><a href="#/blog" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Blog</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-4 md:mb-6 text-lg md:text-xl" style={{ color: 'var(--color-primary)' }}>Categories</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><a href="#/category/baby" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Baby Products</a></li>
              <li><a href="#/category/toys" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Kids Toys</a></li>
              <li><a href="#/category/clothing" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Clothing</a></li>
              <li><a href="#/category/accessories" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Accessories</a></li>
              <li><a href="#/category/home" className="transition-colors text-base md:text-lg" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Home & Nursery</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 md:mb-6 text-lg md:text-xl" style={{ color: 'var(--color-primary)' }}>Contact Us</h4>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-3 md:gap-4" style={{ color: 'var(--color-text-secondary)' }}>
                <MapPin className="w-5 h-5 md:w-6 md:h-6 mt-1 flex-shrink-0" style={{ color: 'var(--color-primary)' }} />
                <span className="text-base md:text-lg">Baghdad, Iraq<br />Al-Karrada District</span>
              </li>
              <li className="flex items-center gap-3 md:gap-4" style={{ color: 'var(--color-text-secondary)' }}>
                <Phone className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" style={{ color: 'var(--color-primary)' }} />
                <span className="text-base md:text-lg">+964 770 123 4567</span>
              </li>
              <li className="flex items-center gap-3 md:gap-4" style={{ color: 'var(--color-text-secondary)' }}>
                <Mail className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" style={{ color: 'var(--color-primary)' }} />
                <span className="text-base md:text-lg break-all">hello@angel-iraq.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t" style={{ borderColor: 'var(--color-border)' }}>
        <div className="container-premium py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-sm md:text-lg text-center md:text-left" style={{ color: 'var(--color-text-secondary)' }}>
            <p>&copy; {currentYear} Angel Iraq. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              <a href="#/privacy" className="transition-colors" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Privacy Policy</a>
              <a href="#/terms" className="transition-colors" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Terms & Conditions</a>
              <a href="#/returns" className="transition-colors" style={{ color: 'var(--color-text-secondary)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}>Returns</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}