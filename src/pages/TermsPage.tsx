import { motion } from 'motion/react';
import { FileText, Shield, AlertCircle } from 'lucide-react';

export function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-6"
          >
            <FileText className="w-5 h-5" />
            <span>Legal Document</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-4 text-white"
          >
            Terms & Conditions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300"
          >
            Last updated: November 26, 2025
          </motion.p>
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
            {/* Welcome */}
            <div className="bg-amber-50 rounded-2xl p-8 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-xl flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="mt-0 mb-2">Welcome to Angel</h3>
                  <p className="mb-0 text-gray-700">
                    Please read these terms and conditions carefully before using our website and services.
                    By accessing or using Angel's website, you agree to be bound by these Terms & Conditions.
                  </p>
                </div>
              </div>
            </div>

            {/* 1. General Terms */}
            <h2>1. General Terms</h2>
            <p>
              By accessing and placing an order with Angel, you confirm that you are in agreement with and bound by the terms and conditions contained in the Terms & Conditions outlined below. These terms apply to the entire website and any email or other type of communication between you and Angel.
            </p>
            <p>
              Under no circumstances shall Angel team be liable for any direct, indirect, special, incidental or consequential damages, including, but not limited to, loss of data or profit, arising out of the use, or the inability to use, the materials on this site, even if Angel team or an authorized representative has been advised of the possibility of such damages.
            </p>

            {/* 2. Products & Services */}
            <h2>2. Products & Services</h2>
            <p>
              All products and services are subject to availability. We reserve the right to discontinue any product at any time. Prices for our products are subject to change without notice.
            </p>
            <ul>
              <li>Product images are for illustrative purposes only and may differ from the actual product</li>
              <li>We reserve the right to limit the quantities of any products or services we offer</li>
              <li>Product descriptions and prices are subject to change without prior notice</li>
              <li>We do not warrant that product descriptions or pricing are accurate, complete, reliable, or error-free</li>
            </ul>

            {/* 3. Accuracy of Information */}
            <h2>3. Accuracy of Information</h2>
            <p>
              We are not responsible if information made available on this site is not accurate, complete or current. The material on this site is provided for general information only and should not be relied upon or used as the sole basis for making decisions without consulting primary, more accurate, more complete or more timely sources of information.
            </p>

            {/* 4. Order Acceptance */}
            <h2>4. Order Acceptance</h2>
            <p>
              Your receipt of an electronic or other form of order confirmation does not signify our acceptance of your order, nor does it constitute confirmation of our offer to sell. Angel reserves the right to accept or decline your order for any reason at any time after receipt of your order.
            </p>

            {/* 5. Pricing & Payment */}
            <h2>5. Pricing & Payment</h2>
            <p>
              All prices are displayed in Iraqi Dinar (IQD) and are inclusive of applicable taxes. We accept various payment methods including:
            </p>
            <ul>
              <li>Cash on Delivery (COD)</li>
              <li>Credit/Debit Cards (Visa, Mastercard)</li>
              <li>Mobile Wallets</li>
            </ul>
            <p>
              We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order.
            </p>

            {/* 6. Shipping & Delivery */}
            <h2>6. Shipping & Delivery</h2>
            <p>
              We deliver to all major cities in Iraq. Delivery times vary based on your location:
            </p>
            <ul>
              <li>Baghdad: 1-2 business days</li>
              <li>Other major cities: 2-4 business days</li>
              <li>Remote areas: 4-7 business days</li>
            </ul>
            <p>
              Free shipping is available on orders over IQD 100,000. Delivery times are estimates and not guaranteed.
            </p>

            {/* 7. Returns & Refunds */}
            <h2>7. Returns & Refunds</h2>
            <p>
              We accept returns within 14 days of delivery for unused items in original packaging. Baby care products and opened items cannot be returned for hygiene reasons. Please refer to our Refund Policy for detailed information.
            </p>

            {/* 8. User Accounts */}
            <h2>8. User Accounts</h2>
            <p>
              When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding your password and for any activities under your account.
            </p>

            {/* 9. Prohibited Uses */}
            <h2>9. Prohibited Uses</h2>
            <p>
              In addition to other prohibitions as set forth in the Terms & Conditions, you are prohibited from using the site or its content:
            </p>
            <ul>
              <li>For any unlawful purpose</li>
              <li>To solicit others to perform or participate in any unlawful acts</li>
              <li>To violate any international, federal, provincial or state regulations, rules, laws, or local ordinances</li>
              <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
              <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
            </ul>

            {/* 10. Intellectual Property */}
            <h2>10. Intellectual Property</h2>
            <p>
              The Service and its original content, features and functionality are and will remain the exclusive property of Angel and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Angel.
            </p>

            {/* 11. Limitation of Liability */}
            <h2>11. Limitation of Liability</h2>
            <p>
              In no event shall Angel, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
            </p>

            {/* 12. Governing Law */}
            <h2>12. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of Iraq, without regard to its conflict of law provisions.
            </p>

            {/* 13. Changes to Terms */}
            <h2>13. Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.
            </p>

            {/* 14. Contact Us */}
            <h2>14. Contact Us</h2>
            <p>
              If you have any questions about these Terms & Conditions, please contact us:
            </p>
            <ul>
              <li>Email: legal@angelbaby.iq</li>
              <li>Phone: +964 770 123 4567</li>
              <li>Address: Angel Store, Baghdad, Iraq</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="mb-4">Ready to Shop?</h3>
          <p className="text-gray-600 mb-8">
            Start exploring our premium collection of baby products
          </p>
          <a
            href="#/shop"
            className="inline-flex items-center gap-2 px-8 py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-all shadow-lg"
          >
            Browse Products
          </a>
        </div>
      </section>
    </div>
  );
}
