import { motion } from 'motion/react';
import { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  Tag,
  Image as ImageIcon,
  Settings,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Eye,
  ChevronRight,
  Search,
  Filter,
  Download,
  Plus,
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: 'IQD 45,250,000',
      change: '+12.5%',
      positive: true,
      color: 'bg-green-500',
    },
    {
      icon: ShoppingCart,
      label: 'Total Orders',
      value: '2,543',
      change: '+8.2%',
      positive: true,
      color: 'bg-blue-500',
    },
    {
      icon: Users,
      label: 'Total Customers',
      value: '1,248',
      change: '+15.3%',
      positive: true,
      color: 'bg-purple-500',
    },
    {
      icon: Package,
      label: 'Products',
      value: '356',
      change: '+5',
      positive: true,
      color: 'bg-orange-500',
    },
  ];

  const recentOrders = [
    {
      id: '#ORD-2543',
      customer: 'Mohammed Ahmed',
      products: 2,
      total: 334500,
      status: 'Delivered',
      date: '2025-11-26',
    },
    {
      id: '#ORD-2542',
      customer: 'Sarah Ali',
      products: 1,
      total: 245000,
      status: 'Processing',
      date: '2025-11-26',
    },
    {
      id: '#ORD-2541',
      customer: 'Ahmed Hassan',
      products: 3,
      total: 456700,
      status: 'Shipped',
      date: '2025-11-25',
    },
    {
      id: '#ORD-2540',
      customer: 'Fatima Ibrahim',
      products: 1,
      total: 89500,
      status: 'Pending',
      date: '2025-11-25',
    },
    {
      id: '#ORD-2539',
      customer: 'Omar Khalil',
      products: 2,
      total: 192400,
      status: 'Delivered',
      date: '2025-11-24',
    },
  ];

  const topProducts = [
    {
      id: 1,
      name: 'Premium Baby Stroller',
      image: '/images/products/stroller-1.jpg',
      sales: 145,
      revenue: 35525000,
      stock: 23,
    },
    {
      id: 2,
      name: 'Wooden Toy Set',
      image: '/images/products/toys-1.jpg',
      sales: 234,
      revenue: 20943000,
      stock: 67,
    },
    {
      id: 3,
      name: 'Baby Clothing',
      image: '/images/products/clothing-1.jpg',
      sales: 189,
      revenue: 12832100,
      stock: 156,
    },
  ];

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'orders', icon: ShoppingBag, label: 'Orders', badge: '12' },
    { id: 'products', icon: Package, label: 'Products' },
    { id: 'customers', icon: Users, label: 'Customers' },
    { id: 'coupons', icon: Tag, label: 'Coupons' },
    { id: 'banners', icon: ImageIcon, label: 'Banners' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700';
      case 'Processing':
        return 'bg-blue-100 text-blue-700';
      case 'Shipped':
        return 'bg-purple-100 text-purple-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--background-secondary)' }}>
      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="hidden lg:block w-72 bg-black text-white min-h-screen fixed left-0 top-0 z-40"
        >
          {/* Logo */}
          <div className="p-6 border-b border-gray-800">
            <h2 className="text-2xl">
              <span className="angel-gold-text-gradient">ANGEL</span> Admin
            </h2>
            <p className="text-sm text-gray-400 mt-1">Management Portal</p>
          </div>

          {/* Menu */}
          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === item.id
                        ? 'angel-gold-gradient text-white'
                        : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-72">
          {/* Top Bar */}
          <div className="border-b sticky top-0 z-30" style={{ backgroundColor: 'var(--header-bg)', borderColor: 'var(--border-color)' }}>
            <div className="px-8 py-4 flex items-center justify-between">
              <div>
                <h1 className="text-2xl">Welcome back, Admin</h1>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Here's what's happening with your store today</p>
              </div>
              <div className="flex items-center gap-4">
                <button className="px-6 py-2 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export Report
                </button>
                <div className="w-10 h-10 rounded-full angel-gold-gradient flex items-center justify-center text-white">
                  A
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          {activeTab === 'dashboard' && (
            <div className="p-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="rounded-2xl p-6 angel-card-shadow hover:angel-card-shadow-hover transition-shadow"
                    style={{ backgroundColor: 'var(--card-bg)' }}
                    replace_all
True
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${stat.color} bg-opacity-10 flex items-center justify-center`}>
                        <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
                      </div>
                      <span className={`text-sm px-2 py-1 rounded-full ${
                        stat.positive 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                    <h3 className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>{stat.label}</h3>
                    <p className="text-2xl">{stat.value}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Orders */}
                <div className="lg:col-span-2">
                  <div className="rounded-2xl p-6 angel-card-shadow" style={{ backgroundColor: 'var(--card-bg)' }}>
                    <div className="flex items-center justify-between mb-6">
                      <h3>Recent Orders</h3>
                      <button className="text-[#D4AF37] text-sm hover:underline flex items-center gap-1">
                        View All
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>Order ID</th>
                            <th className="text-left py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>Customer</th>
                            <th className="text-left py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>Products</th>
                            <th className="text-left py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>Total</th>
                            <th className="text-left py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>Status</th>
                            <th className="text-left py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>Date</th>
                            <th className="text-left py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentOrders.map((order) => (
                            <tr key={order.id} className="border-b hover:bg-gray-50 transition-colors">
                              <td className="py-4">
                                <span className="text-[#D4AF37]">{order.id}</span>
                              </td>
                              <td className="py-4">{order.customer}</td>
                              <td className="py-4">{order.products}</td>
                              <td className="py-4">IQD {order.total.toLocaleString()}</td>
                              <td className="py-4">
                                <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                                  {order.status}
                                </span>
                              </td>
                              <td className="py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>{order.date}</td>
                              <td className="py-4">
                                <button className="text-[#D4AF37] hover:underline text-sm flex items-center gap-1">
                                  <Eye className="w-4 h-4" />
                                  View
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Top Products */}
                <div>
                  <div className="rounded-2xl p-6 angel-card-shadow" style={{ backgroundColor: 'var(--card-bg)' }}>
                    <div className="flex items-center gap-2 mb-6">
                      <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
                      <h3>Top Products</h3>
                    </div>

                    <div className="space-y-4">
                      {topProducts.map((product, index) => (
                        <div key={product.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                          <div className="relative">
                            <ImageWithFallback
                              src={product.image}
                              alt={product.name}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="absolute -top-2 -left-2 w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center text-white text-xs">
                              {index + 1}
                            </div>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-sm mb-1 line-clamp-1">{product.name}</h5>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{product.sales} sales</p>
                            <p className="text-xs text-[#D4AF37] mt-1">
                              IQD {product.revenue.toLocaleString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Stock</p>
                            <p className="text-sm">{product.stock}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button className="w-full mt-4 py-3 border-2 border-[#D4AF37] text-[#D4AF37] rounded-xl hover:bg-[#D4AF37] hover:text-white transition-all">
                      View All Products
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Add New Product', icon: Package, color: 'blue' },
                  { label: 'Create Coupon', icon: Tag, color: 'green' },
                  { label: 'Upload Banner', icon: ImageIcon, color: 'purple' },
                  { label: 'View Analytics', icon: TrendingUp, color: 'orange' },
                ].map((action, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-2xl p-6 angel-card-shadow hover:angel-card-shadow-hover transition-all flex items-center gap-4"
                    style={{ backgroundColor: 'var(--card-bg)' }}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-${action.color}-500 bg-opacity-10 flex items-center justify-center`}>
                      <action.icon className={`w-6 h-6 text-${action.color}-500`} />
                    </div>
                    <span>{action.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="p-8">
              <div className="rounded-2xl p-6 angel-card-shadow" style={{ backgroundColor: 'var(--card-bg)' }}>
                <div className="flex items-center justify-between mb-6">
                  <h2>All Orders</h2>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search orders..."
                        className="pl-10 pr-4 py-2 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <button className="px-4 py-2 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-colors flex items-center gap-2">
                      <Filter className="w-4 h-4" />
                      Filter
                    </button>
                  </div>
                </div>

                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                  All orders management will be displayed here with advanced filtering and search capabilities.
                </p>
              </div>
            </div>
          )}

          {/* Other Tabs Placeholder */}
          {!['dashboard', 'orders'].includes(activeTab) && (
            <div className="p-8">
              <div className="rounded-2xl p-12 angel-card-shadow text-center" style={{ backgroundColor: 'var(--card-bg)' }}>
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="mb-2">
                  {menuItems.find(item => item.id === activeTab)?.label} Section
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  This section is under development. Full functionality will be available soon.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
