'use client';

import Link from 'next/link';
import { ExternalLink, Smartphone, Globe } from 'lucide-react';

export default function Demo() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-bold text-indigo-600">
              SnapOrder
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Demo Introduction */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            See SnapOrder in Action
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience how SnapOrder transforms a simple product catalog into a professional mini-storefront
          </p>
        </div>

        {/* Demo Links */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Business Dashboard Demo */}
          <div className="bg-white rounded-lg p-8 shadow-sm border">
            <div className="flex items-center mb-4">
              <Globe className="w-8 h-8 text-indigo-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900">Business Dashboard</h3>
            </div>
            <p className="text-gray-600 mb-6">
              See how easy it is to manage products, track orders, and monitor your business performance from the owner's perspective.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              View Dashboard Demo
              <ExternalLink className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Customer Storefront Demo */}
          <div className="bg-white rounded-lg p-8 shadow-sm border">
            <div className="flex items-center mb-4">
              <Smartphone className="w-8 h-8 text-green-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900">Customer Storefront</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Experience the customer journey - browse products, add to cart, and place orders through a beautiful, mobile-optimized interface.
            </p>
            <Link
              href="/shop/artisan-crafts"
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              View Storefront Demo
              <ExternalLink className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>

        {/* Demo Features */}
        <div className="bg-white rounded-lg p-8 shadow-sm border">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            What You'll Experience
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h4 className="font-semibold mb-2">Easy Product Management</h4>
              <p className="text-gray-600 text-sm">Upload products with drag-and-drop simplicity</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h4 className="font-semibold mb-2">Beautiful Storefronts</h4>
              <p className="text-gray-600 text-sm">Mobile-first design that works on any device</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h4 className="font-semibold mb-2">Seamless Orders</h4>
              <p className="text-gray-600 text-sm">Customers can browse, select, and order effortlessly</p>
            </div>
          </div>
        </div>

        {/* Demo Instructions */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-8 mt-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Demo Instructions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Business Dashboard:</h4>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• View product catalog and sales analytics</li>
                <li>• Add new products with the "Add Product" button</li>
                <li>• Browse recent orders and their status</li>
                <li>• See your shareable storefront link</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Customer Storefront:</h4>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Browse products with search and filters</li>
                <li>• Add items to cart and adjust quantities</li>
                <li>• View cart and see total pricing</li>
                <li>• Contact business via WhatsApp or email</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Ready to Create Your Own Storefront?
          </h3>
          <p className="text-gray-600 mb-6">
            Join thousands of small businesses already using SnapOrder to grow online
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors text-lg"
          >
            Start Building Your Store
          </Link>
        </div>
      </div>
    </div>
  );
}