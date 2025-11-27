import { motion } from 'motion/react';
import { Shield, Lock, Eye, Database } from 'lucide-react';

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-6"
          >
            <Shield className="w-5 h-5" />
            <span>Your Privacy Matters</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-4 text-white"
          >
            Privacy Policy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-blue-100"
          >
            How we collect, use, and protect your personal information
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
            {/* Introduction */}
            <div className="bg-blue-50 rounded-2xl p-8 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="mt-0 mb-2">Your Data is Safe</h3>
                  <p className="mb-0 text-gray-700">
                    Angel is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                  </p>
                </div>
              </div>
            </div>

            <h2>1. Information We Collect</h2>
            <h3>Personal Data</h3>
            <p>
              While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. This may include:
            </p>
            <ul>
              <li>Name and contact information (email, phone number)</li>
              <li>Delivery address</li>
              <li>Payment information (processed securely through payment gateways)</li>
              <li>Order history and preferences</li>
              <li>Account credentials</li>
            </ul>

            <h3>Usage Data</h3>
            <p>
              We may also collect information about how the Service is accessed and used. This Usage Data may include:
            </p>
            <ul>
              <li>Your computer's Internet Protocol address (IP address)</li>
              <li>Browser type and version</li>
              <li>Pages you visit on our site</li>
              <li>Time and date of your visit</li>
              <li>Time spent on pages</li>
              <li>Device identifiers</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>
              We use the collected data for various purposes:
            </p>
            <ul>
              <li>To process and fulfill your orders</li>
              <li>To communicate with you about your orders and account</li>
              <li>To provide customer support</li>
              <li>To improve our website and services</li>
              <li>To send you marketing communications (with your consent)</li>
              <li>To detect and prevent fraud</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2>3. How We Share Your Information</h2>
            <p>
              We do not sell your personal data. We may share your information with:
            </p>
            <ul>
              <li><strong>Service Providers:</strong> Payment processors, shipping companies, and other service providers who help us operate our business</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with any merger, sale of company assets, or acquisition</li>
            </ul>

            <h2>4. Data Security</h2>
            <p>
              The security of your data is important to us. We implement appropriate technical and organizational measures to protect your personal information:
            </p>
            <ul>
              <li>SSL encryption for all data transmission</li>
              <li>Secure payment processing through certified payment gateways</li>
              <li>Regular security audits and updates</li>
              <li>Restricted access to personal data</li>
              <li>Employee training on data protection</li>
            </ul>
            <p>
              However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2>5. Your Data Rights</h2>
            <p>
              You have certain rights regarding your personal information:
            </p>
            <ul>
              <li><strong>Access:</strong> Request copies of your personal data</li>
              <li><strong>Correction:</strong> Request correction of inaccurate data</li>
              <li><strong>Deletion:</strong> Request deletion of your data</li>
              <li><strong>Objection:</strong> Object to processing of your data</li>
              <li><strong>Portability:</strong> Request transfer of your data</li>
              <li><strong>Withdrawal:</strong> Withdraw consent at any time</li>
            </ul>

            <h2>6. Cookies and Tracking</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our Service:
            </p>
            <ul>
              <li><strong>Essential Cookies:</strong> Required for the website to function</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
              <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
            </ul>
            <p>
              You can control cookies through your browser settings.
            </p>

            <h2>7. Children's Privacy</h2>
            <p>
              While our products are for children, our Service is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal data, please contact us.
            </p>

            <h2>8. Third-Party Links</h2>
            <p>
              Our Service may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.
            </p>

            <h2>9. International Data Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries other than Iraq. We ensure appropriate safeguards are in place to protect your data in accordance with this Privacy Policy.
            </p>

            <h2>10. Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>

            <h2>11. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul>
              <li>Email: privacy@angelbaby.iq</li>
              <li>Phone: +964 770 123 4567</li>
              <li>Address: Angel Store, Baghdad, Iraq</li>
            </ul>

            <p className="text-sm text-gray-600 mt-8">
              <strong>Last updated:</strong> November 26, 2025
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
