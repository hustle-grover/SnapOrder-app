'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingCart, Search, Filter, Phone, Mail, MapPin, Star } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { CartDrawer } from '@/components/ui/cart-drawer';
import { ProductCard } from '@/components/ui/product-card';
import { GradientText } from '@/components/ui/gradient-text';
import { AnimatedButton } from '@/components/ui/animated-button';
import { MobileBottomNav } from '@/components/ui/mobile-bottom-nav';

export default function Storefront({ params }: { params: { slug: string } }) {
  const { items, addItem, updateQuantity, getTotalItems, getTotalPrice } = useCartStore();
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data - In real app, this would come from API based on slug
  const business = {
    name: "Artisan Crafts & Handlooms",
    description: "Beautiful handcrafted items made with love",
    whatsapp: "+91 9876543210",
    email: "contact@artisancrafts.com"
  };

  const products = [
    { id: '1', title: 'Handwoven Silk Scarf', price: 1299, imageUrl: '/api/placeholder/300/300', category: 'clothing', stock: 5 },
    { id: '2', title: 'Cotton Table Runner', price: 599, imageUrl: '/api/placeholder/300/300', category: 'home-decor', stock: 8 },
    { id: '3', title: 'Brass Decorative Bowl', price: 899, imageUrl: '/api/placeholder/300/300', category: 'home-decor', stock: 3 },
    { id: '4', title: 'Embroidered Cushion Cover', price: 399, imageUrl: '/api/placeholder/300/300', category: 'home-decor', stock: 12 },
    { id: '5', title: 'Handmade Ceramic Mug', price: 249, imageUrl: '/api/placeholder/300/300', category: 'home-decor', stock: 15 },
    { id: '6', title: 'Block Print Shirt', price: 799, imageUrl: '/api/placeholder/300/300', category: 'clothing', stock: 6 }
  ];

  const categories = ['all', 'clothing', 'home-decor', 'accessories', 'jewelry'];

  const handleAddToCart = (product: any) => {
    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      imageUrl: product.imageUrl
    });
  };

  const getCartItemQuantity = (productId: string) => {
    const item = items.find(item => item.productId === productId);
    return item?.quantity || 0;
  };

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    updateQuantity(productId, newQuantity);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
      {/* Header */}
      <motion.header
        className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-40 border-b border-gray-200/50"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 gradient-indigo-violet rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">
                  <GradientText gradient="indigo-violet">{business.name}</GradientText>
                </h1>
                <div className="flex items-center space-x-2">
                  <p className="text-sm text-gray-600">{business.description}</p>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium text-gray-700">4.8</span>
                    <span className="text-sm text-gray-500">(127 reviews)</span>
                  </div>
                </div>
              </div>
            </div>
            <motion.button
              onClick={() => setShowCart(true)}
              className="relative p-3 gradient-indigo-violet text-white rounded-xl shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-6 h-6" />
              {getTotalItems() > 0 && (
                <motion.span
                  className="absolute -top-2 -right-2 bg-coral-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  key={getTotalItems()}
                >
                  {getTotalItems()}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={getCartItemQuantity(product.id)}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* Business Contact */}
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`https://wa.me/${business.whatsapp.replace(/\D/g, '')}`}
              className="flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp
            </a>
            <a
              href={`mailto:${business.email}`}
              className="flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        businessSlug={params.slug}
      />

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav 
        onCartClick={() => setShowCart(true)}
      />

      {/* Bottom padding for mobile navigation */}
      <div className="h-20 md:hidden" />
    </div>
  );
}