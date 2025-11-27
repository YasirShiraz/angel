import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus, HelpCircle, MessageCircle, Mail, Phone } from 'lucide-react';

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: 'Orders & Shipping',
      icon: '📦',
      questions: [
        {
          question: 'How long does shipping take?',
          answer: 'Standard delivery within Baghdad takes 1-2 business days. For other Iraqi cities, delivery takes 2-4 business days. Express delivery options are available for faster shipping.',
        },
        {
          question: 'Do you offer free shipping?',
          answer: 'Yes! We offer free shipping on all orders over IQD 100,000. For orders below this amount, standard shipping fees apply based on your location.',
        },
        {
          question: 'Can I track my order?',
          answer: 'Absolutely! Once your order ships, you\'ll receive a tracking number via SMS and email. You can also track your order status in your account dashboard.',
        },
        {
          question: 'What areas do you deliver to?',
          answer: 'We deliver to all major cities in Iraq including Baghdad, Basra, Erbil, Mosul, Sulaymaniyah, Najaf, and Karbala. Contact us for delivery to other areas.',
        },
      ],
    },
    {
      category: 'Returns & Refunds',
      icon: '↩️',
      questions: [
        {
          question: 'What is your return policy?',
          answer: 'We offer a 14-day return policy for unused items in original packaging. Baby care products and opened items cannot be returned for hygiene reasons.',
        },
        {
          question: 'How do I return a product?',
          answer: 'Contact our customer service team within 14 days of delivery. We\'ll arrange a pickup and process your refund within 7-10 business days after receiving the item.',
        },
        {
          question: 'When will I get my refund?',
          answer: 'Refunds are processed within 7-10 business days after we receive your returned item. The amount will be credited to your original payment method.',
        },
      ],
    },
    {
      category: 'Payment',
      icon: '💳',
      questions: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept Cash on Delivery (COD), credit/debit cards (Visa, Mastercard), and mobile wallets. All online payments are secured with SSL encryption.',
        },
        {
          question: 'Is Cash on Delivery available?',
          answer: 'Yes! COD is available for all orders across Iraq. Simply select this option at checkout and pay when your order arrives.',
        },
        {
          question: 'Are my payment details secure?',
          answer: 'Absolutely. We use industry-standard SSL encryption and never store your complete card details. All transactions are processed through secure payment gateways.',
        },
      ],
    },
    {
      category: 'Products',
      icon: '🛍️',
      questions: [
        {
          question: 'Are your products authentic?',
          answer: 'Yes, all our products are 100% authentic and sourced directly from authorized distributors. We guarantee genuine products with international certifications.',
        },
        {
          question: 'Do you test products for safety?',
          answer: 'All our baby products meet international safety standards and are rigorously tested. We only stock items certified safe for babies and children.',
        },
        {
          question: 'Can I see products before buying?',
          answer: 'While we\'re primarily online, you can visit our showroom in Baghdad. Contact us to schedule a visit or request detailed product photos.',
        },
      ],
    },
    {
      category: 'Account & Orders',
      icon: '👤',
      questions: [
        {
          question: 'Do I need an account to shop?',
          answer: 'No, you can checkout as a guest. However, creating an account lets you track orders, save addresses, manage wishlists, and enjoy faster checkout.',
        },
        {
          question: 'How can I cancel my order?',
          answer: 'You can cancel your order within 2 hours of placement through your account dashboard or by contacting customer service immediately.',
        },
        {
          question: 'Can I modify my order after placing it?',
          answer: 'Order modifications are possible within 2 hours of placement. Contact our support team immediately with your order number and requested changes.',
        },
      ],
    },
  ];

  const allQuestions = faqs.flatMap((category, categoryIndex) =>
    category.questions.map((q, qIndex) => ({
      ...q,
      category: category.category,
      icon: category.icon,
      globalIndex: faqs.slice(0, categoryIndex).reduce((sum, cat) => sum + cat.questions.length, 0) + qIndex,
    }))
  );

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-amber-50 via-white to-orange-50 overflow-hidden">
        <div className="absolute inset-0 bg-diagonal-lines opacity-50" />
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full mb-6 angel-card-shadow"
          >
            <HelpCircle className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-[#D4AF37]">Help Center</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            How Can We <span className="angel-gold-text-gradient">Help You?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
          >
            Find answers to frequently asked questions about shopping at Angel
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                className="w-full px-6 py-4 pr-12 border-2 border-gray-300 rounded-2xl focus:border-[#D4AF37] focus:outline-none text-lg"
              />
              <HelpCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-12">
            {faqs.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{category.icon}</span>
                  <h3>{category.category}</h3>
                </div>

                <div className="space-y-4">
                  {category.questions.map((item, qIndex) => {
                    const globalIndex = faqs
                      .slice(0, categoryIndex)
                      .reduce((sum, cat) => sum + cat.questions.length, 0) + qIndex;
                    const isOpen = openIndex === globalIndex;

                    return (
                      <motion.div
                        key={qIndex}
                        className="bg-white rounded-2xl angel-card-shadow overflow-hidden"
                      >
                        <button
                          onClick={() => toggleQuestion(globalIndex)}
                          className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="pr-4">{item.question}</span>
                          <div className="w-8 h-8 rounded-full bg-[#D4AF37] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                            {isOpen ? (
                              <Minus className="w-5 h-5 text-[#D4AF37]" />
                            ) : (
                              <Plus className="w-5 h-5 text-[#D4AF37]" />
                            )}
                          </div>
                        </button>

                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="px-6 pb-5 text-gray-700 leading-relaxed border-t">
                                <div className="pt-5">{item.answer}</div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4">
              Still Have <span className="angel-gold-text-gradient">Questions?</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our customer support team is here to help you 24/7
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: MessageCircle,
                title: 'Live Chat',
                description: 'Chat with our support team',
                action: 'Start Chat',
                color: 'from-green-500 to-green-600',
              },
              {
                icon: Mail,
                title: 'Email Us',
                description: 'support@angelbaby.iq',
                action: 'Send Email',
                color: 'from-blue-500 to-blue-600',
              },
              {
                icon: Phone,
                title: 'Call Us',
                description: '+964 770 123 4567',
                action: 'Call Now',
                color: 'from-purple-500 to-purple-600',
              },
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 angel-card-shadow hover:angel-card-shadow-hover transition-all text-center group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${contact.color} flex items-center justify-center mx-auto mb-4`}>
                  <contact.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="mb-2">{contact.title}</h4>
                <p className="text-gray-600 mb-4">{contact.description}</p>
                <button className="text-[#D4AF37] hover:underline">{contact.action}</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}