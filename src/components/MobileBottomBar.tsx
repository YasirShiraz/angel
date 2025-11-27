import { motion } from 'motion/react';
import { Home, Search, ShoppingCart, User, Grid } from 'lucide-react';

interface MobileBottomBarProps {
  cartCount?: number;
}

export function MobileBottomBar({ cartCount = 0 }: MobileBottomBarProps) {
  const currentPath = window.location.hash.slice(1) || '/';

  const navItems = [
    { icon: Home, label: 'Home', href: '#/' },
    { icon: Grid, label: 'Categories', href: '#/categories' },
    { icon: Search, label: 'Search', href: '#/search' },
    { icon: ShoppingCart, label: 'Cart', href: '#/cart', badge: cartCount },
    { icon: User, label: 'Account', href: '#/dashboard' },
  ];

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden angel-card-shadow border-t"
      style={{ 
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--border-color)'
      }}
    >
      <div className="grid grid-cols-5 gap-1 px-2 py-2">
        {navItems.map((item) => {
          const isActive = currentPath === item.href.slice(1);
          return (
            <a
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                isActive ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : ''
              }`}
              style={!isActive ? { color: 'var(--text-secondary)' } : {}}
              {...(item.label === 'Cart' ? { 'data-cart-icon': true } : {})}
            >
              <div className="relative">
                <item.icon className={`w-6 h-6 ${isActive ? 'text-[#D4AF37]' : ''}`} />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#D4AF37] text-white text-xs rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-xs mt-1" style={!isActive ? { color: 'var(--text-secondary)' } : {}}>{item.label}</span>
            </a>
          );
        })}
      </div>
    </motion.div>
  );
}
