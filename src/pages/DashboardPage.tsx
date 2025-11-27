import { motion } from 'motion/react';
import { useState } from 'react';
import {
  User,
  Package,
  Heart,
  MapPin,
  LogOut,
  Settings,
  CreditCard,
  Clock,
  CheckCircle,
  Truck,
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useAuth } from '../hooks/useAuth';
import { PaymentMethodModal, PaymentMethod } from '../components/PaymentMethodModal';
import { toast } from 'sonner';

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState('orders');
  const { user, logout } = useAuth();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [editingPaymentMethod, setEditingPaymentMethod] = useState<PaymentMethod | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      cardNumber: '4532 1234 5678 4567',
      cardholderName: 'MOHAMMED AHMED',
      expiryDate: '12/26',
      cvv: '123',
      isDefault: true,
      cardType: 'visa',
    },
  ]);

  const tabs = [
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'payment', label: 'Payment Methods', icon: CreditCard },
  ];

  const orders = [
    {
      id: 'ORD-2025-001',
      date: '25 Nov 2025',
      status: 'delivered',
      total: 424000,
      items: 3,
      image: 'https://images.unsplash.com/photo-1609900179719-3cce93036645?w=200',
    },
    {
      id: 'ORD-2025-002',
      date: '20 Nov 2025',
      status: 'shipping',
      total: 156000,
      items: 2,
      image: 'https://images.unsplash.com/photo-1758687126192-98f54f4b747f?w=200',
    },
    {
      id: 'ORD-2025-003',
      date: '15 Nov 2025',
      status: 'processing',
      total: 289000,
      items: 1,
      image: 'https://images.unsplash.com/photo-1739047596014-d921ce553f1c?w=200',
    },
  ];

  const wishlistItems = [
    {
      id: '1',
      name: 'Premium Baby Stroller',
      price: 245000,
      image: 'https://images.unsplash.com/photo-1609900179719-3cce93036645?w=200',
      inStock: true,
    },
    {
      id: '2',
      name: 'Wooden Toy Set',
      price: 89500,
      image: 'https://images.unsplash.com/photo-1758687126192-98f54f4b747f?w=200',
      inStock: true,
    },
    {
      id: '3',
      name: 'Baby Clothing Set',
      price: 67900,
      image: 'https://images.unsplash.com/photo-1739047596014-d921ce553f1c?w=200',
      inStock: false,
    },
  ];

  const addresses = [
    {
      id: '1',
      type: 'Home',
      name: 'Mohammed Ahmed',
      phone: '+964 770 123 4567',
      address: 'Baghdad, Al-Karrada District, Street 52, Building 14',
      isDefault: true,
    },
    {
      id: '2',
      type: 'Work',
      name: 'Mohammed Ahmed',
      phone: '+964 770 123 4567',
      address: 'Baghdad, Al-Mansour, Street 14, Floor 3',
      isDefault: false,
    },
  ];

  const handleSavePaymentMethod = (method: PaymentMethod) => {
    if (editingPaymentMethod) {
      // Update existing method
      setPaymentMethods(prev =>
        prev.map(m => (m.id === method.id ? method : { ...m, isDefault: method.isDefault ? false : m.isDefault }))
      );
    } else {
      // Add new method
      setPaymentMethods(prev => {
        const updated = method.isDefault ? prev.map(m => ({ ...m, isDefault: false })) : prev;
        return [...updated, method];
      });
    }
    setEditingPaymentMethod(null);
  };

  const handleEditPaymentMethod = (method: PaymentMethod) => {
    setEditingPaymentMethod(method);
    setIsPaymentModalOpen(true);
  };

  const handleRemovePaymentMethod = (id: string) => {
    setPaymentMethods(prev => prev.filter(m => m.id !== id));
    toast.success('Payment method removed');
  };

  const handleSetDefaultPaymentMethod = (id: string) => {
    setPaymentMethods(prev =>
      prev.map(m => ({ ...m, isDefault: m.id === id }))
    );
    toast.success('Default payment method updated');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'shipping':
        return <Truck className="w-5 h-5 text-blue-600" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-amber-600" />;
      default:
        return <Package className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'shipping':
        return 'bg-blue-100 text-blue-700';
      case 'processing':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="mb-2">
              My <span className="text-[#D4AF37]">Dashboard</span>
            </h1>
            <p className="text-gray-600">Manage your account and orders</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 angel-card-shadow sticky top-24"
            >
              {/* Profile */}
              <div className="text-center pb-6 border-b mb-6">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#D4AF37] to-[#F4D03F] rounded-full flex items-center justify-center text-white text-2xl">
                  {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                </div>
                <h4 className="mb-1">{user?.name || 'User'}</h4>
                <p className="text-sm text-gray-600">{user?.email || 'user@example.com'}</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === tab.id
                        ? 'angel-gold-gradient text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}

                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-100 text-gray-700 transition-colors">
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </button>

                <button
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors"
                  onClick={logout}
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </nav>
            </motion.div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* My Orders */}
            {activeTab === 'orders' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="mb-6">My Orders</h3>
                {orders.map((order) => (
                  <div key={order.id} className="bg-white rounded-2xl p-6 angel-card-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h5 className="mb-1">{order.id}</h5>
                        <p className="text-sm text-gray-600">{order.date}</p>
                      </div>
                      <div
                        className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {getStatusIcon(order.status)}
                        <span className="capitalize">{order.status}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={order.image}
                          alt="Order"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-600">{order.items} items</p>
                        <p className="text-xl text-[#D4AF37]">
                          IQD {order.total.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button className="flex-1 py-3 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors">
                        View Details
                      </button>
                      <button className="flex-1 py-3 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity">
                        Track Order
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Wishlist */}
            {activeTab === 'wishlist' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="mb-6">My Wishlist</h3>
                {wishlistItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl p-6 angel-card-shadow">
                    <div className="flex gap-6">
                      <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h5 className="mb-2">{item.name}</h5>
                        <p className="text-xl text-[#D4AF37] mb-2">
                          IQD {item.price.toLocaleString()}
                        </p>
                        <p
                          className={`text-sm ${
                            item.inStock ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          {item.inStock ? '✓ In Stock' : '✕ Out of Stock'}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button className="px-6 py-3 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity">
                          Add to Cart
                        </button>
                        <button className="px-6 py-3 border-2 border-red-300 text-red-600 rounded-xl hover:border-red-500 transition-colors">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Profile */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 angel-card-shadow"
              >
                <h3 className="mb-6">Profile Information</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm mb-2">First Name</label>
                      <input
                        type="text"
                        defaultValue="Mohammed"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Ahmed"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="mohammed@example.com"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue="+964 770 123 4567"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none bg-white"
                    />
                  </div>

                  <button className="w-full py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity">
                    Save Changes
                  </button>
                </form>
              </motion.div>
            )}

            {/* Addresses */}
            {activeTab === 'addresses' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3>Saved Addresses</h3>
                  <button className="px-6 py-3 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity">
                    Add New Address
                  </button>
                </div>

                {addresses.map((address) => (
                  <div key={address.id} className="bg-white rounded-2xl p-6 angel-card-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h5>{address.type}</h5>
                          {address.isDefault && (
                            <span className="px-2 py-1 bg-[#D4AF37] text-white text-xs rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="mb-1">{address.name}</p>
                        <p className="text-gray-600">{address.phone}</p>
                        <p className="text-gray-600">{address.address}</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button className="px-6 py-2 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors">
                        Edit
                      </button>
                      {!address.isDefault && (
                        <button className="px-6 py-2 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors">
                          Set as Default
                        </button>
                      )}
                      <button className="px-6 py-2 border-2 border-red-300 text-red-600 rounded-xl hover:border-red-500 transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Payment Methods */}
            {activeTab === 'payment' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 angel-card-shadow"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3>Payment Methods</h3>
                  <button 
                    onClick={() => {
                      setEditingPaymentMethod(null);
                      setIsPaymentModalOpen(true);
                    }}
                    className="px-6 py-3 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
                  >
                    Add Card
                  </button>
                </div>

                {paymentMethods.length === 0 ? (
                  <div className="text-center py-12">
                    <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No payment methods added yet</p>
                    <button 
                      onClick={() => setIsPaymentModalOpen(true)}
                      className="px-6 py-3 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
                    >
                      Add Your First Card
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {paymentMethods.map((method) => {
                      const maskedNumber = method.cardNumber.slice(-4);
                      return (
                        <div key={method.id} className="p-6 border-2 border-gray-300 rounded-xl">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-4">
                              <CreditCard className="w-8 h-8 text-[#D4AF37]" />
                              <div>
                                <p>•••• •••• •••• {maskedNumber}</p>
                                <p className="text-sm text-gray-600">Expires {method.expiryDate}</p>
                              </div>
                            </div>
                            {method.isDefault && (
                              <span className="px-3 py-1 bg-[#D4AF37] text-white text-xs rounded-full">
                                Default
                              </span>
                            )}
                          </div>
                          <div className="flex gap-3">
                            <button 
                              onClick={() => handleEditPaymentMethod(method)}
                              className="px-6 py-2 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors"
                            >
                              Edit
                            </button>
                            {!method.isDefault && (
                              <button 
                                onClick={() => handleSetDefaultPaymentMethod(method.id)}
                                className="px-6 py-2 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors"
                              >
                                Set as Default
                              </button>
                            )}
                            <button 
                              onClick={() => handleRemovePaymentMethod(method.id)}
                              className="px-6 py-2 border-2 border-red-300 text-red-600 rounded-xl hover:border-red-500 transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Method Modal */}
      <PaymentMethodModal
        isOpen={isPaymentModalOpen}
        onClose={() => {
          setIsPaymentModalOpen(false);
          setEditingPaymentMethod(null);
        }}
        onSave={handleSavePaymentMethod}
        editingMethod={editingPaymentMethod}
      />
    </div>
  );
}