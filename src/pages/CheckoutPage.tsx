import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { CreditCard, Truck, MapPin, Check, X, CheckCircle, Package } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const orderItems = [
    {
      id: '1',
      name: 'Premium Baby Stroller',
      price: 245000,
      quantity: 1,
    },
    {
      id: '2',
      name: 'Wooden Toy Set',
      price: 89500,
      quantity: 2,
    },
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const handlePlaceOrderClick = () => {
    if (!agreeToTerms) {
      toast.error('Please agree to Terms & Conditions');
      return;
    }
    setShowConfirmModal(true);
  };

  const handleConfirmOrder = () => {
    setShowConfirmModal(false);
    setOrderPlaced(true);
    setTimeout(() => {
      toast.success('Order placed successfully!', {
        description: 'You will receive a confirmation email shortly.',
        duration: 5000,
      });
      // Redirect to order confirmation or dashboard after 2 seconds
      setTimeout(() => {
        window.location.hash = '#/dashboard';
      }, 2000);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="mb-2">
              Checkout <span className="text-[#D4AF37]">Angel</span>
            </h1>
            <p className="text-gray-600">Complete your purchase</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl p-6 angel-card-shadow mb-6">
              <div className="flex items-center justify-between">
                {[
                  { num: 1, label: 'Shipping', icon: Truck },
                  { num: 2, label: 'Payment', icon: CreditCard },
                  { num: 3, label: 'Review', icon: Check },
                ].map((s, index) => (
                  <div key={s.num} className="flex items-center flex-1">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                          step >= s.num
                            ? 'angel-gold-gradient text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        <s.icon className="w-6 h-6" />
                      </div>
                      <span className="text-sm mt-2">{s.label}</span>
                    </div>
                    {index < 2 && (
                      <div
                        className={`flex-1 h-1 mx-4 transition-colors ${
                          step > s.num ? 'bg-[#D4AF37]' : 'bg-gray-200'
                        }`}
                      ></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl p-6 angel-card-shadow"
              >
                <h3 className="mb-6">Shipping Information</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">First Name</label>
                      <input
                        type="text"
                        placeholder="Mohammed"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Last Name</label>
                      <input
                        type="text"
                        placeholder="Ahmed"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+964 770 123 4567"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Email Address</label>
                    <input
                      type="email"
                      placeholder="mohammed@example.com"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">City</label>
                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none">
                      <option>Baghdad</option>
                      <option>Basra</option>
                      <option>Mosul</option>
                      <option>Erbil</option>
                      <option>Sulaymaniyah</option>
                      <option>Najaf</option>
                      <option>Karbala</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Street Address</label>
                    <textarea
                      placeholder="Enter your full address"
                      rows={3}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-[#D4AF37]" />
                      <span className="text-sm">Save this address for future orders</span>
                    </label>
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full mt-6 py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl p-6 angel-card-shadow"
              >
                <h3 className="mb-6">Payment Method</h3>

                {/* Payment Options */}
                <div className="space-y-4 mb-6">
                  <label
                    className={`block p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#D4AF37] bg-amber-50'
                        : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#D4AF37]"
                      />
                      <CreditCard className="w-5 h-5" />
                      <span>Credit / Debit Card</span>
                    </div>
                  </label>

                  <label
                    className={`block p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-[#D4AF37] bg-amber-50'
                        : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#D4AF37]"
                      />
                      <MapPin className="w-5 h-5" />
                      <span>Cash on Delivery</span>
                    </div>
                  </label>
                </div>

                {/* Card Details */}
                {paymentMethod === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm mb-2">Card Number</label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Cardholder Name</label>
                      <input
                        type="text"
                        placeholder="Mohammed Ahmed"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-2">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-2">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
                  >
                    Review Order
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review Order */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Shipping Address */}
                <div className="bg-white rounded-2xl p-6 angel-card-shadow">
                  <h3 className="mb-4">Shipping Address</h3>
                  <div className="text-gray-700">
                    <p>Mohammed Ahmed</p>
                    <p>+964 770 123 4567</p>
                    <p>Baghdad, Al-Karrada District</p>
                    <p>Street 52, Building 14</p>
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="mt-4 text-[#D4AF37] text-sm hover:underline"
                  >
                    Edit Address
                  </button>
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-2xl p-6 angel-card-shadow">
                  <h3 className="mb-4">Payment Method</h3>
                  <p className="text-gray-700">
                    {paymentMethod === 'card' ? 'Credit/Debit Card' : 'Cash on Delivery'}
                  </p>
                  <button
                    onClick={() => setStep(2)}
                    className="mt-4 text-[#D4AF37] text-sm hover:underline"
                  >
                    Change Payment Method
                  </button>
                </div>

                {/* Place Order */}
                <div className="bg-white rounded-2xl p-6 angel-card-shadow">
                  <label className="flex items-start gap-3 mb-6 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      className="w-5 h-5 mt-1 accent-[#D4AF37]" 
                    />
                    <span className="text-sm text-gray-700">
                      I agree to the{' '}
                      <a href="#/terms" className="text-[#D4AF37] hover:underline">
                        Terms & Conditions
                      </a>{' '}
                      and{' '}
                      <a href="#/privacy" className="text-[#D4AF37] hover:underline">
                        Privacy Policy
                      </a>
                    </span>
                  </label>

                  <button 
                    onClick={handlePlaceOrderClick}
                    disabled={!agreeToTerms}
                    className={`w-full py-4 rounded-xl transition-all ${
                      agreeToTerms
                        ? 'angel-gold-gradient text-white hover:opacity-90'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Place Order - IQD {total.toLocaleString()}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 angel-card-shadow sticky top-24"
            >
              <h3 className="mb-6">Order Summary</h3>

              {/* Items */}
              <div className="space-y-4 mb-6 pb-6 border-b">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <div className="flex-1">
                      <p className="text-sm line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm">
                      IQD {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>IQD {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center">
                <span className="text-xl">Total</span>
                <span className="text-2xl text-[#D4AF37]">
                  IQD {total.toLocaleString()}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Order Confirmation Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowConfirmModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
            >
              {/* Header */}
              <div className="angel-gold-gradient p-6 text-white relative">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-8 h-8" />
                  </div>
                  <h2 className="text-white text-2xl mb-2">Confirm Your Order</h2>
                  <p className="text-white/90 text-sm">
                    Please review your order details before proceeding
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Order Items */}
                <div className="mb-6">
                  <h4 className="mb-3 text-gray-800">Order Items</h4>
                  <div className="space-y-3">
                    {orderItems.map((item) => (
                      <div key={item.id} className="flex justify-between items-start p-3 bg-gray-50 rounded-xl">
                        <div className="flex-1">
                          <p className="text-sm line-clamp-1">{item.name}</p>
                          <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <span className="text-sm text-[#D4AF37]">
                          IQD {(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="mb-6 p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border-2 border-[#D4AF37]/20">
                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="text-gray-800">IQD {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t-2 border-[#D4AF37]/30">
                    <div className="flex justify-between items-center">
                      <span className="text-lg">Total Amount</span>
                      <span className="text-2xl text-[#D4AF37]">
                        IQD {total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <CreditCard className="w-4 h-4" />
                    <span>Payment Method</span>
                  </div>
                  <p className="text-gray-800">
                    {paymentMethod === 'card' ? 'Credit/Debit Card' : 'Cash on Delivery'}
                  </p>
                </div>

                {/* Terms Confirmation */}
                <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-gray-700">
                      By confirming, you agree to our{' '}
                      <a href="#/terms" className="text-[#D4AF37] hover:underline">
                        Terms & Conditions
                      </a>{' '}
                      and{' '}
                      <a href="#/privacy" className="text-[#D4AF37] hover:underline">
                        Privacy Policy
                      </a>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowConfirmModal(false)}
                    className="flex-1 py-3 border-2 border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmOrder}
                    className="flex-1 py-3 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5" />
                    Confirm Order
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Animation Modal */}
      <AnimatePresence>
        {orderPlaced && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-md"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-12 h-12 text-green-600" />
              </motion.div>
              <h2 className="text-2xl mb-3">Order Placed Successfully!</h2>
              <p className="text-gray-600 mb-2">
                Your order has been confirmed and will be delivered soon.
              </p>
              <p className="text-sm text-[#D4AF37]">
                Order Total: IQD {total.toLocaleString()}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}