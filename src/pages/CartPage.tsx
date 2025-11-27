import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { productImages } from '../config/images';

export function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      name: 'Premium Baby Stroller - Luxury Edition',
      price: 245000,
      quantity: 1,
      image: productImages.stroller1,
    },
    {
      id: '2',
      name: 'Wooden Educational Toy Set',
      price: 89500,
      quantity: 2,
      image: productImages.toys1,
    },
    {
      id: '3',
      name: 'Designer Baby Clothing Collection',
      price: 67900,
      quantity: 1,
      image: productImages.clothing1,
    },
  ]);

  const [promoCode, setPromoCode] = useState('');

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100000 ? 0 : 15000;
  const discount = 0;
  const total = subtotal + shipping - discount;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--background)' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--card-bg)' }}>
            <ShoppingBag className="w-16 h-16" style={{ color: 'var(--text-muted)' }} />
          </div>
          <h2 className="mb-4" style={{ color: 'var(--text-primary)' }}>Your Cart is Empty</h2>
          <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Start shopping to add items to your cart</p>
          <a
            href="#/shop"
            className="inline-flex items-center gap-2 px-8 py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
          >
            Continue Shopping
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
      {/* Header */}
      <div className="border-b" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="mb-2">
              Shopping <span className="text-[#D4AF37]">Cart</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>{cartItems.length} items in your cart</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl p-4 sm:p-6 angel-card-shadow"
                style={{ backgroundColor: 'var(--card-bg)' }}
              >
                <div className="flex gap-6">
                  {/* Image */}
                  <div className="w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--card-bg)' }}>
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="mb-2 line-clamp-2">{item.name}</h4>
                      <p className="text-[#D4AF37] text-xl">
                        IQD {item.price.toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center border-2 rounded-xl overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 transition-colors"
                          style={{ backgroundColor: 'transparent' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg-hover)'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-6" style={{ color: 'var(--text-primary)' }}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 transition-colors"
                          style={{ backgroundColor: 'transparent' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg-hover)'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Subtotal */}
                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                  <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                  <span className="text-xl">
                    IQD {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Continue Shopping */}
            <motion.a
              href="#/shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2 text-[#D4AF37] hover:gap-3 transition-all"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
              Continue Shopping
            </motion.a>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl p-6 angel-card-shadow sticky top-24"
              style={{ backgroundColor: 'var(--card-bg)' }}
            >
              <h3 className="mb-6">Order Summary</h3>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm mb-2">Promo Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-3 border-2 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                    style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text-primary)' }}
                  />
                  <button className="px-6 py-3 rounded-xl transition-colors" style={{ backgroundColor: 'var(--text-primary)', color: 'var(--text-inverse)' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'} onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
                    Apply
                  </button>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-4 mb-6 pb-6 border-b">
                <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                  <span>Subtotal</span>
                  <span>IQD {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600' : ''}>
                    {shipping === 0 ? 'Free' : `IQD ${shipping.toLocaleString()}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-IQD {discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl">Total</span>
                <span className="text-2xl text-[#D4AF37]">
                  IQD {total.toLocaleString()}
                </span>
              </div>

              {/* Free Shipping Notice */}
              {shipping > 0 && (
                <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                  <p className="text-sm text-amber-800">
                    Add IQD {(100000 - subtotal).toLocaleString()} more to get free shipping!
                  </p>
                </div>
              )}

              {/* Checkout Button */}
              <a
                href="#/checkout"
                className="block w-full py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity text-center mb-4"
              >
                Proceed to Checkout
              </a>

              {/* Security Badge */}
              <div className="text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
                <p className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Secure Checkout
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
