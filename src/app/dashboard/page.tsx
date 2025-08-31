'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, Package, ShoppingCart, BarChart, Settings, Share, Home, Users, Bell, Copy } from 'lucide-react';
import { Sidebar } from '@/components/ui/sidebar';
import { StatCard } from '@/components/ui/stat-card';
import { AnimatedCard } from '@/components/ui/animated-card';
import { AnimatedButton } from '@/components/ui/animated-button';
import { GradientText } from '@/components/ui/gradient-text';
import { ProductCardSkeleton } from '@/components/ui/loading-skeleton';

const sidebarItems = [
  { icon: Home, label: 'Overview', href: '/dashboard' },
  { icon: Package, label: 'Products', href: '/dashboard/products', count: 12 },
  { icon: ShoppingCart, label: 'Orders', href: '/dashboard/orders', count: 45 },
  { icon: BarChart, label: 'Analytics', href: '/dashboard/analytics' },
  { icon: Users, label: 'Customers', href: '/dashboard/customers' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('products');
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://snaporder.com/shop/your-business');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar items={sidebarItems} />

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <motion.header
            className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-40"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="px-6 py-4">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-sora font-bold text-gray-900">
                    Dashboard
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Welcome back, <GradientText gradient="indigo-violet">Business Owner</GradientText>
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <motion.button
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Bell className="w-5 h-5" />
                  </motion.button>
                  <div className="w-8 h-8 gradient-indigo-violet rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">BO</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.header>

          <div className="p-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard
                title="Total Products"
                value="12"
                change="+2 this week"
                changeType="positive"
                icon={<Package className="w-6 h-6 text-indigo-600" />}
                delay={0.1}
              />
              <StatCard
                title="Total Orders"
                value="45"
                change="+8 today"
                changeType="positive"
                icon={<ShoppingCart className="w-6 h-6 text-emerald-600" />}
                delay={0.2}
              />
              <StatCard
                title="Monthly Revenue"
                value="₹2,850"
                change="+12% vs last month"
                changeType="positive"
                icon={<BarChart className="w-6 h-6 text-orange-600" />}
                delay={0.3}
              />
            </div>

            {/* Storefront Link */}
            <AnimatedCard className="gradient-indigo-violet p-6 mb-8 text-white border-0" delay={0.4}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">🚀 Your Storefront Link</h3>
                  <p className="text-indigo-100 mb-4">
                    Share this link with customers to showcase your products
                  </p>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 font-mono text-sm flex items-center justify-between">
                    <span>snaporder.com/shop/your-business</span>
                    <motion.button
                      onClick={handleCopyLink}
                      className="ml-3 p-1 hover:bg-white/20 rounded transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Copy className="w-4 h-4" />
                    </motion.button>
                  </div>
                  {copied && (
                    <motion.p
                      className="text-green-200 text-sm mt-2"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                    >
                      ✓ Link copied to clipboard!
                    </motion.p>
                  )}
                </div>
                <motion.div
                  className="ml-4"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Share className="w-6 h-6" />
                </motion.div>
              </div>
            </AnimatedCard>

            {/* Quick Actions */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Recent Products</h2>
                <p className="text-gray-600 mt-1">Manage your product catalog</p>
              </div>
              <AnimatedButton asChild>
                <Link href="/dashboard/products/new">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Link>
              </AnimatedButton>
            </div>

            {/* Products Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {/* Sample Product Cards */}
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <AnimatedCard 
                  key={i} 
                  className="overflow-hidden bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl"
                  delay={0.1 * i}
                  hoverScale={1.03}
                >
                  <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10"
                      animate={{ 
                        background: [
                          'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))',
                          'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))',
                          'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))'
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                    <Package className="w-12 h-12 text-indigo-400 relative z-10" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Sample Product {i}</h3>
                    <p className="text-sm text-gray-600 mb-3">Beautiful handcrafted item perfect for modern living</p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold">
                        <GradientText gradient="indigo-violet">₹{299 * i}</GradientText>
                      </span>
                      <motion.span 
                        className="px-2 py-1 text-xs font-medium bg-emerald-100 text-emerald-700 rounded-full"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 * i }}
                      >
                        In Stock
                      </motion.span>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}