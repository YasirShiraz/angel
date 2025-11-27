import { useState, useEffect, useRef } from 'react';
import { Search, ShoppingCart, User, Menu, X, Heart, Phone, LogOut, UserCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../hooks/useAuth';

interface HeaderProps {
  cartCount?: number;
}

export function Header({ cartCount = 0 }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const navLinks = [
    { name: 'Home', href: '#/' },
    { name: 'Shop', href: '#/shop' },
    { name: 'Categories', href: '#/categories' },
    { name: 'About', href: '#/about' },
    { name: 'Contact', href: '#/contact' },
  ];

  // Track current path for active link highlighting
  useEffect(() => {
    const updatePath = () => {
      const hash = window.location.hash.slice(1) || '/';
      setCurrentPath(hash);
    };
    updatePath();
    window.addEventListener('hashchange', updatePath);
    return () => window.removeEventListener('hashchange', updatePath);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close user menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    if (userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [userMenuOpen]);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  return (
    <>
      {/* Top Bar */}
      <div className="py-2 px-3 sm:px-4 text-center" style={{ backgroundColor: 'var(--color-footer-bg)', color: 'var(--color-footer-text)' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-1 sm:gap-2 mx-auto md:mx-0">
            <Phone className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="hidden sm:inline">+964 770 123 4567</span>
            <span className="sm:hidden">+964 770...</span>
          </div>
          <p className="text-xs sm:text-sm mx-auto md:mx-0 truncate max-w-full px-2">✨ Free Shipping on Orders Over IQD 100,000</p>
          <div className="hidden md:block text-sm flex-shrink-0">Welcome to Angel</div>
        </div>
      </div>

      {/* Main Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'shadow-lg backdrop-blur-sm bg-opacity-95' : 'shadow-md'
        }`}
        style={{ 
          backgroundColor: 'var(--color-header-bg)',
          backdropFilter: scrolled ? 'blur(10px)' : 'none'
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg transition-colors"
                style={{ color: 'var(--color-text)' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-bg-secondary)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <a href="#/" className="flex items-center gap-2 group">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 angel-gold-gradient blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <h1 className="relative text-2xl sm:text-3xl md:text-4xl tracking-tight angel-gold-text-gradient font-bold">
                  Angel
                </h1>
              </motion.div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => {
                const isActive = currentPath === link.href.slice(1) || 
                  (link.href === '#/' && currentPath === '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className="relative group py-2"
                  >
                    <span 
                      className={`relative z-10 transition-colors font-semibold ${
                        isActive ? '' : 'group-hover:opacity-80'
                      }`}
                      style={{ 
                        color: isActive ? 'var(--color-primary)' : 'var(--color-text)'
                      }}
                    >
                      {link.name}
                    </span>
                    <span 
                      className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    ></span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavLink"
                        className="absolute bottom-0 left-0 right-0 h-0.5"
                        style={{ backgroundColor: 'var(--color-primary)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Wishlist */}
              <a
                href="#/wishlist"
                className="hidden md:block p-2 hover:bg-gray-100 rounded-full transition-colors relative group"
                title="Wishlist"
              >
                <Heart className="w-5 h-5 group-hover:fill-red-500 group-hover:text-red-500 transition-all" />
              </a>

              {/* Account - Updated with dropdown for logged in users */}
              {isAuthenticated ? (
                <div className="hidden md:block relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className={`p-2 rounded-full transition-all flex items-center gap-2 ${
                      userMenuOpen ? '' : 'hover:bg-gray-100'
                    }`}
                    style={userMenuOpen ? {
                      backgroundColor: 'color-mix(in srgb, var(--color-primary) 10%, transparent)',
                      color: 'var(--color-primary)'
                    } : {}}
                    aria-label="User menu"
                  >
                    <UserCircle className="w-5 h-5" />
                  </button>
                  
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 w-56 rounded-xl shadow-xl border py-2 z-50 backdrop-blur-sm"
                        style={{ 
                          backgroundColor: 'var(--color-card-bg)', 
                          borderColor: 'var(--color-border)' 
                        }}
                      >
                        <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                          <p className="text-sm" style={{ color: 'var(--color-text)' }}>{user?.name}</p>
                          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{user?.email}</p>
                        </div>
                        <a
                          href="#/dashboard"
                          className="block px-4 py-2 text-sm transition-colors"
                          style={{ color: 'var(--color-text)' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-card-bg-hover)'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          onClick={() => setUserMenuOpen(false)}
                        >
                          My Dashboard
                        </a>
                        <a
                          href="#/wishlist"
                          className="block px-4 py-2 text-sm transition-colors"
                          style={{ color: 'var(--color-text)' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-card-bg-hover)'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          onClick={() => setUserMenuOpen(false)}
                        >
                          My Wishlist
                        </a>
                        <button
                          onClick={() => {
                            logout();
                            setUserMenuOpen(false);
                            window.location.hash = '#/';
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  href="#/login"
                  className="hidden md:block p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <User className="w-5 h-5" />
                </a>
              )}

              {/* Cart */}
              <a 
                href="#/cart" 
                className={`relative p-1.5 sm:p-2 rounded-full transition-all ${
                  currentPath === '/cart' ? '' : 'hover:bg-gray-100'
                }`}
                style={currentPath === '/cart' ? {
                  backgroundColor: 'color-mix(in srgb, var(--color-primary) 10%, transparent)',
                  color: 'var(--color-primary)'
                } : {}}
                data-cart-icon
                title="Shopping Cart"
              >
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 text-white text-xs font-semibold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                  >
                    {cartCount > 99 ? '99+' : cartCount}
                  </motion.span>
                )}
              </a>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--color-text-muted)' }} />
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search for products..."
                      className="w-full pl-12 pr-4 py-3 border-2 rounded-full focus:outline-none transition-all focus:ring-2"
                      style={{ 
                        backgroundColor: 'var(--color-input-bg)', 
                        borderColor: 'var(--color-input-border)',
                        color: 'var(--color-text)'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--color-input-focus)';
                        e.target.style.boxShadow = '0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'var(--color-input-border)';
                        e.target.style.boxShadow = 'none';
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setSearchOpen(false);
                        }
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={() => setMobileMenuOpen(false)}
              />
              {/* Menu */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden border-t overflow-hidden relative z-50"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <nav className="px-4 py-4 space-y-1">
                  {navLinks.map((link, index) => {
                    const isActive = currentPath === link.href.slice(1) || 
                      (link.href === '#/' && currentPath === '');
                    return (
                      <motion.a
                        key={link.name}
                        href={link.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`block px-4 py-3 rounded-lg transition-all ${
                          isActive ? 'font-semibold' : 'hover:bg-gray-100'
                        }`}
                        style={isActive ? {
                          backgroundColor: 'color-mix(in srgb, var(--color-primary) 10%, transparent)',
                          color: 'var(--color-primary)'
                        } : {}}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.name}
                      </motion.a>
                    );
                  })}
                  <div className="border-t my-2" style={{ borderColor: 'var(--border-color)' }} />
                  <motion.a
                    href="#/wishlist"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.05 }}
                    className="block px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-3"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Heart className="w-5 h-5" />
                    Wishlist
                  </motion.a>
                  {isAuthenticated ? (
                    <motion.a
                      href="#/dashboard"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (navLinks.length + 1) * 0.05 }}
                      className="block px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <UserCircle className="w-5 h-5" />
                      My Account
                    </motion.a>
                  ) : (
                    <motion.a
                      href="#/login"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (navLinks.length + 1) * 0.05 }}
                      className="block px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <User className="w-5 h-5" />
                      Login
                    </motion.a>
                  )}
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}