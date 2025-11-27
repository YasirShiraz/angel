import { motion } from 'motion/react';
import { RefreshCcw, PackageCheck, Clock, CheckCircle } from 'lucide-react';

export function RefundPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-green-900 to-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-6"
          >
            <RefreshCcw className="w-5 h-5" />
            <span>Returns & Refunds</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-4 text-white"
          >
            Refund Policy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-green-100"
          >
            Your satisfaction is our priority - hassle-free returns within 14 days
          </motion.p>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: '14-Day Return Window',
                description: 'Return unused items within 14 days of delivery',
                color: 'from-blue-500 to-blue-600',
              },
              {
                icon: PackageCheck,
                title: 'Original Packaging',
                description: 'Items must be in original, unopened packaging',
                color: 'from-green-500 to-green-600',
              },
              {
                icon: CheckCircle,
                title: 'Full Refund',
                description: 'Get your money back within 7-10 business days',
                color: 'from-purple-500 to-purple-600',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 angel-card-shadow text-center"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <h2>1. Return Eligibility</h2>
            <p>
              We want you to be completely satisfied with your purchase. If you're not happy with your order, we accept returns within 14 days of delivery, subject to the following conditions:
            </p>
            <ul>
              <li>Items must be unused, unworn, and in the same condition as received</li>
              <li>Items must be in original packaging with all tags attached</li>
              <li>Items must be accompanied by the original receipt or proof of purchase</li>
            </ul>

            <h3>Non-Returnable Items</h3>
            <p>
              For health and hygiene reasons, the following items cannot be returned:
            </p>
            <ul>
              <li>Baby care products (diapers, wipes, creams, etc.)</li>
              <li>Feeding bottles and nipples (if packaging is opened)</li>
              <li>Underwear and intimate apparel</li>
              <li>Personal care items</li>
              <li>Items marked as "Final Sale" or "Non-Returnable"</li>
              <li>Gift cards</li>
            </ul>

            <h2>2. How to Return</h2>
            <p>
              Follow these simple steps to return your item:
            </p>
            <ol>
              <li><strong>Contact Us:</strong> Email support@angelbaby.iq or call +964 770 123 4567 within 14 days of receiving your order</li>
              <li><strong>Provide Details:</strong> Include your order number, item(s) you wish to return, and reason for return</li>
              <li><strong>Get Approval:</strong> Wait for our customer service team to approve your return request</li>
              <li><strong>Schedule Pickup:</strong> We'll arrange a free pickup from your location (within Baghdad) or provide return shipping instructions</li>
              <li><strong>Pack Securely:</strong> Pack the item(s) in original packaging</li>
            </ol>

            <h2>3. Refund Process</h2>
            <h3>Inspection</h3>
            <p>
              Once we receive your returned item, our team will inspect it to ensure it meets our return policy conditions. This process typically takes 2-3 business days.
            </p>

            <h3>Refund Approval</h3>
            <p>
              If your return is approved, we'll process your refund to your original payment method within 7-10 business days.
            </p>

            <h3>Refund Methods</h3>
            <ul>
              <li><strong>Credit/Debit Card:</strong> Refunded to the original card within 7-10 business days</li>
              <li><strong>Cash on Delivery:</strong> Refunded via bank transfer or store credit (your choice)</li>
              <li><strong>Mobile Wallet:</strong> Refunded to the original wallet within 3-5 business days</li>
            </ul>

            <h2>4. Exchanges</h2>
            <p>
              We currently do not offer direct exchanges. If you'd like a different size, color, or item, please:
            </p>
            <ol>
              <li>Return the original item following our return process</li>
              <li>Place a new order for your desired item</li>
            </ol>
            <p>
              This ensures you get the item you want as quickly as possible.
            </p>

            <h2>5. Damaged or Defective Items</h2>
            <p>
              If you receive a damaged or defective item:
            </p>
            <ul>
              <li>Contact us immediately (within 48 hours of delivery)</li>
              <li>Provide photos of the damaged/defective item</li>
              <li>We'll arrange immediate replacement or full refund</li>
              <li>No return shipping costs for damaged/defective items</li>
            </ul>

            <h2>6. Wrong Item Received</h2>
            <p>
              If you receive the wrong item:
            </p>
            <ul>
              <li>Contact us within 48 hours of delivery</li>
              <li>We'll arrange free pickup of the wrong item</li>
              <li>We'll send you the correct item at no extra cost</li>
              <li>Or receive a full refund if the correct item is unavailable</li>
            </ul>

            <h2>7. Return Shipping</h2>
            <h3>Free Pickup (Baghdad)</h3>
            <p>
              For customers in Baghdad, we offer free pickup service for returns. We'll schedule a convenient time to collect the item from your location.
            </p>

            <h3>Other Locations</h3>
            <p>
              For customers outside Baghdad, return shipping costs will be deducted from your refund unless the item is damaged, defective, or we sent the wrong item.
            </p>

            <h2>8. Late or Missing Refunds</h2>
            <p>
              If you haven't received your refund after 10 business days:
            </p>
            <ol>
              <li>Check your bank account or payment method again</li>
              <li>Contact your bank or payment provider (processing times vary)</li>
              <li>If you've done both and still haven't received your refund, contact us at support@angelbaby.iq</li>
            </ol>

            <h2>9. Sale Items</h2>
            <p>
              Sale items can be returned following the same policy, except for items specifically marked as "Final Sale" or "Non-Returnable."
            </p>

            <h2>10. Contact Us</h2>
            <p>
              For any questions about returns or refunds:
            </p>
            <ul>
              <li>Email: support@angelbaby.iq</li>
              <li>Phone: +964 770 123 4567</li>
              <li>WhatsApp: +964 770 123 4567</li>
              <li>Hours: Saturday-Thursday, 9 AM - 8 PM (Iraq Time)</li>
            </ul>

            <div className="bg-green-50 rounded-2xl p-6 mt-8">
              <h3 className="mt-0">Our Promise</h3>
              <p className="mb-0">
                At Angel, customer satisfaction is our top priority. We're committed to making your return experience as smooth and hassle-free as possible. If you have any concerns, our support team is always here to help.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="mb-4">Need to Return Something?</h3>
          <p className="text-gray-600 mb-8">
            Our customer service team is ready to assist you
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#/contact"
              className="inline-flex items-center gap-2 px-8 py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-all shadow-lg"
            >
              Contact Support
            </a>
            <a
              href="#/faq"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-all"
            >
              View FAQs
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
