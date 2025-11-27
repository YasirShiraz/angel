import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentMethodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (method: PaymentMethod) => void;
  editingMethod?: PaymentMethod | null;
}

export interface PaymentMethod {
  id: string;
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  isDefault: boolean;
  cardType: 'visa' | 'mastercard' | 'amex';
}

export function PaymentMethodModal({ isOpen, onClose, onSave, editingMethod }: PaymentMethodModalProps) {
  const [formData, setFormData] = useState<Partial<PaymentMethod>>(
    editingMethod || {
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: '',
      isDefault: false,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.cardNumber || !formData.cardholderName || !formData.expiryDate || !formData.cvv) {
      toast.error('Please fill all fields');
      return;
    }

    // Validate card number (basic check)
    if (formData.cardNumber.replace(/\s/g, '').length < 13) {
      toast.error('Invalid card number');
      return;
    }

    // Validate expiry date
    const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!expiryRegex.test(formData.expiryDate)) {
      toast.error('Invalid expiry date (MM/YY)');
      return;
    }

    // Validate CVV
    if (formData.cvv.length < 3 || formData.cvv.length > 4) {
      toast.error('Invalid CVV');
      return;
    }

    // Detect card type
    const cardNumber = formData.cardNumber.replace(/\s/g, '');
    let cardType: 'visa' | 'mastercard' | 'amex' = 'visa';
    if (cardNumber.startsWith('4')) cardType = 'visa';
    else if (cardNumber.startsWith('5')) cardType = 'mastercard';
    else if (cardNumber.startsWith('3')) cardType = 'amex';

    const newMethod: PaymentMethod = {
      id: editingMethod?.id || Date.now().toString(),
      cardNumber: formData.cardNumber,
      cardholderName: formData.cardholderName,
      expiryDate: formData.expiryDate,
      cvv: formData.cvv,
      isDefault: formData.isDefault || false,
      cardType,
    };

    onSave(newMethod);
    toast.success(editingMethod ? 'Card updated successfully!' : 'Card added successfully!');
    onClose();
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 border border-gray-200">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-gray-900">
                  {editingMethod ? 'Edit Card' : 'Add New Card'}
                </h3>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Card Number */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Card Number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.cardNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })
                      }
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none bg-white text-gray-900"
                    />
                    <CreditCard className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                  </div>
                </div>

                {/* Cardholder Name */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    value={formData.cardholderName}
                    onChange={(e) =>
                      setFormData({ ...formData, cardholderName: e.target.value.toUpperCase() })
                    }
                    placeholder="JOHN DOE"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none bg-white text-gray-900"
                  />
                </div>

                {/* Expiry & CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      value={formData.expiryDate}
                      onChange={(e) =>
                        setFormData({ ...formData, expiryDate: formatExpiryDate(e.target.value) })
                      }
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none bg-white text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">CVV</label>
                    <input
                      type="text"
                      value={formData.cvv}
                      onChange={(e) =>
                        setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, '') })
                      }
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none bg-white text-gray-900"
                    />
                  </div>
                </div>

                {/* Set as Default */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isDefault}
                    onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                    className="w-5 h-5 accent-[#D4AF37]"
                  />
                  <span className="text-gray-700">Set as default payment method</span>
                </label>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors text-gray-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
                  >
                    {editingMethod ? 'Update Card' : 'Add Card'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
